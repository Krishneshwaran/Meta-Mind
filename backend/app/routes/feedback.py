from fastapi import APIRouter
from app.services.feedback_service import submit_feedback, list_feedback

router = APIRouter()

@router.post("/submit")
def submit(chat_id: str, rating: int, comments: str = None):
    return submit_feedback(chat_id, rating, comments)

@router.get("/list")
def get_feedback():
    return list_feedback()
