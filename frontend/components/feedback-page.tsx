"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { ThumbsUp, ThumbsDown, MessageSquare } from "lucide-react"
import AppSidebar from "@/components/app-sidebar"
import { motion } from "framer-motion"

interface Conversation {
  id: string
  question: string
  answer: string
  timestamp: Date
  rating?: "up" | "down"
  feedback?: string
}

export default function FeedbackPage() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      question: "What is machine learning?",
      answer:
        "Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed.",
      timestamp: new Date(Date.now() - 3600000),
      rating: "up",
    },
    {
      id: "2",
      question: "Explain neural networks",
      answer:
        "Neural networks are computing systems inspired by biological neural networks. They consist of interconnected nodes that process information.",
      timestamp: new Date(Date.now() - 7200000),
    },
    {
      id: "3",
      question: "How does self-improvement work?",
      answer:
        "Self-improvement in AI systems involves continuous learning from feedback, adapting models based on performance metrics, and optimizing responses over time.",
      timestamp: new Date(Date.now() - 10800000),
      rating: "down",
      feedback: "Could use more specific examples",
    },
  ])

  const [feedbackText, setFeedbackText] = useState("")
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)

  const handleRating = (id: string, rating: "up" | "down") => {
    setConversations((prev) => prev.map((conv) => (conv.id === id ? { ...conv, rating } : conv)))
  }

  const handleFeedbackSubmit = () => {
    if (selectedConversation && feedbackText.trim()) {
      setConversations((prev) =>
        prev.map((conv) => (conv.id === selectedConversation ? { ...conv, feedback: feedbackText } : conv)),
      )
      setFeedbackText("")
      setSelectedConversation(null)
    }
  }

  return (
    <div className="flex h-screen bg-white">
      <AppSidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-6 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-black mb-2">Feedback</h1>
            <p className="text-gray-600">Rate conversations and help improve the system</p>
          </div>

          <div className="space-y-4 max-w-4xl">
            {conversations.map((conv, index) => (
              <motion.div
                key={conv.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg text-black">{conv.question}</CardTitle>
                    <p className="text-xs text-gray-500">{conv.timestamp.toLocaleString()}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-700 leading-relaxed">{conv.answer}</p>
                    </div>

                    {conv.feedback && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <p className="text-xs font-medium text-blue-900 mb-1">Your Feedback:</p>
                        <p className="text-sm text-blue-700">{conv.feedback}</p>
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <Button
                        variant={conv.rating === "up" ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleRating(conv.id, "up")}
                        className="gap-2"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        Helpful
                      </Button>

                      <Button
                        variant={conv.rating === "down" ? "destructive" : "outline"}
                        size="sm"
                        onClick={() => handleRating(conv.id, "down")}
                        className="gap-2"
                      >
                        <ThumbsDown className="w-4 h-4" />
                        Not Helpful
                      </Button>

                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedConversation(conv.id)}
                            className="gap-2"
                          >
                            <MessageSquare className="w-4 h-4" />
                            Add Feedback
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-white">
                          <DialogHeader>
                            <DialogTitle className="text-black">Provide Detailed Feedback</DialogTitle>
                            <DialogDescription className="text-gray-600">
                              Help us improve by sharing your thoughts on this response
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <Textarea
                              value={feedbackText}
                              onChange={(e) => setFeedbackText(e.target.value)}
                              placeholder="What could be improved?"
                              className="min-h-[120px] bg-white text-black border-gray-300"
                            />
                            <Button onClick={handleFeedbackSubmit} className="w-full">
                              Submit Feedback
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
