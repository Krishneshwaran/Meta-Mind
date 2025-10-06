from app.database.connection import db
from datetime import datetime

def list_models():
    return list(db.model_variants.find({}, {"_id": 0}))

def train_model(model_name: str):
    # Placeholder logic for training
    model_doc = {
        "name": model_name,
        "version": "v1.0",
        "adapter_path": f"/models/{model_name}",
        "score": 0.0,
        "created_at": datetime.utcnow()
    }
    db.model_variants.insert_one(model_doc)
    return f"Training started for {model_name}"

def set_active_model(model_name: str):
    # Set all models inactive
    db.model_variants.update_many({}, {"$set": {"active": False}})
    # Set specified model active
    db.model_variants.update_one({"name": model_name}, {"$set": {"active": True}})
    return f"Model {model_name} set as active"
