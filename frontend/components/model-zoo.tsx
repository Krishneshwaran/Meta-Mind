"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Zap } from "lucide-react"
import AppSidebar from "@/components/app-sidebar"
import { motion } from "framer-motion"

interface Model {
  id: string
  name: string
  version: string
  performance: number
  description: string
  isActive: boolean
}

export default function ModelZoo() {
  const [models, setModels] = useState<Model[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch models from backend
  const fetchModels = async () => {
    try {
      const res = await fetch("http://localhost:8000/models/list")
      const data = await res.json()
      // Combine base models and trained models into a single array
      const allModels = [
        ...(data.base_models || []).map((model: any) => ({
          id: model.id,
          name: model.name,
          version: "base",
          performance: 85, // Default performance for base models
          description: model.description,
          isActive: model.id === data.active_model,
        })),
        ...(data.trained_models || []).map((model: any) => ({
          id: model.id,
          name: model.name,
          version: "fine-tuned",
          performance: model.accuracy || 90,
          description: model.description || "Fine-tuned model",
          isActive: model.id === data.active_model,
        }))
      ]
      setModels(allModels)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching models:", error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchModels()
  }, [])

  // Set a model active via backend
  const handleSetActive = async (modelName: string) => {
    try {
      await fetch("http://localhost:8000/models/set-active", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model_name: modelName }),
      })
      // Update frontend state
      setModels((prev) =>
        prev.map((model) => ({
          ...model,
          isActive: model.name === modelName,
        })),
      )
    } catch (error) {
      console.error("Error setting active model:", error)
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-6 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Model Zoo</h1>
            <p className="text-muted-foreground">Explore and manage different model variants</p>
          </div>

          {loading ? (
            <p className="text-muted-foreground">Loading models...</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {models.map((model, index) => (
                <motion.div
                  key={model.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl text-foreground flex items-center gap-2">
                            {model.name}
                            {model.isActive && (
                              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                                <CheckCircle2 className="w-3 h-3 mr-1" />
                                Active
                              </Badge>
                            )}
                          </CardTitle>
                          <CardDescription className="mt-1">{model.version}</CardDescription>
                        </div>
                        <Zap className="w-5 h-5 text-foreground" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{model.description}</p>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Performance Score</span>
                          <span className="font-semibold text-foreground">{model.performance}%</span>
                        </div>
                        <Progress value={model.performance} className="h-2" />
                      </div>

                      <Button
                        onClick={() => handleSetActive(model.name)}
                        disabled={model.isActive}
                        className="w-full"
                        variant={model.isActive ? "secondary" : "default"}
                      >
                        {model.isActive ? "Currently Active" : "Set as Active"}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
