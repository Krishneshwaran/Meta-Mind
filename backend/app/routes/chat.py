from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from app.services.chat_service import send_chat

router = APIRouter()

class ChatRequest(BaseModel):
    user_id: str
    message: str
    model_id: Optional[str] = None

@router.post("/send")
def chat_send(request: ChatRequest):
    """Send a message and get AI response"""
    result = send_chat(request.user_id, request.message, request.model_id)
    return result
