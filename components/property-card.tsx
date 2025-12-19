"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { Bed, Bath, Square, MapPin, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Property } from "@/lib/types"
import { usePropertyStore } from "@/lib/store"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { user } = useAuth()
  const { toast } = useToast()
  const { toggleSaveProperty, getSavedProperties } = usePropertyStore()

  const saved = user ? getSavedProperties(user.id).some((p) => p.id === property.id) : false

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!user) {
      toast({
        title: "Login required",
        description: "Please log in to save properties",
      })
      return
    }
    toggleSaveProperty(user.id, property.id)
    toast({
      title: saved ? "Removed from saved" : "Saved successfully",
      description: saved ? "Property removed from your saved list" : "Property added to your saved list",
    })
  }

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
      <Link href={`/properties/${property.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.images[0] || "/placeholder.svg"}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className="bg-primary text-primary-foreground">
              {property.type === "sale" ? "For Sale" : "For Rent"}
            </Badge>
            {property.status === "pending" && (
              <Badge variant="secondary" className="bg-accent text-accent-foreground">
                Pending
              </Badge>
            )}
          </div>
          <Button size="icon" variant="secondary" className="absolute top-3 right-3 rounded-full" onClick={handleSave}>
            <Heart className={`h-4 w-4 ${saved ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
        </div>

        <CardContent className="p-4 space-y-3">
          <div>
            <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
              {property.title}
            </h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin className="h-3 w-3" />
              <span className="line-clamp-1">
                {property.address.city}, {property.address.state}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{property.bedrooms} bed</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{property.bathrooms} bath</span>
            </div>
            <div className="flex items-center gap-1">
              <Square className="h-4 w-4" />
              <span>{property.sqft.toLocaleString()} sqft</span>
            </div>
          </div>

          <div className="pt-2 border-t">
            <p className="text-2xl font-bold text-primary">
              ${property.price.toLocaleString()}
              {property.type === "rent" && <span className="text-base font-normal text-muted-foreground">/mo</span>}
            </p>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
