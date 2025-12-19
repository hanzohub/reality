"use client"

import { Calendar, Clock, MapPin, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Appointment } from "@/lib/types"
import { usePropertyStore } from "@/lib/store"
import Link from "next/link"

interface UserAppointmentsListProps {
  appointments: Appointment[]
}

export function UserAppointmentsList({ appointments }: UserAppointmentsListProps) {
  const { properties } = usePropertyStore()

  const getProperty = (propertyId: string) => {
    return properties.find((p) => p.id === propertyId)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "cancelled":
        return <XCircle className="h-4 w-4 text-destructive" />
      default:
        return <AlertCircle className="h-4 w-4 text-accent" />
    }
  }

  return (
    <div className="space-y-4">
      {appointments.map((appointment) => {
        const property = getProperty(appointment.propertyId)
        return (
          <Card key={appointment.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {getStatusIcon(appointment.status)}
                  <Badge
                    variant={
                      appointment.status === "confirmed"
                        ? "default"
                        : appointment.status === "pending"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {appointment.status}
                  </Badge>
                  <Badge variant="outline" className="capitalize">
                    {appointment.type}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{new Date(appointment.createdAt).toLocaleDateString()}</p>
              </div>

              {property && (
                <Link href={`/properties/${property.id}`} className="block mb-3 hover:underline">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-primary">{property.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {property.address.city}, {property.address.state}
                      </p>
                    </div>
                  </div>
                </Link>
              )}

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{new Date(appointment.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{appointment.time}</span>
                </div>
              </div>

              {appointment.notes && (
                <p className="text-sm text-muted-foreground p-2 bg-muted/50 rounded mb-3">{appointment.notes}</p>
              )}

              {appointment.status === "confirmed" && property && (
                <Button asChild className="w-full" size="sm">
                  <Link href={`/properties/${property.id}`}>View Property</Link>
                </Button>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
