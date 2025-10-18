"""
GPU Training Service for MetaMind
Handles real model fine-tuning on local GPU using transformers library
"""

import torch
import json
import os
import time
from typing import Optional, Dict, Any
from datetime import datetime
import psutil

# GPU libraries (with fallback imports)
try:
    from transformers import (
        AutoTokenizer, AutoModelForCausalLM, 
        TrainingArguments, Trainer, DataCollatorForLanguageModeling
    )
    from datasets import Dataset
    from peft import LoraConfig, get_peft_model, TaskType
    import nvidia_ml_py3 as nvml
    GPU_AVAILABLE = True
except ImportError as e:
    print(f"GPU training libraries not available: {e}")
    GPU_AVAILABLE = False

class GPUTrainingService:
    def __init__(self):
        self.device = self._detect_device()
        self.gpu_info = self._get_gpu_info()
        
    def _detect_device(self):
        """Detect available training device"""
        if torch.cuda.is_available():
            return "cuda"
        elif torch.backends.mps.is_available():
            return "mps"  # Apple Silicon
        else:
            return "cpu"
    
    def _get_gpu_info(self):
        """Get GPU information for monitoring"""
        if not torch.cuda.is_available():
            return {"available": False, "device": self.device}
        
        try:
            nvml.nvmlInit()
            gpu_count = nvml.nvmlDeviceGetCount()
            gpus = []
            
            for i in range(gpu_count):
                handle = nvml.nvmlDeviceGetHandleByIndex(i)
                name = nvml.nvmlDeviceGetName(handle).decode('utf-8')
                memory_info = nvml.nvmlDeviceGetMemoryInfo(handle)
                
                gpus.append({
                    "id": i,
                    "name": name,
                    "memory_total": memory_info.total // 1024**2,  # MB
                    "memory_free": memory_info.free // 1024**2,    # MB
                    "memory_used": memory_info.used // 1024**2     # MB
                })
            
            return {
                "available": True,
                "device": self.device,
                "count": gpu_count,
                "gpus": gpus
            }
        except:
            return {
                "available": True,
                "device": self.device,
                "count": torch.cuda.device_count(),
                "gpus": []
            }
    
    def get_system_info(self):
        """Get comprehensive system information"""
        return {
            "device": self.device,
            "gpu_info": self.gpu_info,
            "cpu_count": psutil.cpu_count(),
            "memory_total_gb": psutil.virtual_memory().total // 1024**3,
            "python_version": torch.__version__ if 'torch' in globals() else "N/A",
            "cuda_version": torch.version.cuda if torch.cuda.is_available() else "N/A"
        }
    
    def prepare_training_data(self, training_file: str, feedback_data: list = None):
        """Prepare training data in the format needed for transformers"""
        try:
            # Load original training data
            with open(training_file, 'r') as f:
                data = json.load(f)
            
            # Convert to training format
            training_texts = []
            for item in data:
                # Create instruction-following format
                instruction = item.get('instruction', '')
                output = item.get('output', '')
                
                # Format: "Instruction: {instruction}\nResponse: {output}"
                training_text = f"Instruction: {instruction}\nResponse: {output}"
                training_texts.append(training_text)
            
            # Add feedback data if available
            if feedback_data:
                for feedback in feedback_data:
                    if feedback.get('feedback_type') == 'positive':
                        # Add positive examples
                        training_text = f"Instruction: {feedback['user_message']}\nResponse: {feedback['assistant_response']}"
                        training_texts.append(training_text)
                    elif feedback.get('feedback_type') == 'negative':
                        # For negative feedback, we could add corrected versions
                        # For now, we'll just avoid including them
                        pass
            
            return training_texts
            
        except Exception as e:
            print(f"Error preparing training data: {e}")
            return []
    
    def fine_tune_model(self, 
                       model_name: str,
                       training_file: str, 
                       output_dir: str,
                       feedback_data: list = None,
                       progress_callback=None):
        """
        Fine-tune a model with GPU acceleration
        """
        if not GPU_AVAILABLE:
            raise Exception("GPU training libraries not available. Please install: pip install torch transformers accelerate")
        
        try:
            # Progress tracking
            def update_progress(step, total_steps, message):
                if progress_callback:
                    progress_callback(step, total_steps, message)
                print(f"[{step}/{total_steps}] {message}")
            
            update_progress(1, 10, "Initializing model and tokenizer...")
            
            # Load base model (using a small, fast model for demo)
            base_model_name = "microsoft/DialoGPT-small"  # Fast, conversational model
            
            tokenizer = AutoTokenizer.from_pretrained(base_model_name)
            tokenizer.pad_token = tokenizer.eos_token
            
            model = AutoModelForCausalLM.from_pretrained(
                base_model_name,
                torch_dtype=torch.float16 if self.device == "cuda" else torch.float32,
                device_map="auto" if self.device == "cuda" else None
            )
            
            update_progress(2, 10, "Preparing training data...")
            
            # Prepare training data
            training_texts = self.prepare_training_data(training_file, feedback_data)
            
            if not training_texts:
                raise Exception("No training data available")
            
            # Tokenize data
            def tokenize_function(examples):
                return tokenizer(examples["text"], truncation=True, padding=True, max_length=512)
            
            dataset = Dataset.from_dict({"text": training_texts})
            tokenized_dataset = dataset.map(tokenize_function, batched=True)
            
            update_progress(3, 10, "Configuring LoRA for efficient training...")
            
            # Configure LoRA for efficient training
            lora_config = LoraConfig(
                task_type=TaskType.CAUSAL_LM,
                inference_mode=False,
                r=8,  # Rank
                lora_alpha=32,
                lora_dropout=0.1,
                target_modules=["c_attn", "c_proj"]  # DialoGPT specific
            )
            
            model = get_peft_model(model, lora_config)
            model.print_trainable_parameters()
            
            update_progress(4, 10, "Setting up training arguments...")
            
            # Training arguments optimized for GPU
            training_args = TrainingArguments(
                output_dir=output_dir,
                overwrite_output_dir=True,
                num_train_epochs=3,
                per_device_train_batch_size=4 if self.device == "cuda" else 2,
                gradient_accumulation_steps=2,
                warmup_steps=100,
                logging_steps=10,
                save_steps=500,
                evaluation_strategy="no",
                save_strategy="epoch",
                learning_rate=5e-5,
                fp16=self.device == "cuda",  # Use mixed precision on GPU
                dataloader_pin_memory=True,
                remove_unused_columns=False,
                report_to=None  # Disable wandb/tensorboard
            )
            
            update_progress(5, 10, "Initializing trainer...")
            
            # Data collator
            data_collator = DataCollatorForLanguageModeling(
                tokenizer=tokenizer,
                mlm=False  # Causal LM, not masked LM
            )
            
            # Initialize trainer
            trainer = Trainer(
                model=model,
                args=training_args,
                train_dataset=tokenized_dataset,
                data_collator=data_collator,
            )
            
            update_progress(6, 10, "Starting training...")
            
            # Start training
            start_time = time.time()
            trainer.train()
            training_time = time.time() - start_time
            
            update_progress(8, 10, "Saving trained model...")
            
            # Save the model
            trainer.save_model()
            tokenizer.save_pretrained(output_dir)
            
            update_progress(9, 10, "Training complete!")
            
            # Return training results
            return {
                "status": "success",
                "training_time": training_time,
                "output_dir": output_dir,
                "training_samples": len(training_texts),
                "device": self.device,
                "gpu_info": self.gpu_info,
                "model_name": model_name
            }
            
        except Exception as e:
            print(f"GPU training error: {e}")
            return {
                "status": "error",
                "error": str(e),
                "device": self.device
            }
    
    def load_fine_tuned_model(self, model_path: str):
        """Load a fine-tuned model for inference"""
        try:
            tokenizer = AutoTokenizer.from_pretrained(model_path)
            model = AutoModelForCausalLM.from_pretrained(
                model_path,
                torch_dtype=torch.float16 if self.device == "cuda" else torch.float32,
                device_map="auto" if self.device == "cuda" else None
            )
            
            return {
                "status": "success",
                "model": model,
                "tokenizer": tokenizer
            }
        except Exception as e:
            return {
                "status": "error",
                "error": str(e)
            }
    
    def generate_response(self, model, tokenizer, prompt: str, max_length: int = 100):
        """Generate response using fine-tuned model"""
        try:
            # Format prompt
            formatted_prompt = f"Instruction: {prompt}\nResponse:"
            
            # Tokenize
            inputs = tokenizer.encode(formatted_prompt, return_tensors="pt")
            if self.device != "cpu":
                inputs = inputs.to(self.device)
            
            # Generate
            with torch.no_grad():
                outputs = model.generate(
                    inputs,
                    max_length=len(inputs[0]) + max_length,
                    num_return_sequences=1,
                    temperature=0.7,
                    pad_token_id=tokenizer.eos_token_id,
                    do_sample=True
                )
            
            # Decode response
            response = tokenizer.decode(outputs[0], skip_special_tokens=True)
            
            # Extract just the response part
            if "Response:" in response:
                response = response.split("Response:")[-1].strip()
            
            return {
                "status": "success",
                "response": response
            }
            
        except Exception as e:
            return {
                "status": "error",
                "error": str(e)
            }

# Global instance
gpu_trainer = GPUTrainingService()