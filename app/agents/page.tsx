"use client"

import { Mail, Phone } from "lucide-react"
import { NavHeader } from "@/components/nav-header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { mockUsers } from "@/lib/mock-data"
import { usePropertyStore } from "@/lib/store"

export default function AgentsPage() {
  const { properties } = usePropertyStore()
  const agents = mockUsers.filter((u) => u.role === "agent" || u.role === "admin")

  const getAgentListings = (agentId: string) => {
    return properties.filter((p) => p.agentId === agentId && p.status === "active").length
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <main className="flex-1">
        <div className="bg-muted/30 border-b">
          <div className="container py-12">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Meet Our Agents</h1>
            <p className="text-muted-foreground">Expert professionals ready to help you find your dream home</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agents.map((agent) => (
              <Card key={agent.id} className="overflow-hidden">
                <CardContent className="pt-6 text-center space-y-4">
                  <Avatar className="h-24 w-24 mx-auto">
                    <AvatarImage src={agent.avatar || "/placeholder.svg"} alt={agent.name} />
                    <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
                  </Avatar>

                  <div>
                    <h3 className="text-xl font-semibold mb-1">{agent.name}</h3>
                    <p className="text-sm text-muted-foreground capitalize">{agent.role}</p>
                    {agent.company && <p className="text-sm text-muted-foreground">{agent.company}</p>}
                  </div>

                  <div className="pt-4 border-t space-y-2">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">{getAgentListings(agent.id)}</span> Active
                      Listings
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Button className="w-full gap-2" asChild>
                      <a href={`mailto:${agent.email}`}>
                        <Mail className="h-4 w-4" />
                        Email
                      </a>
                    </Button>
                    {agent.phone && (
                      <Button variant="outline" className="w-full gap-2 bg-transparent" asChild>
                        <a href={`tel:${agent.phone}`}>
                          <Phone className="h-4 w-4" />
                          {agent.phone}
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
