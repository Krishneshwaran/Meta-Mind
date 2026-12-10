"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Calendar, MessageSquare, Trash2, Download, Filter } from "lucide-react"
import AppSidebar from "./app-sidebar"

export default function History() {
  const [searchQuery, setSearchQuery] = useState("")

  const conversations = [
    {
      id: 1,
      title: "Building a React Dashboard",
      model: "GPT-4",
      date: "2024-01-15",
      messages: 24,
      tokens: 3420,
    },
    {
      id: 2,
      title: "Python Data Analysis Help",
      model: "Claude-3",
      date: "2024-01-14",
      messages: 18,
      tokens: 2890,
    },
    {
      id: 3,
      title: "API Integration Questions",
      model: "Gemini Pro",
      date: "2024-01-14",
      messages: 12,
      tokens: 1560,
    },
    {
      id: 4,
      title: "Machine Learning Concepts",
      model: "GPT-4",
      date: "2024-01-13",
      messages: 31,
      tokens: 4720,
    },
    {
      id: 5,
      title: "Database Schema Design",
      model: "Claude-3",
      date: "2024-01-12",
      messages: 15,
      tokens: 2100,
    },
    {
      id: 6,
      title: "CSS Flexbox Layout",
      model: "LLaMA-3",
      date: "2024-01-11",
      messages: 9,
      tokens: 1230,
    },
  ]

  const filteredConversations = conversations.filter((conv) =>
    conv.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Conversation History</h1>
            <p className="text-muted-foreground mt-2">Browse and manage your past conversations</p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </div>

          {/* Conversations List */}
          <div className="space-y-4">
            {filteredConversations.map((conversation) => (
              <Card key={conversation.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{conversation.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {conversation.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageSquare className="w-4 h-4" />
                          {conversation.messages} messages
                        </div>
                        <div className="px-2 py-1 bg-muted rounded text-xs font-medium text-foreground">
                          {conversation.model}
                        </div>
                        <div className="text-xs">{conversation.tokens.toLocaleString()} tokens</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Button variant="ghost" size="icon" className="hover:bg-muted">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="hover:bg-muted hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredConversations.length === 0 && (
            <div className="text-center py-12">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No conversations found</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
