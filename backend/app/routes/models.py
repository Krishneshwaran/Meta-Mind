from fastapi import APIRouter, UploadFile, File, Form, BackgroundTasks, Body
from typing import Optional
from app.services import model_service
from pydantic import BaseModel

router = APIRouter()

class SetActiveModelRequest(BaseModel):
    model_id: str

@router.get("/list")
def get_models():
    """Get all available models including base and fine-tuned models"""
    return model_service.list_models()

@router.get("/active")
def get_active_model():
    """Get currently active model"""
    return model_service.get_active_model()

@router.get("/gpu-info")
def get_gpu_info():
    """Get GPU information for training"""
    return model_service.get_gpu_info()

@router.post("/train")
async def train_new_model(
    background_tasks: BackgroundTasks,
    model_name: str = Form(...),
    base_model: str = Form(...),
    epochs: int = Form(...),
    learning_rate: float = Form(...),
    description: Optional[str] = Form(None),
    file: UploadFile = File(None)
):
    """Start training a new fine-tuned model"""
    return await model_service.train_model(
        background_tasks=background_tasks,
        model_name=model_name,
        base_model=base_model,
        epochs=epochs,
        learning_rate=learning_rate,
        description=description,
        file=file,
    )

@router.post("/train-gpu")
async def train_gpu_model(
    background_tasks: BackgroundTasks,
    model_name: str = Form(...),
    base_model: str = Form(...),
    epochs: int = Form(...),
    learning_rate: float = Form(...),
    description: Optional[str] = Form(None),
    file: UploadFile = File(None),
    use_gpu: bool = Form(True)
):
    """Train model with GPU acceleration"""
    return await model_service.gpu_train_model(
        background_tasks=background_tasks,
        model_name=model_name,
        base_model=base_model,
        epochs=epochs,
        learning_rate=learning_rate,
        description=description,
        file=file,
        use_gpu=use_gpu
    )

@router.get("/job/{job_id}")
def get_training_job(job_id: str):
    """Get specific training job details"""
    return model_service.get_training_job(job_id)

@router.post("/set-active")
def set_active_model(request: SetActiveModelRequest):
    """Set active model for chat"""
    return model_service.set_active_model(request.model_id)

@router.delete("/{model_id}")
def delete_model(model_id: str):
    """Delete a trained model"""
    return model_service.delete_model(model_id)
