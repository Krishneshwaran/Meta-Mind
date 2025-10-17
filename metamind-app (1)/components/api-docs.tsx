"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, Check, Key } from "lucide-react"
import AppSidebar from "./app-sidebar"

export default function ApiDocs() {
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedEndpoint(id)
    setTimeout(() => setCopiedEndpoint(null), 2000)
  }

  const endpoints = [
    {
      id: "chat",
      method: "POST",
      path: "/api/v1/chat",
      description: "Send a message to the AI model and receive a response",
      example: `curl -X POST https://api.metamind.ai/v1/chat \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4",
    "messages": [
      {"role": "user", "content": "Hello!"}
    ]
  }'`,
    },
    {
      id: "models",
      method: "GET",
      path: "/api/v1/models",
      description: "List all available AI models",
      example: `curl -X GET https://api.metamind.ai/v1/models \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
    },
    {
      id: "train",
      method: "POST",
      path: "/api/v1/train",
      description: "Start a new model training job",
      example: `curl -X POST https://api.metamind.ai/v1/train \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "base_model": "gpt-4",
    "training_data": "data.json",
    "epochs": 3
  }'`,
    },
  ]

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">API Documentation</h1>
            <p className="text-muted-foreground mt-2">Integrate MetaMind AI into your applications</p>
          </div>

          {/* Authentication */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Key className="w-5 h-5" />
                Authentication
              </CardTitle>
              <CardDescription>All API requests require authentication using an API key</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded-lg border border-border">
                <code className="text-sm text-foreground">Authorization: Bearer YOUR_API_KEY</code>
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Get your API key from the{" "}
                <a href="/settings" className="text-foreground font-medium hover:underline">
                  Settings
                </a>{" "}
                page
              </p>
            </CardContent>
          </Card>

          {/* Endpoints */}
          <div className="space-y-6">
            {endpoints.map((endpoint) => (
              <Card key={endpoint.id}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-1 text-xs font-bold rounded ${
                        endpoint.method === "GET" ? "bg-green-100 text-green-800" : "bg-foreground text-background"
                      }`}
                    >
                      {endpoint.method}
                    </span>
                    <code className="text-sm font-mono text-foreground">{endpoint.path}</code>
                  </div>
                  <CardDescription className="mt-2">{endpoint.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="curl" className="w-full">
                    <TabsList className="bg-muted">
                      <TabsTrigger value="curl">cURL</TabsTrigger>
                      <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                      <TabsTrigger value="python">Python</TabsTrigger>
                    </TabsList>
                    <TabsContent value="curl" className="mt-4">
                      <div className="relative">
                        <pre className="bg-muted p-4 rounded-lg border border-border overflow-x-auto">
                          <code className="text-sm text-foreground">{endpoint.example}</code>
                        </pre>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 bg-background hover:bg-muted"
                          onClick={() => copyToClipboard(endpoint.example, endpoint.id)}
                        >
                          {copiedEndpoint === endpoint.id ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </TabsContent>
                    <TabsContent value="javascript" className="mt-4">
                      <div className="relative">
                        <pre className="bg-muted p-4 rounded-lg border border-border overflow-x-auto">
                          <code className="text-sm text-foreground">
                            {`const response = await fetch('https://api.metamind.ai${endpoint.path}', {
  method: '${endpoint.method}',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});`}
                          </code>
                        </pre>
                      </div>
                    </TabsContent>
                    <TabsContent value="python" className="mt-4">
                      <div className="relative">
                        <pre className="bg-muted p-4 rounded-lg border border-border overflow-x-auto">
                          <code className="text-sm text-foreground">
                            {`import requests

response = requests.${endpoint.method.toLowerCase()}(
    'https://api.metamind.ai${endpoint.path}',
    headers={'Authorization': 'Bearer YOUR_API_KEY'}
)`}
                          </code>
                        </pre>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Rate Limits */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-foreground">Rate Limits</CardTitle>
              <CardDescription>API usage limits and quotas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Requests per minute:</span>
                  <span className="text-foreground font-medium">60</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Requests per day:</span>
                  <span className="text-foreground font-medium">10,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tokens per request:</span>
                  <span className="text-foreground font-medium">4,096</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
