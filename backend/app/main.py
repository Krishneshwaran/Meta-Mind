from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from app.routes import chat, models, feedback, evaluation

# Load environment variables
load_dotenv()

app = FastAPI(title="MetaMind Backend")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for uploads (images, etc.)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Include all routers
app.include_router(chat.router, prefix="/chat", tags=["Chat"])
app.include_router(models.router, prefix="/models", tags=["Models"])
app.include_router(feedback.router, prefix="/feedback", tags=["Feedback"])
app.include_router(evaluation.router, prefix="/evaluation", tags=["Evaluation"])
