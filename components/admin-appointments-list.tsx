"use client"

import { Calendar, Clock, MapPin, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Appointment } from "@/lib/types"
import { usePropertyStore } from "@/lib/store"
import { useToast } from "@/hooks/use-toast"

interface AdminAppointmentsListProps {
  appointments: Appointment[]
}

export function AdminAppointmentsList({ appointments }: AdminAppointmentsListProps) {
  const { properties, updateAppointment } = usePropertyStore()
  const { toast } = useToast()

  const handleUpdateStatus = (id: string, status: "confirmed" | "cancelled") => {
    updateAppointment(id, { status })
    toast({
      title: status === "confirmed" ? "Appointment confirmed" : "Appointment cancelled",
      description: `The appointment has been ${status}`,
    })
  }

  const getProperty = (propertyId: string) => {
    return properties.find((p) => p.id === propertyId)
  }

  if (appointments.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No appointment requests yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {appointments.map((appointment) => {
        const property = getProperty(appointment.propertyId)
        return (
          <div key={appointment.id} className="p-4 rounded-lg border bg-background">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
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
              <div className="flex items-start gap-2 mb-3">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium">{property.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {property.address.city}, {property.address.state}
                  </p>
                </div>
              </div>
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
              <p className="text-sm text-muted-foreground mb-3 p-2 bg-muted/50 rounded">{appointment.notes}</p>
            )}

            {appointment.status === "pending" && (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => handleUpdateStatus(appointment.id, "confirmed")}
                >
                  <Check className="h-4 w-4" />
                  Confirm
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 gap-2 bg-transparent"
                  onClick={() => handleUpdateStatus(appointment.id, "cancelled")}
                >
                  <X className="h-4 w-4" />
                  Decline
                </Button>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
