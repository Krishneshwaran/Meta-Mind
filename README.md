# MetaMind - Self-Evolving AI Platform

<div align="center">
  <h3>🧠 A Self-Modifying LLM Ecosystem That Continuously Improves</h3>
  <p>MetaMind is an advanced AI platform that combines multiple language models with a feedback-driven improvement system, enabling continuous learning and adaptation through user interactions.</p>
</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Project](#running-the-project)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Usage Guide](#usage-guide)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**MetaMind** is a full-stack AI application that provides:

- **Intelligent Chat Interface**: Interactive conversations powered by state-of-the-art language models
- **Model Zoo**: Manage and switch between multiple AI model variants optimized for different tasks
- **Training Pipeline**: Fine-tune custom models with your own datasets
- **Feedback System**: Rate and provide feedback on AI responses to improve model performance
- **Performance Dashboard**: Track usage metrics, model performance, and system analytics
- **Self-Improvement Loop**: Continuous learning from user interactions and feedback

---

## ✨ Features

### 🤖 AI Chat
- Real-time conversations with AI models
- Markdown rendering for rich responses
- Conversation history tracking
- Multi-user support

### 🏗️ Model Zoo
- Browse available AI models
- View model performance metrics
- Switch active models on-the-fly
- Model versioning and management

### 🎓 Model Training
- Upload custom training datasets (CSV, JSON, TXT)
- Configure training parameters (epochs, learning rate)
- Real-time training progress tracking
- Background job processing
- Model evaluation and accuracy metrics

### 📊 Dashboard & Analytics
- Total conversations and token usage statistics
- Active model monitoring
- Average response time tracking
- Recent activity feed
- Model performance visualization

### 💬 Feedback System
- Rate AI responses
- Provide detailed feedback comments
- Feedback analysis for model improvement
- Historical feedback tracking

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    MetaMind Platform                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐         ┌──────────────┐                  │
│  │   Next.js    │         │   FastAPI    │                  │
│  │   Frontend   │ ◄─────► │   Backend    │                  │
│  │  (React 19)  │   REST  │  (Python)    │                  │
│  └──────────────┘   API   └──────────────┘                  │
│         │                         │                          │
│         │                         │                          │
│         ▼                         ▼                          │
│  ┌──────────────┐         ┌──────────────┐                  │
│  │  Tailwind    │         │   MongoDB    │                  │
│  │  Shadcn/UI   │         │   Database   │                  │
│  └──────────────┘         └──────────────┘                  │
│                                   │                          │
│                                   ▼                          │
│                           ┌──────────────┐                  │
│                           │  Groq API    │                  │
│                           │  (LLM Core)  │                  │
│                           └──────────────┘                  │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │           Local Model Storage & Training             │  │
│  │   DeepSeek-R1-Distill-Qwen-1.5B (Transformers)      │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Request** → Frontend (Next.js)
2. **API Call** → Backend (FastAPI)
3. **LLM Processing** → Groq API / Local Models
4. **Response Storage** → MongoDB
5. **Feedback Loop** → Model Improvement Pipeline

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.2.4 (App Router)
- **React**: 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4.1.9
- **UI Components**: Shadcn/UI (Radix UI)
- **Animations**: Framer Motion
- **Markdown**: React Markdown with GitHub Flavored Markdown
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.10+
- **ASGI Server**: Uvicorn
- **Database**: MongoDB (pymongo)
- **LLM Integration**: Groq API
- **Environment**: Python dotenv

### AI/ML
- **Model**: DeepSeek-R1-Distill-Qwen-1.5B
- **Framework**: Transformers (Hugging Face)
- **Primary LLM**: Groq API (openai/gpt-oss-120b)
- **Training**: Custom fine-tuning pipeline

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Python**: 3.10 or higher
- **Node.js**: 18 or higher
- **pnpm**: Latest version (or npm/yarn)
- **MongoDB**: Local installation or MongoDB Atlas account
- **Git**: For version control

### API Keys Required

- **MongoDB Connection String**: Get from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Groq API Key**: Get from [Groq Console](https://console.groq.com/)

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Krishneshwaran/Meta-Mind.git
cd Meta-Mind
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python3 -m venv env

# Activate virtual environment
# On macOS/Linux:
source env/bin/activate
# On Windows:
# env\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../metamind-app\ \(1\)

# Install dependencies with pnpm
pnpm install

# Or use npm
npm install
```

---

## ⚙️ Configuration

### Backend Configuration

1. Create a `.env` file in the `backend` directory:

```bash
cd backend
touch .env
```

2. Add the following environment variables:

```env
# MongoDB Configuration
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/
DATABASE_NAME=vayadi

# Groq API Configuration
GROQ_API_KEY=your_groq_api_key_here

# Application Settings
ENVIRONMENT=development
DEBUG=True
```

### Frontend Configuration

The frontend automatically connects to `http://localhost:8000` for API calls. To change this:

1. Update API endpoints in component files:
   - `components/chat-interface.tsx`
   - `components/model-zoo.tsx`
   - `components/training.tsx`

2. Or create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 🎬 Running the Project

### Start Backend Server

```bash
# From backend directory with activated virtual environment
cd backend
source env/bin/activate  # Activate venv if not already active

# Run with uvicorn
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

# Or with python module
python -m uvicorn app.main:app --reload --port 8000
```

The backend API will be available at: `http://localhost:8000`

### Start Frontend Development Server

```bash
# From frontend directory
cd metamind-app\ \(1\)

# Start Next.js development server
pnpm dev

# Or with npm
npm run dev
```

The frontend will be available at: `http://localhost:3000`

### Access the Application

1. **Landing Page**: http://localhost:3000
2. **Chat Interface**: http://localhost:3000/chat
3. **Model Zoo**: http://localhost:3000/model-zoo
4. **Dashboard**: http://localhost:3000/dashboard
5. **Training**: http://localhost:3000/training
6. **Feedback**: http://localhost:3000/feedback
7. **API Docs**: http://localhost:8000/docs (FastAPI automatic docs)

---

## 📚 API Documentation

### Base URL
```
http://localhost:8000
```

### Endpoints

#### Chat Endpoints

**POST `/chat/send`**
- Send a message to the AI
- Request Body:
  ```json
  {
    "user_id": "string",
    "message": "string"
  }
  ```
- Response:
  ```json
  {
    "response": "string"
  }
  ```

#### Model Endpoints

**GET `/models/list`**
- List all available models
- Response: Array of model objects

**POST `/models/train`**
- Start a new training job
- Request: Multipart form data
  - `model_name`: string
  - `base_model`: string
  - `epochs`: integer
  - `learning_rate`: float
  - `description`: string (optional)
  - `file`: file upload (optional)

**POST `/models/set-active`**
- Set a model as active
- Request Body:
  ```json
  {
    "model_name": "string"
  }
  ```

#### Feedback Endpoints

**POST `/feedback/submit`**
- Submit feedback for a chat response
- Query Parameters:
  - `chat_id`: string
  - `rating`: integer (1-5)
  - `comments`: string (optional)

**GET `/feedback/list`**
- List all feedback entries

#### Evaluation Endpoints

**POST `/evaluation/run`**
- Run evaluation on a model
- Query Parameters:
  - `model_name`: string

### Interactive API Documentation

FastAPI provides automatic interactive API documentation:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## 📁 Project Structure

```
Clge/
├── backend/                          # FastAPI backend
│   ├── app/
│   │   ├── main.py                   # Application entry point
│   │   ├── core/
│   │   │   ├── config.py             # Configuration settings
│   │   │   └── urils.py              # Utility functions
│   │   ├── database/
│   │   │   └── connection.py         # MongoDB connection
│   │   ├── models/                   # Pydantic models (currently empty)
│   │   │   ├── chat.py
│   │   │   ├── feedback.py
│   │   │   └── model-zoo.py
│   │   ├── routes/                   # API route handlers
│   │   │   ├── chat.py               # Chat endpoints
│   │   │   ├── evaluation.py        # Evaluation endpoints
│   │   │   ├── feedback.py          # Feedback endpoints
│   │   │   └── models.py            # Model management endpoints
│   │   └── services/                 # Business logic
│   │       ├── chat_service.py       # Chat service (Groq API)
│   │       ├── evaluation_service.py # Model evaluation
│   │       ├── feedback_service.py   # Feedback handling
│   │       └── model_service.py      # Model training & management
│   ├── env/                          # Python virtual environment
│   ├── uploads/                      # Training data uploads
│   └── requirements.txt              # Python dependencies
│
├── metamind-app (1)/                 # Next.js frontend
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Landing page
│   │   ├── globals.css               # Global styles
│   │   ├── api-docs/                 # API docs page
│   │   ├── billing/                  # Billing page
│   │   ├── chat/                     # Chat page
│   │   ├── dashboard/                # Dashboard page
│   │   ├── feedback/                 # Feedback page
│   │   ├── history/                  # History page
│   │   ├── model-zoo/                # Model Zoo page
│   │   ├── prompts/                  # Prompts page
│   │   ├── settings/                 # Settings page
│   │   ├── team/                     # Team page
│   │   └── training/                 # Training page
│   ├── components/                   # React components
│   │   ├── app-sidebar.tsx           # Navigation sidebar
│   │   ├── chat-interface.tsx        # Chat UI component
│   │   ├── dashboard.tsx             # Dashboard component
│   │   ├── landing-page.tsx          # Landing page component
│   │   ├── model-zoo.tsx             # Model Zoo component
│   │   ├── training.tsx              # Training component
│   │   ├── feedback-page.tsx         # Feedback component
│   │   ├── theme-provider.tsx        # Theme context
│   │   ├── theme-toggle.tsx          # Theme switcher
│   │   └── ui/                       # Shadcn UI components
│   ├── hooks/                        # Custom React hooks
│   ├── lib/                          # Utility functions
│   ├── public/                       # Static assets
│   ├── package.json                  # Node dependencies
│   ├── next.config.mjs               # Next.js configuration
│   └── tsconfig.json                 # TypeScript configuration
│
├── models/                           # Local AI models
│   └── DeepSeek-R1-Distill-Qwen-1.5B/
│       ├── config.json
│       ├── model.safetensors
│       ├── tokenizer.json
│       └── README.md
│
├── sample.csv                        # Sample training data
└── README.md                         # This file
```

---

## 📖 Usage Guide

### 1. Chat with AI

1. Navigate to http://localhost:3000/chat
2. Type your message in the input box
3. Press Enter or click Send
4. View AI responses in real-time
5. Responses support Markdown formatting

### 2. Train Custom Models

1. Go to http://localhost:3000/training
2. Fill in model details:
   - Model Name
   - Base Model
   - Training file (CSV/JSON/TXT)
   - Epochs and Learning Rate
3. Click "Start Training"
4. Monitor progress in real-time
5. View completed models in Model Zoo

### 3. Manage Models

1. Visit http://localhost:3000/model-zoo
2. Browse available models
3. View performance metrics
4. Click "Set as Active" to switch models
5. Active model is used for chat responses

### 4. Provide Feedback

1. After receiving a chat response
2. Navigate to http://localhost:3000/feedback
3. Rate responses (1-5 stars)
4. Add optional comments
5. Submit feedback for model improvement

### 5. Monitor Performance

1. Access http://localhost:3000/dashboard
2. View key metrics:
   - Total conversations
   - Token usage
   - Active models
   - Response times
3. Check recent activity
4. Analyze model performance

---

## 🔧 Development

### Running Tests

```bash
# Backend tests (when implemented)
cd backend
pytest

# Frontend tests (when implemented)
cd metamind-app\ \(1\)
pnpm test
```

### Building for Production

#### Backend

```bash
# Backend runs with uvicorn in production mode
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

#### Frontend

```bash
cd metamind-app\ \(1\)
pnpm build
pnpm start
```

### Code Style

- **Backend**: Follow PEP 8 (Python)
- **Frontend**: ESLint + Prettier (TypeScript/React)

---

## 🐛 Troubleshooting

### Backend Issues

**ModuleNotFoundError**
```bash
# Ensure virtual environment is activated
source env/bin/activate
pip install -r requirements.txt
```

**MongoDB Connection Error**
- Check your `MONGODB_URL` in `.env`
- Ensure MongoDB is running
- Verify network access to MongoDB Atlas

**Groq API Error**
- Verify `GROQ_API_KEY` in `.env`
- Check API rate limits
- Ensure internet connectivity

### Frontend Issues

**Module Not Found**
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**API Connection Error**
- Ensure backend is running on port 8000
- Check CORS configuration in `backend/app/main.py`

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Krishneshwaran**
- GitHub: [@Krishneshwaran](https://github.com/Krishneshwaran)
- Repository: [Meta-Mind](https://github.com/Krishneshwaran/Meta-Mind)

---

## 🙏 Acknowledgments

- **DeepSeek AI** - For the DeepSeek-R1 model
- **Groq** - For fast LLM inference API
- **Shadcn/UI** - For beautiful UI components
- **Vercel** - For Next.js framework
- **FastAPI** - For modern Python web framework

---

## 🔮 Future Enhancements

- [ ] User authentication and authorization
- [ ] Multi-language support
- [ ] Advanced model fine-tuning options
- [ ] Real-time collaboration features
- [ ] Model performance A/B testing
- [ ] Integration with more LLM providers
- [ ] Advanced analytics and reporting
- [ ] Mobile application
- [ ] Voice input/output support
- [ ] Context-aware conversations

---

<div align="center">
  <p>Made with ❤️ by Krishneshwaran</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>
