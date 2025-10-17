"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Download, Check, Zap } from "lucide-react"
import AppSidebar from "./app-sidebar"

export default function Billing() {
  const [currentPlan] = useState("pro")

  const plans = [
    {
      id: "free",
      name: "Free",
      price: 0,
      period: "month",
      features: ["10,000 tokens/month", "Basic models", "Community support", "API access"],
      current: false,
    },
    {
      id: "pro",
      name: "Pro",
      price: 29,
      period: "month",
      features: [
        "500,000 tokens/month",
        "All models including GPT-4",
        "Priority support",
        "Advanced API features",
        "Team collaboration",
      ],
      current: true,
      popular: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: 199,
      period: "month",
      features: [
        "Unlimited tokens",
        "Custom models",
        "Dedicated support",
        "SLA guarantee",
        "Advanced security",
        "Custom integrations",
      ],
      current: false,
    },
  ]

  const usageData = {
    tokensUsed: 342567,
    tokensLimit: 500000,
    apiCalls: 8234,
    currentCost: 29.0,
  }

  const invoices = [
    { id: 1, date: "2024-01-01", amount: 29.0, status: "paid" },
    { id: 2, date: "2023-12-01", amount: 29.0, status: "paid" },
    { id: 3, date: "2023-11-01", amount: 29.0, status: "paid" },
    { id: 4, date: "2023-10-01", amount: 29.0, status: "paid" },
  ]

  const usagePercentage = (usageData.tokensUsed / usageData.tokensLimit) * 100

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Billing & Usage</h1>
            <p className="text-muted-foreground mt-2">Manage your subscription and track usage</p>
          </div>

          {/* Current Usage */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Tokens Used</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{usageData.tokensUsed.toLocaleString()}</div>
                <div className="mt-2">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-foreground transition-all" style={{ width: `${usagePercentage}%` }} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {usagePercentage.toFixed(1)}% of {usageData.tokensLimit.toLocaleString()} limit
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">API Calls</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{usageData.apiCalls.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">This billing period</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Current Bill</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">${usageData.currentCost.toFixed(2)}</div>
                <p className="text-xs text-muted-foreground mt-1">Next billing: Feb 1, 2024</p>
              </CardContent>
            </Card>
          </div>

          {/* Plans */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Subscription Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <Card
                  key={plan.id}
                  className={`relative ${plan.current ? "border-2 border-foreground" : ""} ${plan.popular ? "shadow-lg" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-foreground text-background">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-foreground">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Check className="w-4 h-4 text-foreground mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {plan.current ? (
                      <Button variant="outline" className="w-full bg-transparent" disabled>
                        Current Plan
                      </Button>
                    ) : (
                      <Button className="w-full bg-foreground text-background hover:bg-foreground/90">
                        {plan.id === "enterprise" ? "Contact Sales" : "Upgrade"}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-foreground">Payment Method</CardTitle>
              <CardDescription>Manage your payment information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-foreground rounded-lg flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-background" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">•••• •••• •••• 4242</p>
                    <p className="text-sm text-muted-foreground">Expires 12/2025</p>
                  </div>
                </div>
                <Button variant="outline">Update</Button>
              </div>
            </CardContent>
          </Card>

          {/* Invoice History */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Invoice History</CardTitle>
              <CardDescription>Download your past invoices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {invoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <Zap className="w-5 h-5 text-foreground" />
                      <div>
                        <p className="font-medium text-foreground">${invoice.amount.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">{invoice.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Paid</Badge>
                      <Button variant="ghost" size="icon" className="hover:bg-muted">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
