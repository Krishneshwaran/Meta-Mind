import os
import uuid
import time
import asyncio
from fastapi import UploadFile, BackgroundTasks
from typing import Optional

# In-memory storage for jobs
training_jobs = {}
active_model = None

# Ensure upload directory exists
UPLOAD_DIR = "./uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

def list_models():
    return list(training_jobs.values())

def set_active_model(model_name: str):
    global active_model
    active_model = model_name
    return {"message": f"{model_name} is now active"}

async def train_model(
    background_tasks: BackgroundTasks,
    model_name: str,
    base_model: str,
    epochs: int,
    learning_rate: float,
    description: Optional[str],
    file: Optional[UploadFile] = None,
):
    job_id = str(uuid.uuid4())
    file_path = None

    # Save uploaded file if provided
    if file:
        file_path = os.path.join(UPLOAD_DIR, f"{job_id}_{file.filename}")
        with open(file_path, "wb") as f:
            f.write(await file.read())

    training_jobs[job_id] = {
        "id": job_id,
        "name": model_name,
        "status": "pending",
        "progress": 0,
        "start_time": time.strftime("%Y-%m-%d %H:%M:%S"),
        "duration": "-",
        "accuracy": 0.0,
        "description": description,
        "file_path": file_path,
    }

    # Launch background training
    background_tasks.add_task(simulate_training, job_id, epochs)

    return {"message": "Training started", "job_id": job_id}

async def simulate_training(job_id: str, epochs: int):
    job = training_jobs[job_id]
    job["status"] = "training"
    start = time.time()

    for epoch in range(epochs):
        for progress in range(0, 101, 20):
            await asyncio.sleep(2)  # simulate training time
            job["progress"] = min(100, int((epoch / epochs) * 100 + progress / epochs))
            training_jobs[job_id] = job

    job["status"] = "completed"
    job["progress"] = 100
    job["duration"] = f"{int(time.time() - start)}s"
    job["accuracy"] = round(80 + (uuid.uuid4().int % 15), 2)
    training_jobs[job_id] = job
