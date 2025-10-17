"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { UserPlus, Mail, MoreVertical, Shield, Crown, User } from "lucide-react"
import AppSidebar from "./app-sidebar"

export default function Team() {
  const [members] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah@company.com",
      role: "owner",
      status: "active",
      joinedDate: "2024-01-01",
      lastActive: "2 hours ago",
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "michael@company.com",
      role: "admin",
      status: "active",
      joinedDate: "2024-01-05",
      lastActive: "5 minutes ago",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      email: "emily@company.com",
      role: "member",
      status: "active",
      joinedDate: "2024-01-10",
      lastActive: "1 day ago",
    },
    {
      id: 4,
      name: "David Kim",
      email: "david@company.com",
      role: "member",
      status: "active",
      joinedDate: "2024-01-12",
      lastActive: "3 hours ago",
    },
    {
      id: 5,
      name: "Lisa Anderson",
      email: "lisa@company.com",
      role: "member",
      status: "pending",
      joinedDate: "2024-01-15",
      lastActive: "Never",
    },
  ])

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "owner":
        return <Crown className="w-4 h-4 text-foreground" />
      case "admin":
        return <Shield className="w-4 h-4 text-foreground" />
      default:
        return <User className="w-4 h-4 text-muted-foreground" />
    }
  }

  const getRoleBadge = (role: string) => {
    const colors = {
      owner: "bg-foreground text-background",
      admin: "bg-foreground/80 text-background",
      member: "bg-muted text-foreground",
    }
    return colors[role as keyof typeof colors] || colors.member
  }

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Team Management</h1>
              <p className="text-muted-foreground mt-2">Manage team members and permissions</p>
            </div>
            <Button className="bg-foreground text-background hover:bg-foreground/90 gap-2">
              <UserPlus className="w-4 h-4" />
              Invite Member
            </Button>
          </div>

          {/* Team Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{members.length}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {members.filter((m) => m.status === "active").length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Pending Invites</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {members.filter((m) => m.status === "pending").length}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Invite Section */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-foreground">Invite Team Member</CardTitle>
              <CardDescription>Send an invitation to join your team</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input type="email" placeholder="Enter email address" className="pl-10" />
                </div>
                <select className="px-4 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>Member</option>
                  <option>Admin</option>
                </select>
                <Button className="bg-foreground text-background hover:bg-foreground/90">Send Invite</Button>
              </div>
            </CardContent>
          </Card>

          {/* Members List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Team Members</CardTitle>
              <CardDescription>Manage your team members and their roles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12 bg-foreground text-background">
                        <AvatarFallback>
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-foreground">{member.name}</h4>
                          {getRoleIcon(member.role)}
                        </div>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                        <p className="text-xs text-muted-foreground mt-1">Last active: {member.lastActive}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Badge className={getRoleBadge(member.role)}>{member.role}</Badge>
                      {member.status === "pending" && (
                        <Badge variant="outline" className="border-border text-muted-foreground">
                          Pending
                        </Badge>
                      )}
                      <Button variant="ghost" size="icon" className="hover:bg-muted">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Permissions */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-foreground">Role Permissions</CardTitle>
              <CardDescription>Overview of what each role can do</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Crown className="w-5 h-5 text-foreground mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground">Owner</h4>
                    <p className="text-sm text-muted-foreground">
                      Full access to all features, billing, and team management
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-foreground mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground">Admin</h4>
                    <p className="text-sm text-muted-foreground">
                      Can manage team members, models, and settings (except billing)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground">Member</h4>
                    <p className="text-sm text-muted-foreground">Can use AI models and view shared conversations</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
