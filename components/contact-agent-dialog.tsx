"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/lib/auth-context"
import { usePropertyStore } from "@/lib/store"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import type { Property, User } from "@/lib/types"
import { analytics } from "@/lib/analytics"

interface ContactAgentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  property: Property
  agent: User
}

export function ContactAgentDialog({ open, onOpenChange, property, agent }: ContactAgentDialogProps) {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const { createContactMessage } = usePropertyStore()

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    message: `I'm interested in ${property.title} at ${property.address.street}. Please contact me with more information.`,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast({
        title: "Login required",
        description: "Please log in to contact agents",
      })
      router.push("/login")
      return
    }

    createContactMessage({
      userId: user.id,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      propertyId: property.id,
      agentId: agent.id,
      message: formData.message,
      status: "new",
    })

    analytics.contactSubmit(property.id)

    toast({
      title: "Message sent!",
      description: "The agent will contact you soon.",
    })

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Contact {agent.name}</DialogTitle>
          <DialogDescription>Send a message about this property</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />
          </div>
          <Button type="submit" className="w-full">
            Send Message
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
