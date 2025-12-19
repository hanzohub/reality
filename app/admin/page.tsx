"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Home, MessageSquare, Calendar, Plus, TrendingUp, Eye } from "lucide-react"
import { NavHeader } from "@/components/nav-header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { usePropertyStore } from "@/lib/store"
import { AdminPropertiesList } from "@/components/admin-properties-list"
import { AdminMessagesList } from "@/components/admin-messages-list"
import { AdminAppointmentsList } from "@/components/admin-appointments-list"
import { AdminAnalytics } from "@/components/admin-analytics"
import Link from "next/link"

export default function AdminDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const { properties, getContactMessages, getAgentAppointments } = usePropertyStore()

  useEffect(() => {
    if (!user || (user.role !== "admin" && user.role !== "agent")) {
      router.push("/login")
    }
  }, [user, router])

  if (!user || (user.role !== "admin" && user.role !== "agent")) {
    return null
  }

  const userProperties = user.role === "admin" ? properties : properties.filter((p) => p.agentId === user.id)
  const messages = getContactMessages().filter((m) => !m.agentId || m.agentId === user.id)
  const appointments = getAgentAppointments(user.id)

  const totalViews = userProperties.reduce((sum, p) => sum + p.views, 0)
  const activeListings = userProperties.filter((p) => p.status === "active").length

  const stats = [
    {
      title: "Total Properties",
      value: userProperties.length,
      icon: Home,
      color: "text-primary",
    },
    {
      title: "Active Listings",
      value: activeListings,
      icon: Home,
      color: "text-accent",
    },
    {
      title: "Total Views",
      value: totalViews,
      icon: Eye,
      color: "text-chart-3",
    },
    {
      title: "New Messages",
      value: messages.filter((m) => m.status === "new").length,
      icon: MessageSquare,
      color: "text-chart-4",
    },
    {
      title: "Pending Appointments",
      value: appointments.filter((a) => a.status === "pending").length,
      icon: Calendar,
      color: "text-chart-5",
    },
    {
      title: "Avg. Views/Property",
      value: userProperties.length > 0 ? Math.round(totalViews / userProperties.length) : 0,
      icon: TrendingUp,
      color: "text-primary",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <main className="flex-1 bg-muted/30">
        <div className="container py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">
                {user.role === "admin" ? "Admin Dashboard" : "Agent Dashboard"}
              </h1>
              <p className="text-muted-foreground">Manage your properties and client interactions</p>
            </div>
            <Button asChild size="lg" className="gap-2">
              <Link href="/admin/properties/new">
                <Plus className="h-4 w-4" />
                Add Property
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center">
                    <stat.icon className={`h-6 w-6 mb-2 ${stat.color}`} />
                    <p className="text-2xl font-bold mb-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.title}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="properties" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
              <TabsTrigger value="properties">Properties</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="messages">
                Messages{" "}
                {messages.filter((m) => m.status === "new").length > 0 &&
                  `(${messages.filter((m) => m.status === "new").length})`}
              </TabsTrigger>
              <TabsTrigger value="appointments">
                Appointments{" "}
                {appointments.filter((a) => a.status === "pending").length > 0 &&
                  `(${appointments.filter((a) => a.status === "pending").length})`}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="properties">
              <Card>
                <CardHeader>
                  <CardTitle>Your Properties</CardTitle>
                </CardHeader>
                <CardContent>
                  <AdminPropertiesList properties={userProperties} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics">
              <AdminAnalytics properties={userProperties} />
            </TabsContent>

            <TabsContent value="messages">
              <Card>
                <CardHeader>
                  <CardTitle>Client Messages</CardTitle>
                </CardHeader>
                <CardContent>
                  <AdminMessagesList messages={messages} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="appointments">
              <Card>
                <CardHeader>
                  <CardTitle>Appointment Requests</CardTitle>
                </CardHeader>
                <CardContent>
                  <AdminAppointmentsList appointments={appointments} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
