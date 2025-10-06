from fastapi import APIRouter
from app.services.model_service import list_models, train_model, set_active_model

router = APIRouter()

@router.get("/list")
def get_models():
    return list_models()

@router.post("/train")
def train_new_model(model_name: str):
    return train_model(model_name)

@router.post("/set-active")
def set_active(model_name: str):
    return set_active_model(model_name)
