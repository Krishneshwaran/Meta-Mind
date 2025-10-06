from fastapi import FastAPI
from app.routes import chat, models, feedback, evaluation

app = FastAPI(title="MetaMind Backend")

# Include all routers
app.include_router(chat.router, prefix="/chat", tags=["Chat"])
app.include_router(models.router, prefix="/models", tags=["Models"])
app.include_router(feedback.router, prefix="/feedback", tags=["Feedback"])
app.include_router(evaluation.router, prefix="/evaluation", tags=["Evaluation"])
