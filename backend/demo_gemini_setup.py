#!/usr/bin/env python3
"""
Demo script showing how to use Gemini image generation in MetaMind
"""
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def demo_setup_instructions():
    """Show setup instructions"""
    print("🚀 MetaMind Gemini Image Generation Setup")
    print("=" * 50)

    # Check API keys
    gemini_key = os.getenv("GEMINI_API_KEY")
    openrouter_key = os.getenv("OPENROUTER_API_KEY")

    gemini_valid = gemini_key and gemini_key != 'your_gemini_api_key_here' and gemini_key.startswith('AIzaSy')
    openrouter_valid = openrouter_key and openrouter_key != 'your_openrouter_api_key_here' and openrouter_key.startswith('sk-or-v1-')

    print("📋 API Key Status:")
    print(f"   Gemini API Key: {'✅ Set' if gemini_valid else '❌ Not set or invalid'}")
    print(f"   OpenRouter API Key: {'✅ Set' if openrouter_valid else '❌ Not set or invalid'}")

    print("\n🔧 Setup Instructions:")
    print("1. Get Gemini API Key:")
    print("   - Go to: https://aistudio.google.com/")
    print("   - Create a new API key")
    print("   - Add to backend/.env: GEMINI_API_KEY=your_key_here")

    print("\n2. Get OpenRouter API Key:")
    print("   - Go to: https://openrouter.ai/")
    print("   - Sign up and get API key")
    print("   - Add to backend/.env: OPENROUTER_API_KEY=your_key_here")

    print("\n3. Install dependencies:")
    print("   cd backend")
    print("   pip install -r requirements.txt")

    print("\n4. Start the application:")
    print("   # Terminal 1 - Backend")
    print("   cd backend && python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000")
    print("")
    print("   # Terminal 2 - Frontend")
    print("   cd metamind-app && npm run dev")

    print("\n🎨 How to use image generation:")
    print("1. Open the chat interface")
    print("2. Select 'Gemini 2.5 Flash' from the model dropdown")
    print("3. Type prompts like:")
    print("   - 'Generate an image of a cat'")
    print("   - 'Create a picture of a sunset'")
    print("   - 'Draw me a flower'")
    print("   - 'Make an art piece of abstract patterns'")

    print("\n✨ Features:")
    print("   - Automatic image generation detection")
    print("   - Images saved to backend/uploads/")
    print("   - Images displayed inline in chat")
    print("   - Support for various image generation prompts")

    if gemini_valid and openrouter_valid:
        print("\n🎉 Setup Complete! You can now use Gemini image generation.")
        print("\n🧪 Test it by running:")
        print("   python test_gemini_image.py")
    else:
        print("\n⚠️  Please set valid API keys to enable image generation.")
        print("   The current keys appear to be invalid or placeholder values.")

if __name__ == "__main__":
    demo_setup_instructions()