"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Brain,
  MessageSquare,
  Zap,
  MessageCircle,
  Settings,
  LayoutDashboard,
  History,
  Cpu,
  BookOpen,
  Library,
  Users,
  CreditCard,
  HelpCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./theme-toggle"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Chat", href: "/chat", icon: MessageSquare },
  { name: "History", href: "/history", icon: History },
  { name: "Model Zoo", href: "/model-zoo", icon: Zap },
  { name: "Training", href: "/training", icon: Cpu },
  { name: "API Docs", href: "/api-docs", icon: BookOpen },
  { name: "Prompts", href: "/prompts", icon: Library },
  { name: "Team", href: "/team", icon: Users },
  { name: "Billing", href: "/billing", icon: CreditCard },
  { name: "Knowledge", href: "/knowledge", icon: HelpCircle },
  { name: "Feedback", href: "/feedback", icon: MessageCircle },
  { name: "Settings", href: "/settings", icon: Settings },
]

export default function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col">
      <div className="p-6 border-b border-border flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Brain className="w-8 h-8 text-foreground" />
          <span className="text-xl font-bold text-foreground">MetaMind</span>
        </Link>
        <ThemeToggle />
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="px-4 py-3 bg-muted rounded-lg">
          <p className="text-xs font-medium text-foreground">MetaMind v2.0</p>
          <p className="text-xs text-muted-foreground mt-1">Self-Evolving AI</p>
        </div>
      </div>
    </aside>
  )
}
