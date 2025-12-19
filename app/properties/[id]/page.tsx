"use client"

import { use, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  ArrowLeft,
  Bed,
  Bath,
  Square,
  MapPin,
  Calendar,
  Eye,
  Heart,
  Share2,
  Phone,
  Mail,
  ExternalLink,
  Play,
} from "lucide-react"
import { NavHeader } from "@/components/nav-header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ContactAgentDialog } from "@/components/contact-agent-dialog"
import { ScheduleAppointmentDialog } from "@/components/schedule-appointment-dialog"
import { PropertyMap } from "@/components/property-map"
import { usePropertyStore } from "@/lib/store"
import { useAuth } from "@/lib/auth-context"
import { mockUsers } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"
import { analytics } from "@/lib/analytics"

interface PropertyDetailPageProps {
  params: Promise<{ id: string }>
}

export default function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const resolvedParams = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const { properties, incrementViews, addViewHistory, toggleSaveProperty, getSavedProperties } = usePropertyStore()

  const property = properties.find((p) => p.id === resolvedParams.id)
  const agent = property ? mockUsers.find((u) => u.id === property.agentId) : null
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [contactOpen, setContactOpen] = useState(false)
  const [appointmentOpen, setAppointmentOpen] = useState(false)

  const saved = user && property ? getSavedProperties(user.id).some((p) => p.id === property.id) : false

  useEffect(() => {
    if (property && user) {
      incrementViews(property.id)
      addViewHistory(user.id, property.id)
      analytics.propertyView(property.id, property.title)
    }
  }, [property, user, incrementViews, addViewHistory])

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col">
        <NavHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Property not found</h1>
            <Button onClick={() => router.push("/properties")}>Browse Properties</Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleSave = () => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please log in to save properties",
      })
      router.push("/login")
      return
    }
    toggleSaveProperty(user.id, property.id)
    if (!saved) {
      analytics.propertySaved(property.id)
    }
    toast({
      title: saved ? "Removed from saved" : "Saved successfully",
      description: saved ? "Property removed from your saved list" : "Property added to your saved list",
    })
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.title,
          text: property.description,
          url: window.location.href,
        })
      } catch (error) {
        // User cancelled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast({
        title: "Link copied",
        description: "Property link copied to clipboard",
      })
    }
  }

  const handleVirtualTourClick = () => {
    if (property.virtualTourUrl) {
      analytics.virtualTourView(property.id)
      window.open(property.virtualTourUrl, "_blank")
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <main className="flex-1">
        <div className="container py-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          {/* Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="md:col-span-3 relative aspect-[16/10] rounded-lg overflow-hidden">
              <Image
                src={property.images[currentImageIndex] || "/placeholder.svg"}
                alt={property.title}
                fill
                className="object-cover"
              />
              {property.videoUrl && currentImageIndex === 0 && (
                <button
                  onClick={() => window.open(property.videoUrl, "_blank")}
                  className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors group"
                >
                  <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-8 w-8 text-primary-foreground ml-1" />
                  </div>
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 md:grid-cols-1 gap-2">
              {property.images.slice(0, 4).map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative aspect-square rounded-md overflow-hidden ${
                    currentImageIndex === index ? "ring-2 ring-primary" : ""
                  }`}
                >
                  <Image src={image || "/placeholder.svg"} alt={`View ${index + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">{property.title}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {property.address.street}, {property.address.city}, {property.address.state}{" "}
                        {property.address.zip}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="outline" onClick={handleSave}>
                      <Heart className={`h-4 w-4 ${saved ? "fill-red-500 text-red-500" : ""}`} />
                    </Button>
                    <Button size="icon" variant="outline" onClick={handleShare}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <Badge className="bg-primary text-primary-foreground">
                    {property.type === "sale" ? "For Sale" : "For Rent"}
                  </Badge>
                  <Badge variant="outline">{property.propertyType}</Badge>
                  {property.status === "pending" && <Badge variant="secondary">Pending</Badge>}
                </div>

                <div className="text-4xl font-bold text-primary mb-6">
                  ${property.price.toLocaleString()}
                  {property.type === "rent" && <span className="text-2xl font-normal text-muted-foreground">/mo</span>}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <Bed className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-2xl font-bold">{property.bedrooms}</p>
                      <p className="text-sm text-muted-foreground">Bedrooms</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <Bath className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-2xl font-bold">{property.bathrooms}</p>
                      <p className="text-sm text-muted-foreground">Bathrooms</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <Square className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-2xl font-bold">{property.sqft.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">Sqft</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <Eye className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-2xl font-bold">{property.views}</p>
                      <p className="text-sm text-muted-foreground">Views</p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Tabs defaultValue="description" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="description">Description</TabsTrigger>
                  <TabsTrigger value="features">Features</TabsTrigger>
                  <TabsTrigger value="details">Details</TabsTrigger>
                </TabsList>
                <TabsContent value="description" className="space-y-4 pt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>About this property</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{property.description}</p>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="features" className="space-y-4 pt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Property Features</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {property.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="details" className="space-y-4 pt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Property Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Year Built</p>
                          <p className="font-semibold">{property.yearBuilt}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Lot Size</p>
                          <p className="font-semibold">{property.lotSize?.toLocaleString()} sqft</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Parking</p>
                          <p className="font-semibold">{property.parking} spaces</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Status</p>
                          <p className="font-semibold capitalize">{property.status}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              {/* Map */}
              <Card>
                <CardHeader>
                  <CardTitle>Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <PropertyMap coordinates={property.coordinates} address={property.address} />
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {agent && (
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Agent</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={agent.avatar || "/placeholder.svg"} alt={agent.name} />
                        <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{agent.name}</p>
                        <p className="text-sm text-muted-foreground">{agent.company}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Button className="w-full gap-2" onClick={() => setContactOpen(true)}>
                        <Mail className="h-4 w-4" />
                        Send Message
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full gap-2 bg-transparent"
                        onClick={() => setAppointmentOpen(true)}
                      >
                        <Calendar className="h-4 w-4" />
                        Schedule Viewing
                      </Button>
                      <Button variant="outline" className="w-full gap-2 bg-transparent" asChild>
                        <a href={`tel:${agent.phone}`}>
                          <Phone className="h-4 w-4" />
                          {agent.phone}
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {property.virtualTourUrl && (
                <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ExternalLink className="h-5 w-5 text-primary" />
                      Virtual Tour
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Experience this property from anywhere with our immersive 3D virtual tour
                    </p>
                    <Button className="w-full gap-2" onClick={handleVirtualTourClick}>
                      <Play className="h-4 w-4" />
                      Start Virtual Tour
                    </Button>
                  </CardContent>
                </Card>
              )}

              {property.videoUrl && (
                <Card>
                  <CardHeader>
                    <CardTitle>Video Tour</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="secondary"
                      className="w-full gap-2"
                      onClick={() => window.open(property.videoUrl, "_blank")}
                    >
                      <Play className="h-4 w-4" />
                      Watch Video
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {agent && (
        <>
          <ContactAgentDialog open={contactOpen} onOpenChange={setContactOpen} property={property} agent={agent} />
          <ScheduleAppointmentDialog
            open={appointmentOpen}
            onOpenChange={setAppointmentOpen}
            property={property}
            agent={agent}
          />
        </>
      )}
    </div>
  )
}
