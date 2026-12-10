"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Play, Pause, CheckCircle, Clock, AlertCircle } from "lucide-react"
import AppSidebar from "./app-sidebar"

interface TrainingJob {
  id: string
  name: string
  status: "completed" | "training" | "pending"
  progress: number
  startTime: string
  duration: string
  accuracy: number
}

export default function Training() {
  const [trainingJobs, setTrainingJobs] = useState<TrainingJob[]>([])
  const [loadingJobs, setLoadingJobs] = useState(true)
  const [modelName, setModelName] = useState("")
  const [baseModel, setBaseModel] = useState("GPT-4")
  const [epochs, setEpochs] = useState(3)
  const [learningRate, setLearningRate] = useState(0.0001)
  const [description, setDescription] = useState("")
  const [trainingFile, setTrainingFile] = useState<File | null>(null)

  // Fetch training jobs from backend
  const fetchTrainingJobs = async () => {
    try {
      const res = await fetch("http://localhost:8000/models/list")
      const data = await res.json()
      const mappedJobs = data.map((job: any) => ({
        id: job.id || job.name,
        name: job.name,
        status: job.status || "pending",
        progress: job.progress || 0,
        startTime: job.start_time || job.startTime || "Queued",
        duration: job.duration || "-",
        accuracy: job.accuracy || 0,
      }))
      setTrainingJobs(mappedJobs)
      setLoadingJobs(false)
    } catch (error) {
      console.error("Error fetching training jobs:", error)
      setLoadingJobs(false)
    }
  }

  useEffect(() => {
    fetchTrainingJobs()
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "training":
        return <Clock className="w-5 h-5 text-foreground animate-spin" />
      case "pending":
        return <AlertCircle className="w-5 h-5 text-muted-foreground" />
      default:
        return null
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setTrainingFile(e.target.files[0])
    }
  }

  const handleStartTraining = async () => {
    if (!modelName.trim()) return

    try {
      const formData = new FormData()
      formData.append("model_name", modelName)
      formData.append("base_model", baseModel)
      formData.append("epochs", String(epochs))
      formData.append("learning_rate", String(learningRate))
      formData.append("description", description)
      if (trainingFile) {
        formData.append("file", trainingFile)
      }

      const res = await fetch("http://localhost:8000/models/train", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      console.log("Training started:", data)

      fetchTrainingJobs()
    } catch (error) {
      console.error("Error starting training:", error)
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Model Training</h1>
            <p className="text-muted-foreground mt-2">Fine-tune and train custom AI models</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Training Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Create New Training Job</CardTitle>
                  <CardDescription>Upload your training data and configure parameters</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="model-name">Model Name</Label>
                    <Input
                      id="model-name"
                      placeholder="Enter model name"
                      value={modelName}
                      onChange={(e) => setModelName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="base-model">Base Model</Label>
                    <select
                      id="base-model"
                      value={baseModel}
                      onChange={(e) => setBaseModel(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option>GPT-4</option>
                      <option>Claude-3</option>
                      <option>LLaMA-3</option>
                      <option>Gemini Pro</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="training-data">Training Data</Label>
                    <div
                      className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-foreground transition-colors cursor-pointer bg-muted/50"
                      onClick={() => document.getElementById("file-input")?.click()}
                    >
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        {trainingFile ? trainingFile.name : "Click to upload or drag and drop"}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">JSON, CSV, or TXT files (max 100MB)</p>
                    </div>
                    <input
                      id="file-input"
                      type="file"
                      accept=".csv,.json,.txt"
                      className="hidden"
                      onChange={handleFileSelect}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="epochs">Epochs</Label>
                      <Input
                        id="epochs"
                        type="number"
                        value={epochs}
                        onChange={(e) => setEpochs(Number(e.target.value))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="learning-rate">Learning Rate</Label>
                      <Input
                        id="learning-rate"
                        type="number"
                        step="0.0001"
                        value={learningRate}
                        onChange={(e) => setLearningRate(Number(e.target.value))}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description (Optional)</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the purpose of this model..."
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>

                  <Button
                    className="w-full bg-foreground text-background hover:bg-foreground/90"
                    onClick={handleStartTraining}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Training
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Training Jobs */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Active Jobs</CardTitle>
                  <CardDescription>Monitor your training progress</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {loadingJobs ? (
                    <p className="text-muted-foreground">Loading training jobs...</p>
                  ) : (
                    trainingJobs.map((job) => (
                      <div key={job.id} className="p-4 border border-border rounded-lg space-y-3 bg-card">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground text-sm">{job.name}</h4>
                            <p className="text-xs text-muted-foreground mt-1">{job.startTime}</p>
                          </div>
                          {getStatusIcon(job.status)}
                        </div>

                        {job.status === "training" && (
                          <>
                            <div className="space-y-1">
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Progress</span>
                                <span>{job.progress}%</span>
                              </div>
                              <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-foreground transition-all"
                                  style={{ width: `${job.progress}%` }}
                                />
                              </div>
                            </div>
                            <Button variant="outline" size="sm" className="w-full bg-transparent">
                              <Pause className="w-3 h-3 mr-2" />
                              Pause
                            </Button>
                          </>
                        )}

                        {job.status === "completed" && (
                          <div className="text-xs space-y-1">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Duration:</span>
                              <span className="text-foreground font-medium">{job.duration}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Accuracy:</span>
                              <span className="text-foreground font-medium">{job.accuracy}%</span>
                            </div>
                          </div>
                        )}

                        {job.status === "pending" && <p className="text-xs text-muted-foreground">Waiting in queue...</p>}
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
