"use client"

import { MapPin } from "lucide-react"

interface PropertyMapProps {
  coordinates: { lat: number; lng: number }
  address: {
    street: string
    city: string
    state: string
    zip: string
  }
}

export function PropertyMap({ coordinates, address }: PropertyMapProps) {
  return (
    <div className="space-y-4">
      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
        <div className="relative z-10 text-center space-y-2">
          <MapPin className="h-12 w-12 mx-auto text-primary" />
          <div>
            <p className="font-semibold">
              {address.city}, {address.state}
            </p>
            <p className="text-sm text-muted-foreground">
              {coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)}
            </p>
          </div>
          <p className="text-xs text-muted-foreground">Interactive map integration available</p>
        </div>
      </div>
    </div>
  )
}
