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
  status: "completed" | "training" | "pending" | "failed"
  progress: number
  startTime: string
  duration: string
  accuracy: number
  epochs?: number
  currentEpoch?: number
  error?: string | null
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
  const [isTraining, setIsTraining] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [useGPU, setUseGPU] = useState(false)
  const [gpuInfo, setGpuInfo] = useState<any>(null)
  const [showGpuConfirmation, setShowGpuConfirmation] = useState(false)
  const [loadingGpuInfo, setLoadingGpuInfo] = useState(false)

  // Fetch training jobs from backend
  const fetchTrainingJobs = async () => {
    try {
      const res = await fetch("http://localhost:8000/models/list")
      const data = await res.json()
      
      // Extract training jobs from the response
      const jobs = data.training_jobs || []
      const mappedJobs = jobs.map((job: any) => ({
        id: job.id,
        name: job.name,
        status: job.status,
        progress: job.progress || 0,
        startTime: job.start_time || "Queued",
        duration: job.duration || "-",
        accuracy: job.accuracy || 0,
        epochs: job.epochs || 0,
        currentEpoch: job.current_epoch || 0,
        error: job.error || null
      }))
      setTrainingJobs(mappedJobs)
      setLoadingJobs(false)
    } catch (error) {
      console.error("Error fetching training jobs:", error)
      setError("Failed to load training jobs")
      setLoadingJobs(false)
    }
  }

  useEffect(() => {
    fetchTrainingJobs()
    fetchGpuInfo()
    
    // Set up polling for real-time updates
    const interval = setInterval(fetchTrainingJobs, 3000) // Poll every 3 seconds
    
    return () => clearInterval(interval)
  }, [])

  const fetchGpuInfo = async () => {
    try {
      setLoadingGpuInfo(true)
      const response = await fetch("http://localhost:8000/models/gpu-info")
      if (response.ok) {
        const data = await response.json()
        setGpuInfo(data)
      } else {
        setGpuInfo({ available: false, message: "GPU info not available" })
      }
    } catch (error) {
      console.error("Error fetching GPU info:", error)
      setGpuInfo({ available: false, message: "Error checking GPU" })
    } finally {
      setLoadingGpuInfo(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "training":
        return <Clock className="w-5 h-5 text-blue-600 animate-spin" />
      case "pending":
        return <AlertCircle className="w-5 h-5 text-yellow-600" />
      case "failed":
        return <AlertCircle className="w-5 h-5 text-red-600" />
      default:
        return null
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setTrainingFile(e.target.files[0])
    }
  }

  const handleTrainingSubmit = () => {
    // Validation
    if (!modelName.trim()) {
      setError("Model name is required")
      return
    }
    
    if (!trainingFile) {
      setError("Training data file is required")
      return
    }
    
    if (epochs < 1 || epochs > 100) {
      setError("Epochs must be between 1 and 100")
      return
    }

    // Check GPU usage and show confirmation if needed
    if (useGPU && gpuInfo?.available) {
      setShowGpuConfirmation(true)
      return
    }

    // Start training directly if not using GPU
    startTraining()
  }

  const startTraining = async () => {
    setIsTraining(true)
    setError("")
    setSuccess("")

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

      // Choose endpoint based on GPU usage
      const endpoint = useGPU && gpuInfo?.available ? "/models/train-gpu" : "/models/train"
      formData.append("use_gpu", String(useGPU))

      const res = await fetch(`http://localhost:8000${endpoint}`, {
        method: "POST",
        body: formData,
      })
      
      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.detail || "Training failed")
      }
      
      const data = await res.json()
      setSuccess(`Training started successfully! Job ID: ${data.job_id}`)
      
      // Reset form
      setModelName("")
      setDescription("")
      setTrainingFile(null)
      
      // Refresh jobs list
      fetchTrainingJobs()
      
    } catch (error: any) {
      console.error("Error starting training:", error)
      setError(error.message || "Failed to start training")
    } finally {
      setIsTraining(false)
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
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                      {error}
                    </div>
                  )}
                  
                  {success && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                      {success}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="model-name">Model Name</Label>
                    <Input
                      id="model-name"
                      placeholder="Enter model name (e.g., MyCustomGPT)"
                      value={modelName}
                      onChange={(e) => setModelName(e.target.value)}
                      disabled={isTraining}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="base-model">Base Model</Label>
                    <select
                      id="base-model"
                      value={baseModel}
                      onChange={(e) => setBaseModel(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      disabled={isTraining}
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
                        {trainingFile ? (
                          <span className="text-green-600 font-medium">{trainingFile.name}</span>
                        ) : (
                          "Click to upload or drag and drop"
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        JSON, CSV, or TXT files (max 100MB)
                        {trainingFile && (
                          <span className="ml-2 text-green-600">
                            • {(trainingFile.size / 1024 / 1024).toFixed(2)} MB
                          </span>
                        )}
                      </p>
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
                        min="1"
                        max="100"
                        value={epochs}
                        onChange={(e) => setEpochs(Number(e.target.value))}
                        disabled={isTraining}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="learning-rate">Learning Rate</Label>
                      <Input
                        id="learning-rate"
                        type="number"
                        step="0.0001"
                        min="0.0001"
                        max="1"
                        value={learningRate}
                        onChange={(e) => setLearningRate(Number(e.target.value))}
                        disabled={isTraining}
                      />
                    </div>
                  </div>

                  {/* GPU Training Option */}
                  <div className="space-y-4 p-4 bg-muted/30 rounded-lg border">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <Label className="text-sm font-medium">GPU Acceleration</Label>
                        <p className="text-xs text-muted-foreground">
                          {loadingGpuInfo ? "Checking GPU..." : 
                           gpuInfo?.available ? 
                             `${gpuInfo.device?.toUpperCase() || 'GPU'} detected - Faster training` : 
                             "No GPU detected - CPU training only"}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="gpu-checkbox"
                          checked={useGPU}
                          onChange={(e) => setUseGPU(e.target.checked)}
                          disabled={isTraining || !gpuInfo?.available}
                          className="rounded border-gray-300"
                        />
                        <Label htmlFor="gpu-checkbox" className="text-sm">
                          Use GPU
                        </Label>
                      </div>
                    </div>
                    
                    {gpuInfo?.available && gpuInfo.gpus && (
                      <div className="text-xs text-muted-foreground">
                        {gpuInfo.gpus.map((gpu: any, idx: number) => (
                          <div key={idx} className="flex justify-between">
                            <span>{gpu.name}</span>
                            <span>{gpu.memory_total}MB VRAM</span>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {useGPU && (
                      <div className="text-xs text-yellow-600 bg-yellow-50 p-2 rounded">
                        ⚠️ GPU training will use system resources and may take 5-10 minutes
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description (Optional)</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the purpose of this model..."
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      disabled={isTraining}
                    />
                  </div>

                  <Button
                    className="w-full bg-foreground text-background hover:bg-foreground/90 disabled:opacity-50"
                    onClick={handleTrainingSubmit}
                    disabled={isTraining}
                  >
                    {isTraining ? (
                      <>
                        <Clock className="w-4 h-4 mr-2 animate-spin" />
                        Starting Training...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Start Training
                      </>
                    )}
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
                            <div className="space-y-2">
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Progress</span>
                                <span>{job.progress}%</span>
                              </div>
                              <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-green-500 transition-all duration-500"
                                  style={{ width: `${job.progress}%` }}
                                />
                              </div>
                              {job.currentEpoch && (
                                <div className="text-xs text-muted-foreground">
                                  Epoch {job.currentEpoch} of {job.epochs}
                                </div>
                              )}
                            </div>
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

                        {job.status === "pending" && (
                          <p className="text-xs text-muted-foreground">Waiting in queue...</p>
                        )}
                        
                        {job.status === "failed" && (
                          <div className="text-xs">
                            <p className="text-red-600 font-medium mb-1">Training Failed</p>
                            {job.error && (
                              <p className="text-red-500">{job.error}</p>
                            )}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* GPU Training Confirmation Dialog */}
      {showGpuConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">🚀 GPU Training Confirmation</h3>
            
            <div className="space-y-4 mb-6">
              <p className="text-sm text-gray-600">
                You're about to start GPU-accelerated training. This will:
              </p>
              
              <div className="bg-yellow-50 p-3 rounded border-l-4 border-yellow-400">
                <ul className="text-sm space-y-1">
                  <li>• Use your {gpuInfo?.device?.toUpperCase()} for intensive computation</li>
                  <li>• Take approximately 5-10 minutes to complete</li>
                  <li>• Use significant GPU memory and power</li>
                  <li>• May slow down other GPU-dependent applications</li>
                </ul>
              </div>

              {gpuInfo?.gpus && (
                <div className="bg-blue-50 p-3 rounded">
                  <p className="text-sm font-medium text-blue-800 mb-2">GPU Resources:</p>
                  {gpuInfo.gpus.map((gpu: any, idx: number) => (
                    <div key={idx} className="text-sm text-blue-600 flex justify-between">
                      <span>{gpu.name}</span>
                      <span>{gpu.memory_free}MB free / {gpu.memory_total}MB total</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="bg-green-50 p-3 rounded">
                <p className="text-sm text-green-700">
                  <strong>Benefits:</strong> Much faster training, real model fine-tuning, 
                  better results than CPU simulation
                </p>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button
                onClick={() => {
                  setShowGpuConfirmation(false)
                  startTraining()
                }}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                ✅ Yes, Use GPU
              </Button>
              <Button
                onClick={() => {
                  setShowGpuConfirmation(false)
                  setUseGPU(false)
                  startTraining()
                }}
                variant="outline"
                className="flex-1"
              >
                💻 Use CPU Instead
              </Button>
              <Button
                onClick={() => setShowGpuConfirmation(false)}
                variant="outline"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
