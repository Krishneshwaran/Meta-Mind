from fastapi import APIRouter
from pydantic import BaseModel
from app.services.chat_service import send_chat

router = APIRouter()

class ChatRequest(BaseModel):
    user_id: str
    message: str

@router.post("/send")
def chat_send(request: ChatRequest):
    response = send_chat(request.user_id, request.message)
    return {"response": response}
