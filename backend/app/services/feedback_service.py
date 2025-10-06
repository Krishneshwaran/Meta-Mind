from app.database.connection import db
from datetime import datetime

def submit_feedback(chat_id: str, rating: int, comments: str = None):
    feedback_doc = {
        "chat_id": chat_id,
        "user_rating": rating,
        "comments": comments,
        "timestamp": datetime.utcnow()
    }
    db.feedbacks.insert_one(feedback_doc)
    return f"Feedback stored for chat {chat_id}"

def list_feedback():
    return list(db.feedbacks.find({}, {"_id": 0}))
