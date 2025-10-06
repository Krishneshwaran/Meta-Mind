from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import chat, models, feedback, evaluation

app = FastAPI(title="MetaMind Backend")

# CORS settings
origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,   # use ["*"] if you don’t want restrictions
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(chat.router, prefix="/chat", tags=["Chat"])
app.include_router(models.router, prefix="/models", tags=["Models"])
app.include_router(feedback.router, prefix="/feedback", tags=["Feedback"])
app.include_router(evaluation.router, prefix="/evaluation", tags=["Evaluation"])
