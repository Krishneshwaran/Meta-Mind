"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Zap, MessageSquare, Clock, Activity } from "lucide-react"
import AppSidebar from "./app-sidebar"

export default function Dashboard() {
  const [stats] = useState({
    totalConversations: 1247,
    totalTokens: 2847392,
    activeModels: 8,
    avgResponseTime: 1.2,
  })

  const recentActivity = [
    { id: 1, model: "GPT-4", time: "2 min ago", tokens: 1250, status: "completed" },
    { id: 2, model: "Claude-3", time: "5 min ago", tokens: 890, status: "completed" },
    { id: 3, model: "Gemini Pro", time: "12 min ago", tokens: 2100, status: "completed" },
    { id: 4, model: "LLaMA-3", time: "18 min ago", tokens: 1450, status: "completed" },
  ]

  const modelPerformance = [
    { name: "GPT-4", usage: 45, avgTime: 1.1 },
    { name: "Claude-3", usage: 30, avgTime: 0.9 },
    { name: "Gemini Pro", usage: 15, avgTime: 1.3 },
    { name: "LLaMA-3", usage: 10, avgTime: 1.5 },
  ]

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-2">Overview of your MetaMind activity and performance</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Conversations</CardTitle>
                <MessageSquare className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stats.totalConversations.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-foreground font-medium">+12%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Tokens</CardTitle>
                <BarChart3 className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{(stats.totalTokens / 1000000).toFixed(1)}M</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-foreground font-medium">+8%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Models</CardTitle>
                <Zap className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stats.activeModels}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-foreground font-medium">2 new</span> this month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg Response Time</CardTitle>
                <Clock className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stats.avgResponseTime}s</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-foreground font-medium">-5%</span> from last month
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Recent Activity</CardTitle>
                <CardDescription>Your latest AI interactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center justify-between p-3 border border-border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Activity className="w-5 h-5 text-foreground" />
                        <div>
                          <p className="text-sm font-medium text-foreground">{activity.model}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{activity.tokens.toLocaleString()} tokens</p>
                        <p className="text-xs text-muted-foreground capitalize">{activity.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Model Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Model Performance</CardTitle>
                <CardDescription>Usage distribution and response times</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {modelPerformance.map((model) => (
                    <div key={model.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">{model.name}</span>
                        <span className="text-sm text-muted-foreground">{model.usage}% usage</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-foreground rounded-full transition-all"
                            style={{ width: `${model.usage}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground w-12">{model.avgTime}s</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
