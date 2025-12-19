"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Heart, Eye, Calendar } from "lucide-react"
import { NavHeader } from "@/components/nav-header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { usePropertyStore } from "@/lib/store"
import { PropertyCard } from "@/components/property-card"
import { UserAppointmentsList } from "@/components/user-appointments-list"
import { UserProfileCard } from "@/components/user-profile-card"

export default function UserDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const { getSavedProperties, getViewHistory, getUserAppointments } = usePropertyStore()

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  if (!user) {
    return null
  }

  const savedProperties = getSavedProperties(user.id)
  const viewHistory = getViewHistory(user.id)
  const appointments = getUserAppointments(user.id)

  const stats = [
    {
      title: "Saved Properties",
      value: savedProperties.length,
      icon: Heart,
      color: "text-red-500",
    },
    {
      title: "Recently Viewed",
      value: viewHistory.length,
      icon: Eye,
      color: "text-primary",
    },
    {
      title: "Appointments",
      value: appointments.length,
      icon: Calendar,
      color: "text-accent",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <main className="flex-1 bg-muted/30">
        <div className="container py-8">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">My Dashboard</h1>
            <p className="text-muted-foreground">Manage your saved properties and appointments</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Tabs defaultValue="saved" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="saved">Saved</TabsTrigger>
                  <TabsTrigger value="history">History</TabsTrigger>
                  <TabsTrigger value="appointments">Appointments</TabsTrigger>
                </TabsList>

                <TabsContent value="saved" className="space-y-6">
                  {savedProperties.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {savedProperties.map((property) => (
                        <PropertyCard key={property.id} property={property} />
                      ))}
                    </div>
                  ) : (
                    <Card>
                      <CardContent className="py-12 text-center text-muted-foreground">
                        <Heart className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No saved properties yet</p>
                        <p className="text-sm mt-2">Browse properties and save your favorites</p>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="history" className="space-y-6">
                  {viewHistory.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {viewHistory.map((property) => (
                        <PropertyCard key={property.id} property={property} />
                      ))}
                    </div>
                  ) : (
                    <Card>
                      <CardContent className="py-12 text-center text-muted-foreground">
                        <Eye className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No viewing history yet</p>
                        <p className="text-sm mt-2">Properties you view will appear here</p>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="appointments" className="space-y-6">
                  {appointments.length > 0 ? (
                    <UserAppointmentsList appointments={appointments} />
                  ) : (
                    <Card>
                      <CardContent className="py-12 text-center text-muted-foreground">
                        <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No appointments scheduled</p>
                        <p className="text-sm mt-2">Schedule viewings and inspections from property pages</p>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
              </Tabs>
            </div>

            <div>
              <UserProfileCard user={user} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
