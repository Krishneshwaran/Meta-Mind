from fastapi import APIRouter
from app.services.chat_service import send_chat

router = APIRouter()

@router.post("/send")
def chat_send(user_id: str, message: str):
    response = send_chat(user_id, message)
    return {"response": response}
