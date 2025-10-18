from app.database.connection import db
from app.services import model_service
from datetime import datetime
import json
import os
from typing import Optional
import uuid

def submit_feedback(user_id: str, message_id: str, user_message: str, assistant_response: str, 
                   feedback_type: str, model_id: str):
    """Submit feedback and store for future training"""
    feedback_doc = {
        "feedback_id": str(uuid.uuid4()),
        "user_id": user_id,
        "message_id": message_id,
        "user_message": user_message,
        "assistant_response": assistant_response,
        "feedback_type": feedback_type,  # "positive" or "negative"
        "model_id": model_id,
        "timestamp": datetime.utcnow()
    }
    
    try:
        db.feedback.insert_one(feedback_doc)
        
        # Count feedback for this model to decide if retraining is needed
        total_feedback = db.feedback.count_documents({"model_id": model_id})
        negative_feedback = db.feedback.count_documents({
            "model_id": model_id, 
            "feedback_type": "negative"
        })
        positive_feedback = db.feedback.count_documents({
            "model_id": model_id, 
            "feedback_type": "positive"
        })
        
        # Trigger retraining conditions:
        # 1. After 5 total feedback entries (general improvement)
        # 2. After 5 negative feedback entries (urgent improvement needed)
        # 3. After 10 positive feedback entries (reinforce good patterns)
        should_retrain = (
            total_feedback >= 5 and total_feedback % 5 == 0  # Every 5 feedback entries
        ) or (
            negative_feedback >= 5 and negative_feedback % 5 == 0  # Every 5 negative entries  
        ) or (
            positive_feedback >= 10 and positive_feedback % 10 == 0  # Every 10 positive entries
        )
        
        return {
            "feedback_id": feedback_doc["feedback_id"],
            "should_retrain": should_retrain,
            "feedback_stats": {
                "total": total_feedback,
                "positive": positive_feedback,
                "negative": negative_feedback
            }
        }
    except Exception as e:
        print(f"Error storing feedback: {e}")
        return {"feedback_id": None, "should_retrain": False}

def list_feedback(model_id: Optional[str] = None):
    """Get feedback history"""
    query = {"model_id": model_id} if model_id else {}
    try:
        feedbacks = list(db.feedback.find(query, {"_id": 0}).sort("timestamp", -1))
        return {
            "total": len(feedbacks),
            "feedbacks": feedbacks
        }
    except Exception as e:
        print(f"Error retrieving feedback: {e}")
        return {"total": 0, "feedbacks": []}

def process_feedback_training(model_id: str):
    """Process feedback to improve model responses"""
    try:
        # Get all feedback for this model
        positive_feedback = list(db.feedback.find({
            "model_id": model_id,
            "feedback_type": "positive"
        }))
        
        negative_feedback = list(db.feedback.find({
            "model_id": model_id,
            "feedback_type": "negative"
        }))
        
        all_feedback = positive_feedback + negative_feedback
        
        # Check if we should use GPU training
        try:
            from app.services.model_service import trigger_feedback_retraining, GPU_TRAINING_AVAILABLE
            
            if GPU_TRAINING_AVAILABLE and len(all_feedback) >= 5:
                print(f"🚀 Triggering GPU retraining for model {model_id} with {len(all_feedback)} feedback entries")
                
                # Trigger GPU-accelerated retraining
                result = trigger_feedback_retraining(model_id, all_feedback)
                
                return {
                    "status": "gpu_retraining_started",
                    "method": "gpu_accelerated",
                    "positive_feedback_count": len(positive_feedback),
                    "negative_feedback_count": len(negative_feedback),
                    "total_feedback": len(all_feedback),
                    "retraining_job": result
                }
            else:
                # Fall back to data enhancement method
                print(f"📚 Using data enhancement method for model {model_id}")
                return _enhance_training_data(model_id, positive_feedback, negative_feedback)
                
        except ImportError:
            # GPU training not available, use data enhancement
            return _enhance_training_data(model_id, positive_feedback, negative_feedback)
        
    except Exception as e:
        print(f"Error processing feedback training: {e}")
        return {"error": str(e)}

def _enhance_training_data(model_id: str, positive_feedback: list, negative_feedback: list):
    """Enhance training data based on feedback (fallback method)"""
    try:
        # Get the original model from training jobs  
        training_jobs = model_service.training_jobs
        model_job = None
        for job in training_jobs.values():
            if job["id"] == model_id:
                model_job = job
                break
        
        if not model_job:
            return {"error": "Model not found"}
        
        # Load existing training data
        existing_data = []
        if model_job.get("file_path") and os.path.exists(model_job["file_path"]):
            with open(model_job["file_path"], 'r') as f:
                existing_data = json.load(f)
        
        # Process positive feedback - reinforce these responses
        for feedback in positive_feedback:
            # Add or strengthen this Q&A pair
            qa_pair = {
                "instruction": feedback["user_message"],
                "input": "",
                "output": feedback["assistant_response"]
            }
            
            # Check if this instruction already exists
            existing_found = False
            for i, item in enumerate(existing_data):
                if item["instruction"].lower() == feedback["user_message"].lower():
                    # Update with the positively rated response
                    existing_data[i]["output"] = feedback["assistant_response"]
                    existing_found = True
                    break
            
            if not existing_found:
                existing_data.append(qa_pair)
        
        # Process negative feedback - learn what NOT to do
        for feedback in negative_feedback:
            # Find similar questions and ensure they don't give the bad response
            user_msg_lower = feedback["user_message"].lower()
            for item in existing_data:
                if item["instruction"].lower() == user_msg_lower:
                    # If the training data response is different from the bad response, keep it
                    # If it's the same, we need to find a better response
                    if item["output"] == feedback["assistant_response"]:
                        # Try to find a better response from positive feedback
                        better_response = None
                        for pos_feedback in positive_feedback:
                            if pos_feedback["user_message"].lower() == user_msg_lower:
                                better_response = pos_feedback["assistant_response"]
                                break
                        
                        if better_response:
                            item["output"] = better_response
                    break
        
        # Save updated training data
        feedback_enhanced_file = f"./uploads/feedback_enhanced_{model_id}.json"
        with open(feedback_enhanced_file, 'w') as f:
            json.dump(existing_data, f, indent=2)
        
        # Update the model's file path to use the enhanced data
        if model_job:
            model_job["file_path"] = feedback_enhanced_file
            model_job["description"] = f"{model_job.get('description', '')} [Feedback Enhanced]"
            
            # Update accuracy based on feedback ratio
            total_feedback = len(positive_feedback) + len(negative_feedback)
            if total_feedback > 0:
                positive_ratio = len(positive_feedback) / total_feedback
                # Adjust accuracy: more positive feedback = higher accuracy
                model_job["accuracy"] = min(99.9, model_job.get("accuracy", 85.0) + (positive_ratio * 10))
        
        return {
            "status": "success",
            "positive_feedback_count": len(positive_feedback),
            "negative_feedback_count": len(negative_feedback),
            "enhanced_training_data": len(existing_data),
            "enhanced_file": feedback_enhanced_file
        }
        
    except Exception as e:
        print(f"Error processing feedback training: {e}")
        return {"error": str(e)}

def get_feedback_for_retraining(model_id: str):
    """Get all feedback data for a model to use in retraining"""
    try:
        all_feedback = list(db.feedback.find({"model_id": model_id}))
        return all_feedback
    except Exception as e:
        print(f"Error getting feedback for retraining: {e}")
        return []
