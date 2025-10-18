from fastapi import APIRouter
from app.services.evaluation_service import run_evaluation

router = APIRouter()

@router.post("/run")
def evaluate(model_name: str):
    return run_evaluation(model_name)
