from app.database.connection import db
from datetime import datetime

def send_chat(user_id: str, message: str):
    """
    Call LLM, generate response, store chat log.
    """
    # Placeholder AI response
    response_text = "This is a placeholder AI response"

    # Store chat in MongoDB
    chat_doc = {
        "user_id": user_id,
        "message": message,
        "response": response_text,
        "model_id": "default_model",
        "timestamp": datetime.utcnow()
    }
    db.chat_logs.insert_one(chat_doc)

    return response_text
