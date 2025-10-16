from app.database.connection import db
from datetime import datetime
import os
from groq import Groq

def send_chat(user_id: str, message: str):
    """
    Call LLM using Groq API, generate response, store chat log.
    """
    # Initialize Groq client
    client = Groq(api_key=os.getenv("GROQ_API_KEY"))
    
    # Create chat completion
    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": message}]
    )
    
    # Get response text
    response_text = response.choices[0].message.content

    # Store chat in MongoDB
    chat_doc = {
        "user_id": user_id,
        "message": message,
        "response": response_text,
        "model_id": "openai/gpt-oss-120b",
        "timestamp": datetime.utcnow()
    }
    db.chat_logs.insert_one(chat_doc)

    return response_text
