"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Copy, Star, Bookmark } from "lucide-react"
import AppSidebar from "./app-sidebar"

export default function Prompts() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = ["all", "coding", "writing", "analysis", "creative", "business"]

  const prompts = [
    {
      id: 1,
      title: "Code Review Assistant",
      description: "Analyze code for bugs, performance issues, and best practices",
      category: "coding",
      prompt:
        "Review the following code and provide feedback on: 1) Potential bugs, 2) Performance optimizations, 3) Best practices, 4) Security concerns",
      uses: 1247,
      saved: true,
    },
    {
      id: 2,
      title: "Blog Post Writer",
      description: "Generate engaging blog posts on any topic",
      category: "writing",
      prompt:
        "Write a comprehensive blog post about [TOPIC]. Include: 1) Engaging introduction, 2) Key points with examples, 3) Actionable takeaways, 4) Compelling conclusion",
      uses: 892,
      saved: false,
    },
    {
      id: 3,
      title: "Data Analysis Expert",
      description: "Analyze datasets and provide insights",
      category: "analysis",
      prompt:
        "Analyze the following data and provide: 1) Key trends and patterns, 2) Statistical insights, 3) Actionable recommendations, 4) Visualization suggestions",
      uses: 654,
      saved: true,
    },
    {
      id: 4,
      title: "Creative Story Generator",
      description: "Create engaging stories with plot twists",
      category: "creative",
      prompt:
        "Write a creative story about [THEME] that includes: 1) Compelling characters, 2) Unexpected plot twist, 3) Vivid descriptions, 4) Satisfying conclusion",
      uses: 543,
      saved: false,
    },
    {
      id: 5,
      title: "Business Plan Creator",
      description: "Generate comprehensive business plans",
      category: "business",
      prompt:
        "Create a business plan for [BUSINESS IDEA] including: 1) Executive summary, 2) Market analysis, 3) Financial projections, 4) Marketing strategy",
      uses: 421,
      saved: false,
    },
    {
      id: 6,
      title: "API Documentation Writer",
      description: "Generate clear API documentation",
      category: "coding",
      prompt:
        "Write API documentation for [ENDPOINT] that includes: 1) Description, 2) Parameters, 3) Request/response examples, 4) Error codes",
      uses: 389,
      saved: true,
    },
  ]

  const filteredPrompts = prompts.filter(
    (prompt) =>
      (selectedCategory === "all" || prompt.category === selectedCategory) &&
      (prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Prompt Library</h1>
              <p className="text-muted-foreground mt-2">Pre-built prompts and templates for common tasks</p>
            </div>
            <Button className="bg-foreground text-background hover:bg-foreground/90 gap-2">
              <Plus className="w-4 h-4" />
              Create Prompt
            </Button>
          </div>

          {/* Search and Categories */}
          <div className="mb-6 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search prompts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category ? "bg-foreground text-background hover:bg-foreground/90" : ""
                  }
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          {/* Prompts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPrompts.map((prompt) => (
              <Card key={prompt.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-foreground text-lg">{prompt.title}</CardTitle>
                      <CardDescription className="mt-1">{prompt.description}</CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={prompt.saved ? "text-foreground" : "text-muted-foreground hover:text-foreground"}
                    >
                      <Bookmark className={`w-4 h-4 ${prompt.saved ? "fill-current" : ""}`} />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <Badge variant="secondary" className="bg-muted text-foreground hover:bg-muted/80">
                      {prompt.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="w-3 h-3" />
                      {prompt.uses} uses
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-3 rounded-lg border border-border mb-4">
                    <p className="text-sm text-muted-foreground line-clamp-3">{prompt.prompt}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 gap-2 bg-transparent">
                      <Copy className="w-4 h-4" />
                      Copy
                    </Button>
                    <Button className="flex-1 bg-foreground text-background hover:bg-foreground/90">Use Prompt</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPrompts.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No prompts found</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
