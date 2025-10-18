from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.feedback_service import submit_feedback, list_feedback, process_feedback_training
from typing import Optional

router = APIRouter()

class FeedbackRequest(BaseModel):
    user_id: str
    message_id: str
    user_message: str
    assistant_response: str
    feedback_type: str  # "positive" or "negative"
    model_id: str

@router.post("/submit")
def submit_feedback_endpoint(feedback: FeedbackRequest):
    """Submit user feedback on assistant responses for training"""
    try:
        result = submit_feedback(
            user_id=feedback.user_id,
            message_id=feedback.message_id,
            user_message=feedback.user_message,
            assistant_response=feedback.assistant_response,
            feedback_type=feedback.feedback_type,
            model_id=feedback.model_id
        )
        
        response_data = {
            "status": "success",
            "message": f"Feedback submitted successfully",
            "feedback_id": result.get("feedback_id"),
            "should_retrain": result.get("should_retrain", False),
            "feedback_stats": result.get("feedback_stats", {})
        }
        
        # Check if GPU training is available before auto-triggering
        if result.get("should_retrain", False):
            try:
                from app.services.model_service import GPU_TRAINING_AVAILABLE
                
                if GPU_TRAINING_AVAILABLE:
                    # Don't auto-trigger, let frontend ask user
                    response_data["retraining_available"] = True
                    response_data["message"] = "Feedback threshold reached! GPU retraining available."
                else:
                    # Auto-trigger simulation training
                    retraining_result = process_feedback_training(feedback.model_id)
                    response_data["retraining_started"] = True
                    response_data["retraining_result"] = retraining_result
                    
            except ImportError:
                # Fallback to simulation
                retraining_result = process_feedback_training(feedback.model_id)
                response_data["retraining_started"] = True
                response_data["retraining_result"] = retraining_result
        
        return response_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/list")
def get_feedback(model_id: Optional[str] = None):
    """Get feedback history for analysis"""
    return list_feedback(model_id)

@router.post("/retrain/{model_id}")
def trigger_retrain(model_id: str, use_gpu: bool = True):
    """Manually trigger retraining based on feedback"""
    try:
        if use_gpu:
            # Try GPU training first
            try:
                from app.services.model_service import trigger_feedback_retraining
                
                # Get feedback data for this model
                from app.services.feedback_service import get_feedback_for_retraining
                feedback_data = get_feedback_for_retraining(model_id)
                
                result = trigger_feedback_retraining(model_id, feedback_data)
                
                return {
                    "status": "success",
                    "message": "GPU retraining started based on feedback",
                    "method": "gpu",
                    "result": result
                }
            except ImportError:
                # Fall back to data enhancement
                result = process_feedback_training(model_id)
                return {
                    "status": "success", 
                    "message": "Data enhancement completed (GPU not available)",
                    "method": "simulation",
                    "result": result
                }
        else:
            # Use simulation method
            result = process_feedback_training(model_id)
            return {
                "status": "success",
                "message": "Simulation retraining completed",
                "method": "simulation", 
                "result": result
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
