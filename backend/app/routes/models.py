from fastapi import APIRouter, UploadFile, File, Form, BackgroundTasks
from typing import Optional
from app.services import model_service

router = APIRouter()

@router.get("/list")
def get_models():
    return model_service.list_models()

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
    return await model_service.train_model(
        background_tasks=background_tasks,
        model_name=model_name,
        base_model=base_model,
        epochs=epochs,
        learning_rate=learning_rate,
        description=description,
        file=file,
    )

@router.post("/set-active")
def set_active(model_name: str):
    return model_service.set_active_model(model_name)
