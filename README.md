# MetaMind - Self-Evolving AI Platform

<div align="center">
  <h3>🧠 A Self-Modifying LLM Ecosystem That Continuously Improves</h3>
  <p>MetaMind is an advanced AI platform that combines multiple language models with a feedback-driven improvement system, enabling continuous learning and adaptation through user interactions.</p>
</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Project](#running-the-project)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Usage Guide](#usage-guide)
- [Advanced Features](#advanced-features)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**MetaMind** is a comprehensive full-stack AI application that provides:

- **Multi-Modal AI Chat**: Interactive conversations with text and image generation using Groq API and Gemini 2.0 Flash
- **GPU-Accelerated Model Training**: Fine-tune custom models with CUDA acceleration and PEFT techniques
- **Self-Improvement Loop**: Continuous learning from user feedback with automatic retraining triggers
- **Model Zoo Management**: Browse, compare, and switch between multiple AI model variants
- **Advanced Analytics Dashboard**: Real-time monitoring of model performance, GPU utilization, and system metrics
- **Comprehensive Feedback System**: Rate responses, provide detailed feedback, and track improvement over time
- **Evaluation Framework**: Automated model evaluation with performance metrics and comparison tools
- **Team Collaboration**: Multi-user support with shared model access and collaborative training
- **Enterprise-Ready**: Production deployment with monitoring, scaling, and security features

---

## ✨ Key Features

### 🤖 Multi-Modal AI Chat
- Real-time conversations with state-of-the-art language models
- **Image Generation**: Create images using Gemini 2.0 Flash with natural language prompts
- Markdown rendering for rich text responses
- Conversation history with persistent storage
- Multi-user support with isolated chat sessions
- Streaming responses for enhanced user experience

### 🏗️ Advanced Model Training
- **GPU Acceleration**: CUDA-powered training with PyTorch and Transformers
- **PEFT Fine-tuning**: Parameter-efficient fine-tuning for faster convergence
- **Quantization**: 4-bit quantization with BitsAndBytes for memory efficiency
- Upload custom datasets (CSV, JSON, TXT formats)
- Configurable training parameters (epochs, learning rate, batch size)
- Real-time training progress with GPU utilization monitoring
- Background job processing with status tracking
- Model evaluation and accuracy metrics

### 🔄 Self-Improvement System
- **Feedback-Driven Retraining**: Automatic model retraining based on user feedback thresholds
- **Continuous Learning**: Models improve over time through interaction analysis
- **Performance Tracking**: Monitor model improvement across versions
- **Retraining Triggers**: Configurable thresholds for automatic model updates

### 📊 Analytics & Monitoring
- **Real-time Dashboard**: Live metrics including conversations, token usage, and response times
- **GPU Monitoring**: NVIDIA GPU utilization, memory usage, and temperature tracking
- **Model Performance**: Accuracy metrics, response quality scores, and comparison analytics
- **Usage Analytics**: User engagement, feature adoption, and system performance
- **Historical Data**: Long-term trend analysis and performance forecasting

### 🎯 Model Management
- **Model Zoo**: Browse and compare multiple model variants
- **Dynamic Switching**: Change active models without restarting services
- **Version Control**: Track model versions and performance history
- **Model Metadata**: Detailed information about model capabilities and limitations
- **Performance Benchmarking**: Automated comparison across different models

### 💬 Advanced Feedback System
- **Multi-dimensional Rating**: Rate responses across multiple criteria
- **Detailed Comments**: Provide specific feedback for model improvement
- **Feedback Analysis**: AI-powered analysis of feedback patterns
- **Retraining Integration**: Feedback directly influences model training decisions
- **Historical Tracking**: Complete audit trail of user feedback

### 🧪 Evaluation Framework
- **Automated Testing**: Comprehensive model evaluation pipelines
- **Performance Metrics**: Accuracy, precision, recall, and custom metrics
- **Comparative Analysis**: Side-by-side model performance comparison
- **Benchmark Datasets**: Standardized evaluation datasets
- **Custom Evaluation**: User-defined evaluation criteria

### 👥 Team Collaboration
- **Multi-user Support**: Individual and team accounts
- **Shared Models**: Team access to trained models
- **Collaborative Training**: Joint model development and fine-tuning
- **Access Control**: Role-based permissions and model sharing
- **Activity Tracking**: Team productivity and contribution metrics

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    MetaMind Platform                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐         ┌──────────────┐                      │
│  │   Next.js    │         │   FastAPI    │                      │
│  │   Frontend   │ ◄─────► │   Backend    │                      │
│  │  (React 19)  │   REST  │  (Python)    │                      │
│  └──────────────┘   API   └──────────────┘                      │
│         │                         │                              │
│         │                         │                              │
│         ▼                         ▼                              │
│  ┌──────────────┐         ┌──────────────┐                      │
│  │  Tailwind    │         │   MongoDB    │                      │
│  │  Shadcn/UI   │         │   Database   │                      │
│  └──────────────┘         └──────────────┘                      │
│                                   │                              │
│                                   ▼                              │
│           ┌─────────────────────────────────────┐              │
│           │         AI Model Providers          │              │
│           ├─────────────────────────────────────┤              │
│           │  ┌──────────────┐  ┌──────────────┐ │              │
│           │  │   Groq API   │  │ Gemini 2.0   │ │              │
│           │  │   (Text)     │  │ Flash (Img)  │ │              │
│           │  └──────────────┘  └──────────────┘ │              │
│           └─────────────────────────────────────┘              │
│                                                                 │
│           ┌─────────────────────────────────────┐              │
│           │      Local GPU Training             │              │
│           │   PyTorch + Transformers + PEFT     │              │
│           └─────────────────────────────────────┘              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Request** → Frontend (Next.js) → API Call → Backend (FastAPI)
2. **Text Processing** → Groq API → Response Generation
3. **Image Generation** → Gemini 2.0 Flash → PNG Image Creation → Static File Serving
4. **Model Training** → GPU Processing (PyTorch/Transformers) → Model Storage
5. **Feedback Collection** → Analysis → Retraining Triggers → Model Updates
6. **Analytics** → Real-time Monitoring → Dashboard Updates

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.2.4 (App Router)
- **React**: 19 with TypeScript 5
- **Styling**: Tailwind CSS 4.1.9 with Shadcn/UI components
- **Animations**: Framer Motion for smooth transitions
- **Markdown**: React Markdown with GitHub Flavored Markdown and raw HTML support
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React icon library
- **State Management**: React hooks with context providers
- **Theming**: next-themes for dark/light mode support

### Backend
- **Framework**: FastAPI with automatic OpenAPI documentation
- **Language**: Python 3.10+ with async/await support
- **ASGI Server**: Uvicorn for high-performance async serving
- **Database**: MongoDB with PyMongo driver
- **File Uploads**: python-multipart for handling training data
- **Environment**: python-dotenv for configuration management
- **CORS**: Configurable cross-origin resource sharing

### AI/ML Stack
- **Text Generation**: Groq API (openai/gpt-oss-120b model)
- **Image Generation**: Google Gemini 2.0 Flash
- **Local Models**: DeepSeek-R1-Distill-Qwen-1.5B via Transformers
- **GPU Training**: PyTorch 2.0+ with CUDA acceleration
- **Fine-tuning**: PEFT (Parameter-Efficient Fine-Tuning)
- **Quantization**: BitsAndBytes for 4-bit quantization
- **Datasets**: Hugging Face Datasets library
- **Tokenization**: AutoTokenizer with model-specific optimizations

### Infrastructure
- **Database**: MongoDB Atlas or local MongoDB instance
- **File Storage**: Local filesystem with FastAPI static file serving
- **GPU Monitoring**: NVIDIA ML library for hardware metrics
- **System Monitoring**: psutil for CPU/memory tracking
- **Background Jobs**: Async processing for long-running tasks

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

### System Requirements
- **Python**: 3.10 or higher
- **Node.js**: 18 or higher
- **pnpm**: Latest version (or npm/yarn)
- **MongoDB**: Local installation or MongoDB Atlas account
- **Git**: For version control

### GPU Requirements (Optional but Recommended)
- **NVIDIA GPU**: CUDA-compatible GPU (GTX 1060 or higher)
- **CUDA Toolkit**: 11.8 or higher
- **cuDNN**: Compatible with CUDA version
- **GPU Memory**: Minimum 4GB VRAM (8GB+ recommended)

### API Keys Required
- **MongoDB Connection String**: From [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Groq API Key**: From [Groq Console](https://console.groq.com/)
- **Google AI API Key**: From [Google AI Studio](https://makersuite.google.com/app/apikey)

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
env\Scripts\activate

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

Create a `.env` file in the `backend` directory:

```bash
cd backend
touch .env
```

Add the following environment variables:

```env
# Database Configuration
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/
DATABASE_NAME=metamind_db

# AI API Keys
GROQ_API_KEY=your_groq_api_key_here
GOOGLE_API_KEY=your_google_ai_api_key_here

# Application Settings
ENVIRONMENT=development
DEBUG=True

# GPU Settings (optional)
CUDA_VISIBLE_DEVICES=0
PYTORCH_CUDA_ALLOC_CONF=max_split_size_mb:512

# Training Configuration
MAX_TRAINING_JOBS=3
DEFAULT_EPOCHS=3
DEFAULT_LEARNING_RATE=2e-5
```

### Frontend Configuration

The frontend automatically connects to `http://localhost:8000` for API calls. To change this, create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=MetaMind
```

---

## 🎬 Running the Project

### Development Mode

#### Start Backend Server

```bash
# From backend directory with activated virtual environment
cd backend
source env/bin/activate

# Run with uvicorn (recommended for development)
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

# Or with python module
python -m uvicorn app.main:app --reload --port 8000
```

#### Start Frontend Development Server

```bash
# From frontend directory
cd metamind-app\ \(1\)

# Start Next.js development server
pnpm dev

# Or with npm
npm run dev
```

### Production Mode

#### Backend Production Deployment

```bash
# Use multiple workers for better performance
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4

# Or use Gunicorn for production
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

#### Frontend Production Build

```bash
cd metamind-app\ \(1\)
pnpm build
pnpm start
```

### Access Points

- **Landing Page**: http://localhost:3000
- **Chat Interface**: http://localhost:3000/chat
- **Dashboard**: http://localhost:3000/dashboard
- **Model Zoo**: http://localhost:3000/model-zoo
- **Training**: http://localhost:3000/training
- **Feedback**: http://localhost:3000/feedback
- **API Documentation**: http://localhost:8000/docs (FastAPI)
- **API Reference**: http://localhost:8000/redoc (FastAPI)

---

## 📚 API Documentation

### Base URL
```
http://localhost:8000
```

### Authentication
Currently, the API uses simple user identification. Add `user_id` to request bodies for user-specific operations.

### Core Endpoints

#### Chat Endpoints

**POST `/chat/send`**
- Send a message to the AI and receive text/image responses
- Request Body:
  ```json
  {
    "user_id": "string",
    "message": "string",
    "model": "groq" | "gemini" | "local"
  }
  ```
- Response:
  ```json
  {
    "response": "string",
    "image_url": "string (optional)",
    "model_used": "string",
    "timestamp": "string"
  }
  ```

**GET `/chat/history/{user_id}`**
- Retrieve chat history for a user
- Response: Array of chat message objects

#### Model Management Endpoints

**GET `/models/list`**
- List all available models (base and trained)
- Response:
  ```json
  {
    "models": [
      {
        "name": "string",
        "type": "base" | "trained",
        "status": "active" | "inactive",
        "performance_metrics": {},
        "created_at": "string"
      }
    ]
  }
  ```

**POST `/models/train`**
- Start a new model training job
- Request: Multipart form data
  - `model_name`: string (required)
  - `base_model`: string (required)
  - `epochs`: integer (default: 3)
  - `learning_rate`: float (default: 2e-5)
  - `batch_size`: integer (default: 4)
  - `description`: string (optional)
  - `file`: file upload (CSV/JSON/TXT)
- Response: Training job status object

**POST `/models/set-active`**
- Set a model as the active model for chat
- Request Body:
  ```json
  {
    "model_name": "string"
  }
  ```

**GET `/models/status/{job_id}`**
- Check training job status and progress
- Response: Job status with progress metrics

#### Feedback Endpoints

**POST `/feedback/submit`**
- Submit feedback for a chat response
- Request Body:
  ```json
  {
    "chat_id": "string",
    "user_id": "string",
    "rating": 1-5,
    "comments": "string (optional)",
    "categories": ["accuracy", "relevance", "helpfulness"]
  }
  ```

**GET `/feedback/list`**
- List feedback entries with filtering options
- Query Parameters: `user_id`, `rating`, `date_from`, `date_to`

**GET `/feedback/analytics`**
- Get feedback analytics and trends
- Response: Aggregated feedback statistics

#### Evaluation Endpoints

**POST `/evaluation/run`**
- Run comprehensive evaluation on a model
- Request Body:
  ```json
  {
    "model_name": "string",
    "test_dataset": "string (optional)",
    "metrics": ["accuracy", "precision", "recall", "f1"]
  }
  ```
- Response: Evaluation results with detailed metrics

**GET `/evaluation/compare`**
- Compare performance between models
- Query Parameters: `model1`, `model2`, `metric`

#### Analytics Endpoints

**GET `/analytics/dashboard`**
- Get comprehensive dashboard metrics
- Response: Real-time system and model metrics

**GET `/analytics/gpu`**
- Get GPU utilization and performance metrics
- Response: GPU status and monitoring data

### Interactive API Documentation

FastAPI provides automatic interactive documentation:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## 📁 Project Structure

```
Meta-Mind/
├── README.md                          # Comprehensive documentation
├── sample.csv                         # Sample training dataset
│
├── backend/                           # FastAPI backend application
│   ├── app/
│   │   ├── main.py                    # Application entry point & CORS config
│   │   ├── core/
│   │   │   ├── config.py              # Application configuration
│   │   │   └── urils.py               # Utility functions
│   │   ├── database/
│   │   │   └── connection.py          # MongoDB connection management
│   │   ├── routes/                    # API route handlers
│   │   │   ├── chat.py                # Chat & image generation endpoints
│   │   │   ├── models.py              # Model management & training
│   │   │   ├── feedback.py            # Feedback collection & analysis
│   │   │   └── evaluation.py          # Model evaluation & comparison
│   │   └── services/                  # Business logic layer
│   │       ├── chat_service.py        # Multi-model chat orchestration
│   │       ├── model_service.py       # GPU training & model management
│   │       ├── feedback_service.py    # Feedback processing & retraining
│   │       └── evaluation_service.py  # Model evaluation framework
│   ├── uploads/                       # Training data & generated images
│   ├── requirements.txt               # Python dependencies
│   └── .env                           # Environment configuration
│
├── metamind-app (1)/                  # Next.js frontend application
│   ├── app/                           # Next.js App Router pages
│   │   ├── layout.tsx                 # Root layout with providers
│   │   ├── page.tsx                   # Landing page
│   │   ├── globals.css                # Global Tailwind styles
│   │   ├── api-docs/                  # API documentation page
│   │   ├── billing/                   # Billing & subscription
│   │   ├── chat/                      # AI chat interface
│   │   ├── dashboard/                 # Analytics dashboard
│   │   ├── feedback/                  # Feedback management
│   │   ├── history/                   # Chat history
│   │   ├── model-zoo/                 # Model browser & management
│   │   ├── prompts/                   # Prompt templates
│   │   ├── settings/                  # User settings
│   │   ├── team/                      # Team collaboration
│   │   └── training/                  # Model training interface
│   ├── components/                    # Reusable React components
│   │   ├── app-sidebar.tsx            # Navigation sidebar
│   │   ├── chat-interface.tsx         # Chat UI with image support
│   │   ├── dashboard.tsx              # Dashboard widgets
│   │   ├── landing-page.tsx           # Marketing landing page
│   │   ├── model-zoo.tsx              # Model management UI
│   │   ├── training.tsx               # Training job interface
│   │   ├── feedback-page.tsx          # Feedback collection UI
│   │   ├── theme-provider.tsx         # Theme context provider
│   │   ├── theme-toggle.tsx           # Dark/light mode toggle
│   │   └── ui/                        # Shadcn/UI component library
│   ├── hooks/                         # Custom React hooks
│   ├── lib/                           # Utility functions & configurations
│   ├── public/                        # Static assets
│   ├── package.json                   # Node.js dependencies
│   ├── next.config.mjs                # Next.js configuration
│   ├── tsconfig.json                  # TypeScript configuration
│   └── pnpm-lock.yaml                 # Package lock file
│
└── models/                            # Local AI model storage
    └── DeepSeek-R1-Distill-Qwen-1.5B/ # Pre-trained model files
        ├── config.json
        ├── model.safetensors
        ├── tokenizer.json
        └── README.md
```

---

## 📖 Usage Guide

### 1. Getting Started

1. **Access the Application**: Navigate to http://localhost:3000
2. **Explore Features**: Use the sidebar to navigate between different sections
3. **Start Chatting**: Go to the Chat page to begin interacting with AI models

### 2. AI Chat with Image Generation

1. **Navigate to Chat**: http://localhost:3000/chat
2. **Select Model**: Choose from Groq (text), Gemini (images), or Local models
3. **Send Messages**: Type your message and press Enter
4. **Image Generation**: Use prompts like "Generate an image of..." to create images
5. **View Responses**: Responses appear in real-time with markdown formatting
6. **Image Display**: Generated images are automatically displayed in the chat

### 3. Training Custom Models

1. **Access Training**: http://localhost:3000/training
2. **Configure Model**:
   - Enter a unique model name
   - Select a base model
   - Upload training data (CSV/JSON/TXT)
   - Set training parameters (epochs, learning rate)
3. **Start Training**: Click "Start Training" to begin GPU-accelerated training
4. **Monitor Progress**: Watch real-time progress with GPU utilization metrics
5. **View Results**: Completed models appear in the Model Zoo

### 4. Managing Models

1. **Visit Model Zoo**: http://localhost:3000/model-zoo
2. **Browse Models**: View all available base and trained models
3. **Compare Performance**: Check metrics and capabilities
4. **Switch Active Model**: Click "Set as Active" to change the chat model
5. **View Details**: Access detailed information about each model

### 5. Providing Feedback

1. **After Chat**: Use the feedback interface in the chat or visit http://localhost:3000/feedback
2. **Rate Responses**: Give 1-5 star ratings
3. **Add Comments**: Provide detailed feedback for improvement
4. **Submit**: Feedback automatically triggers model improvement analysis

### 6. Monitoring Performance

1. **Dashboard Access**: http://localhost:3000/dashboard
2. **View Metrics**:
   - Total conversations and token usage
   - Active model performance
   - GPU utilization and system health
   - Response time analytics
3. **Real-time Updates**: Dashboard updates automatically with live data

### 7. Team Collaboration

1. **Team Management**: http://localhost:3000/team
2. **User Management**: Add team members and manage permissions
3. **Shared Models**: Access team-trained models
4. **Collaborative Training**: Work together on model development

---

## 🚀 Advanced Features

### GPU-Accelerated Training

MetaMind supports advanced GPU training with the following features:

- **CUDA Acceleration**: Automatic GPU detection and utilization
- **PEFT Fine-tuning**: Parameter-efficient training for faster convergence
- **Quantization**: 4-bit quantization to reduce memory usage
- **Multi-GPU Support**: Distributed training across multiple GPUs
- **Memory Optimization**: Automatic batch size adjustment and gradient checkpointing

### Self-Improvement Loop

The platform implements a sophisticated self-improvement system:

- **Feedback Analysis**: AI-powered analysis of user feedback patterns
- **Retraining Triggers**: Automatic model updates based on feedback thresholds
- **Performance Tracking**: Continuous monitoring of model improvement
- **Version Control**: Maintain history of model versions and improvements

### Multi-Modal Capabilities

- **Text Generation**: High-quality text responses using Groq API
- **Image Generation**: Create images with Gemini 2.0 Flash
- **Hybrid Models**: Combine text and image generation in single conversations
- **Format Detection**: Automatic detection of image generation requests

### Enterprise Features

- **User Management**: Individual and team accounts with permissions
- **Audit Logging**: Complete tracking of all user actions and model changes
- **Data Privacy**: Secure handling of user data and conversations
- **Scalability**: Horizontal scaling support for high-traffic deployments

---

## 🐳 Deployment

### Docker Deployment

#### Backend Dockerfile
```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### Frontend Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

#### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - MONGODB_URL=mongodb://mongodb:27017
    depends_on:
      - mongodb

  frontend:
    build: ./metamind-app (1)
    ports:
      - "3000:3000"

  mongodb:
    image: mongo:6.0
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

volumes:
  mongodb_data:
```

### Cloud Deployment

#### Vercel (Frontend)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd metamind-app (1)
vercel --prod
```

#### Railway (Backend)
1. Connect GitHub repository
2. Set environment variables
3. Deploy with Python runtime

#### AWS/GCP Deployment
- Use ECS/EKS for containerized deployment
- Configure load balancers for high availability
- Set up auto-scaling based on GPU utilization

---

## 🔧 Troubleshooting

### Backend Issues

**ModuleNotFoundError**
```bash
# Ensure virtual environment is activated
source env/bin/activate
pip install -r requirements.txt
```

**GPU Not Detected**
```bash
# Check CUDA installation
nvidia-smi
# Verify PyTorch CUDA
python -c "import torch; print(torch.cuda.is_available())"
```

**MongoDB Connection Error**
- Verify `MONGODB_URL` in `.env`
- Check network connectivity to MongoDB Atlas
- Ensure database user has correct permissions

**API Key Errors**
- Verify all API keys in `.env` file
- Check API rate limits and quotas
- Ensure internet connectivity for external APIs

### Frontend Issues

**Build Errors**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

**API Connection Failed**
- Confirm backend is running on port 8000
- Check CORS configuration in `backend/app/main.py`
- Verify `NEXT_PUBLIC_API_URL` environment variable

**Image Not Displaying**
- Check browser console for 404 errors
- Verify backend `/uploads` directory permissions
- Ensure images are being saved correctly

### Training Issues

**CUDA Out of Memory**
- Reduce batch size in training configuration
- Enable gradient checkpointing
- Use 4-bit quantization (already enabled)

**Training Not Starting**
- Check GPU availability with `nvidia-smi`
- Verify CUDA_VISIBLE_DEVICES setting
- Check available disk space for model storage

### Performance Issues

**Slow Responses**
- Check GPU utilization
- Monitor MongoDB query performance
- Consider increasing server resources

**High Memory Usage**
- Enable garbage collection in training scripts
- Use memory-efficient data loading
- Consider model quantization

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Development Setup
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Set up development environment following installation steps
4. Make your changes with proper testing

### Code Standards
- **Backend**: Follow PEP 8, use type hints, write comprehensive docstrings
- **Frontend**: Use ESLint, Prettier, follow React/TypeScript best practices
- **Testing**: Write unit tests for new features
- **Documentation**: Update README and docstrings for API changes

### Pull Request Process
1. Ensure all tests pass
2. Update documentation for new features
3. Follow conventional commit messages
4. Provide clear description of changes
5. Wait for code review and approval

### Areas for Contribution
- Additional AI model integrations
- Enhanced evaluation metrics
- Mobile application development
- Advanced analytics features
- Multi-language support
- Voice input/output capabilities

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

- **DeepSeek AI** - For the DeepSeek-R1 model architecture
- **Groq** - For ultra-fast LLM inference API
- **Google AI** - For Gemini 2.0 Flash image generation
- **Hugging Face** - For Transformers and Datasets libraries
- **PyTorch** - For the deep learning framework
- **Shadcn/UI** - For beautiful and accessible UI components
- **Vercel** - For Next.js framework and deployment platform
- **FastAPI** - For modern Python web framework
- **MongoDB** - For flexible document database

---

## 🔮 Future Roadmap

### Phase 1 (Current)
- ✅ Multi-modal chat with image generation
- ✅ GPU-accelerated model training
- ✅ Self-improvement feedback loop
- ✅ Comprehensive analytics dashboard

### Phase 2 (Upcoming)
- [ ] User authentication and authorization
- [ ] Real-time collaborative features
- [ ] Advanced A/B testing framework
- [ ] Integration with additional LLM providers
- [ ] Voice input/output support
- [ ] Mobile applications (iOS/Android)

### Phase 3 (Future)
- [ ] Multi-language support
- [ ] Advanced model interpretability
- [ ] Federated learning capabilities
- [ ] Edge deployment options
- [ ] Custom model marketplaces
- [ ] Advanced automation and orchestration

---

<div align="center">
  <p><strong>Made with ❤️ by Krishneshwaran</strong></p>
  <p>⭐ Star this repo if you find it helpful!</p>
  <p>🐛 Found a bug? <a href="https://github.com/Krishneshwaran/Meta-Mind/issues">Open an issue</a></p>
  <p>💡 Have a feature request? <a href="https://github.com/Krishneshwaran/Meta-Mind/discussions">Start a discussion</a></p>
</div>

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
