"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/lib/auth-context"
import { usePropertyStore } from "@/lib/store"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import type { Property, User } from "@/lib/types"
import { analytics } from "@/lib/analytics"

interface ScheduleAppointmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  property: Property
  agent: User
}

export function ScheduleAppointmentDialog({ open, onOpenChange, property, agent }: ScheduleAppointmentDialogProps) {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const { createAppointment } = usePropertyStore()

  const [formData, setFormData] = useState({
    type: "viewing" as "viewing" | "inspection" | "consultation",
    date: "",
    time: "",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast({
        title: "Login required",
        description: "Please log in to schedule appointments",
      })
      router.push("/login")
      return
    }

    createAppointment({
      userId: user.id,
      propertyId: property.id,
      agentId: agent.id,
      type: formData.type,
      date: new Date(formData.date),
      time: formData.time,
      status: "pending",
      notes: formData.notes,
    })

    analytics.appointmentRequest(property.id, formData.type)

    toast({
      title: "Appointment requested!",
      description: "The agent will confirm your appointment soon.",
    })

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Schedule Appointment</DialogTitle>
          <DialogDescription>Request a viewing or inspection with {agent.name}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="type">Appointment Type</Label>
            <Select
              value={formData.type}
              onValueChange={(value: "viewing" | "inspection" | "consultation") =>
                setFormData({ ...formData, type: value })
              }
            >
              <SelectTrigger id="type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="viewing">Property Viewing</SelectItem>
                <SelectItem value="inspection">Home Inspection</SelectItem>
                <SelectItem value="consultation">Consultation</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Preferred Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split("T")[0]}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="time">Preferred Time</Label>
            <Input
              id="time"
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any specific requests or questions..."
            />
          </div>
          <Button type="submit" className="w-full">
            Request Appointment
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
