"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Bot, User, Settings, ChevronDown, ThumbsUp, ThumbsDown } from "lucide-react"
import AppSidebar from "@/components/app-sidebar"
import { motion } from "framer-motion"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeRaw from "rehype-raw"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  modelUsed?: string
  feedback?: "positive" | "negative" | null
  image_url?: string
  type?: string
}

interface Model {
  id: string
  name: string
  type: "base" | "fine-tuned"
  status: string
  description?: string
  accuracy?: number
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm MetaMind, your self-evolving AI assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [models, setModels] = useState<Model[]>([])
  const [activeModel, setActiveModel] = useState<string>("llama-3.3-70b-versatile")
  const [showModelSelector, setShowModelSelector] = useState(false)

  // Fetch available models
  const fetchModels = async () => {
    try {
      const response = await fetch("http://localhost:8000/models/list")
      const data = await response.json()
      
      const allModels: Model[] = [
        ...data.base_models.map((m: any) => ({ ...m, type: "base" })),
        ...data.trained_models.map((m: any) => ({ ...m, type: "fine-tuned" }))
      ]
      
      setModels(allModels)
      
      // Get active model
      const activeRes = await fetch("http://localhost:8000/models/active")
      const activeData = await activeRes.json()
      setActiveModel(activeData.active_model)
      
    } catch (error) {
      console.error("Error fetching models:", error)
    }
  }

  useEffect(() => {
    fetchModels()
    
    // Close model selector when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (showModelSelector && !target.closest('.model-selector')) {
        setShowModelSelector(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showModelSelector])

  const handleModelChange = async (modelId: string) => {
    try {
      await fetch("http://localhost:8000/models/set-active", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model_id: modelId })
      })
      
      setActiveModel(modelId)
      setShowModelSelector(false)
      
      // Add system message about model change
      const modelName = models.find(m => m.id === modelId)?.name || modelId
      const systemMessage: Message = {
        id: Date.now().toString(),
        role: "assistant", 
        content: `Switched to ${modelName}. How can I assist you with this model?`,
        timestamp: new Date(),
        modelUsed: modelId
      }
      setMessages(prev => [...prev, systemMessage])
      
    } catch (error) {
      console.error("Error setting active model:", error)
    }
  }

  // Handle feedback on messages
  const handleFeedback = async (messageId: string, feedbackType: "positive" | "negative") => {
    try {
      // Find the message
      const message = messages.find(m => m.id === messageId)
      if (!message || message.role !== "assistant") return

      // Find the corresponding user message (previous message)
      const messageIndex = messages.findIndex(m => m.id === messageId)
      const userMessage = messageIndex > 0 ? messages[messageIndex - 1] : null
      
      if (!userMessage || userMessage.role !== "user") return

      // Send feedback to backend
      const response = await fetch("http://localhost:8000/feedback/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: "demo_user",
          message_id: messageId,
          user_message: userMessage.content,
          assistant_response: message.content,
          feedback_type: feedbackType,
          model_id: message.modelUsed || activeModel,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        
        // Update message with feedback
        setMessages(prev =>
          prev.map(msg =>
            msg.id === messageId
              ? { ...msg, feedback: feedbackType }
              : msg
          )
        )
        
        // Check if retraining threshold reached
        if (data.should_retrain && data.retraining_available) {
          const confirmed = confirm(
            `🚀 Feedback Threshold Reached!\n\n` +
            `You've provided ${data.feedback_stats?.negative || 0} negative feedback entries.\n` +
            `Would you like to start GPU-accelerated retraining to improve this model?\n\n` +
            `⚡ GPU Training: 5-10 minutes\n` +
            `💻 CPU Training: 20-30 minutes\n\n` +
            `Click OK for GPU training, Cancel to skip.`
          )
          
          if (confirmed) {
            // Ask for GPU confirmation
            const useGPU = confirm(
              `🔥 GPU Training Confirmation\n\n` +
              `This will use your GPU for intensive training:\n` +
              `• High GPU memory usage\n` +
              `• 5-10 minutes training time\n` +
              `• May slow other applications\n\n` +
              `OK = Use GPU | Cancel = Use CPU instead`
            )
            
            // Trigger retraining
            try {
              const retrainResponse = await fetch(`http://localhost:8000/feedback/retrain/${message.modelUsed || activeModel}?use_gpu=${useGPU}`, {
                method: "POST"
              })
              
              if (retrainResponse.ok) {
                const retrainData = await retrainResponse.json()
                alert(`✅ Retraining started!\n\nMethod: ${retrainData.method}\nEstimated time: ${useGPU ? '5-10 minutes' : '20-30 minutes'}`)
              }
            } catch (error) {
              console.error("Error triggering retraining:", error)
              alert("❌ Failed to start retraining")
            }
          }
        } else if (data.retraining_started) {
          alert(`✅ Auto-retraining started!\n\nMethod: CPU simulation\nThe model will improve based on your feedback.`)
        }
        
        // Show confirmation
        console.log(`${feedbackType} feedback submitted for message ${messageId}`)
      }
      
    } catch (error) {
      console.error("Error submitting feedback:", error)
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      // Call backend API
      const response = await fetch("http://localhost:8000/chat/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: "demo_user",
          message: input,
          model_id: activeModel,
        }),
      })

      const data = await response.json()

      let content = data.response || "No response from server"
      
      // Add fallback indicator if using offline mode
      if (data.fallback) {
        content += "\n\n*Note: API temporarily unavailable - using offline mode*"
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: content,
        timestamp: new Date(),
        modelUsed: data.model_used || activeModel,
        image_url: data.image_url,
        type: data.type,
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    } catch (error) {
      console.error("Error sending message:", error)
      setIsLoading(false)
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: "assistant",
        content: "Oops! Something went wrong. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />

      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-border px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Chat</h1>
          
          {/* Model Selector */}
          <div className="relative model-selector">
            <Button
              variant="outline"
              onClick={() => setShowModelSelector(!showModelSelector)}
              className="flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              <span className="text-sm">
                {models.find(m => m.id === activeModel)?.name || "Select Model"}
              </span>
              <ChevronDown className="w-4 h-4" />
            </Button>
            
            {showModelSelector && (
              <div className="absolute top-full right-0 mt-2 w-80 bg-background border border-border rounded-lg shadow-lg z-50">
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-3">Select AI Model</h3>
                  
                  {/* Base Models */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Base Models</h4>
                    <div className="space-y-1">
                      {models.filter(m => m.type === "base").map(model => (
                        <button
                          key={model.id}
                          onClick={() => handleModelChange(model.id)}
                          className={`w-full text-left p-2 rounded text-sm hover:bg-muted transition-colors ${
                            activeModel === model.id ? "bg-muted" : ""
                          }`}
                        >
                          <div className="font-medium">{model.name}</div>
                          {model.description && (
                            <div className="text-xs text-muted-foreground">{model.description}</div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Fine-tuned Models */}
                  {models.filter(m => m.type === "fine-tuned").length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Fine-tuned Models</h4>
                      <div className="space-y-1">
                        {models.filter(m => m.type === "fine-tuned").map(model => (
                          <button
                            key={model.id}
                            onClick={() => handleModelChange(model.id)}
                            className={`w-full text-left p-2 rounded text-sm hover:bg-muted transition-colors ${
                              activeModel === model.id ? "bg-muted" : ""
                            }`}
                          >
                            <div className="font-medium">{model.name}</div>
                            <div className="text-xs text-muted-foreground">
                              Accuracy: {model.accuracy}% • {model.description}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-4 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              {/* Avatar */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === "user" ? "bg-foreground" : "bg-muted"
                }`}
              >
                {message.role === "user" ? (
                  <User className="w-5 h-5 text-background" />
                ) : (
                  <Bot className="w-5 h-5 text-foreground" />
                )}
              </div>

              {/* Message bubble */}
              <div className={`max-w-2xl ${message.role === "user" ? "text-right" : "text-left"}`}>
                <div
                  className={`inline-block px-4 py-3 rounded-2xl ${
                    message.role === "user" ? "bg-foreground text-background" : "bg-muted text-foreground"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <div className="text-sm leading-relaxed">
                      {/* Display image if available */}
                      {message.image_url && (
                        <div className="mb-4">
                          <img
                            src={`http://localhost:8000${message.image_url}`}
                            alt="Generated Image"
                            className="max-w-full h-auto rounded-lg shadow-lg"
                            style={{ maxHeight: "512px" }}
                          />
                        </div>
                      )}
                      
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeRaw]}
                        components={{
                          p: ({ node, ...props }) => <p className="mb-2" {...props} />,
                          code: ({ className, children, ...props }) => (
                            <code
                              className="bg-gray-100 px-1 py-0.5 rounded text-sm"
                              {...props}
                            >
                              {children}
                            </code>
                          ),
                          a: ({ node, ...props }) => (
                            <a className="text-blue-500 underline" {...props} />
                          ),
                          img: ({ node, ...props }) => (
                            <img
                              className="max-w-full h-auto rounded-lg"
                              {...props}
                            />
                          ),
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1 px-2">
                  {message.timestamp.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                  {message.role === "assistant" && message.modelUsed && (
                    <span className="ml-2 text-xs bg-muted px-1.5 py-0.5 rounded">
                      {models.find(m => m.id === message.modelUsed)?.name || message.modelUsed}
                    </span>
                  )}
                </p>
                
                {/* Feedback buttons for assistant messages */}
                {message.role === "assistant" && (
                  <div className="flex items-center gap-1 mt-2 px-2">
                    <button
                      onClick={() => handleFeedback(message.id, "positive")}
                      className={`p-1 rounded-full transition-colors hover:bg-green-100 ${
                        message.feedback === "positive" 
                          ? "bg-green-100 text-green-600" 
                          : "text-muted-foreground hover:text-green-600"
                      }`}
                      title="Good response - help model learn from this"
                    >
                      <ThumbsUp className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleFeedback(message.id, "negative")}
                      className={`p-1 rounded-full transition-colors hover:bg-red-100 ${
                        message.feedback === "negative" 
                          ? "bg-red-100 text-red-600" 
                          : "text-muted-foreground hover:text-red-600"
                      }`}
                      title="Poor response - help model improve"
                    >
                      <ThumbsDown className="w-3 h-3" />
                    </button>
                    {message.feedback && (
                      <span className="text-xs text-muted-foreground ml-2">
                        {message.feedback === "positive" ? "👍 Helpful" : "👎 Needs improvement"}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex gap-4"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-muted">
                <Bot className="w-5 h-5 text-foreground" />
              </div>

              <div className="max-w-2xl text-left">
                <div className="inline-block px-4 py-3 rounded-2xl bg-muted text-foreground">
                  <div className="flex items-center gap-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-2 h-2 bg-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-foreground rounded-full animate-bounce"></div>
                    </div>
                    <span className="text-sm">MetaMind is thinking...</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-border px-6 py-4">
          <div className="max-w-4xl mx-auto flex gap-3">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  handleSend()
                }
              }}
              placeholder="Type your message..."
              className="min-h-[60px] resize-none"
            />
            <Button onClick={handleSend} size="lg" className="px-6">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
