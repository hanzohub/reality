"use client"

import { useState } from "react"
import { Mail, MailOpen, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { ContactMessage } from "@/lib/types"
import { usePropertyStore } from "@/lib/store"

interface AdminMessagesListProps {
  messages: ContactMessage[]
}

export function AdminMessagesList({ messages }: AdminMessagesListProps) {
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)
  const { updateContactMessage, properties } = usePropertyStore()

  const handleOpenMessage = (message: ContactMessage) => {
    setSelectedMessage(message)
    if (message.status === "new") {
      updateContactMessage(message.id, { status: "read" })
    }
  }

  const getProperty = (propertyId?: string) => {
    return propertyId ? properties.find((p) => p.id === propertyId) : null
  }

  if (messages.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No messages yet.</p>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-4">
        {messages.map((message) => {
          const property = getProperty(message.propertyId)
          return (
            <div
              key={message.id}
              className={`p-4 rounded-lg border ${message.status === "new" ? "bg-accent/5 border-accent" : "bg-background"} cursor-pointer hover:shadow-md transition-shadow`}
              onClick={() => handleOpenMessage(message)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {message.status === "new" ? (
                    <Mail className="h-4 w-4 text-accent" />
                  ) : (
                    <MailOpen className="h-4 w-4 text-muted-foreground" />
                  )}
                  <h4 className="font-semibold">{message.name}</h4>
                  {message.status === "new" && <Badge variant="default">New</Badge>}
                </div>
                <p className="text-sm text-muted-foreground">{new Date(message.createdAt).toLocaleDateString()}</p>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{message.message}</p>
              {property && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  <span>Re: {property.title}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {selectedMessage && (
        <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Message from {selectedMessage.name}</DialogTitle>
              <DialogDescription>{new Date(selectedMessage.createdAt).toLocaleString()}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-1">Email</p>
                <a href={`mailto:${selectedMessage.email}`} className="text-sm text-primary hover:underline">
                  {selectedMessage.email}
                </a>
              </div>
              {selectedMessage.phone && (
                <div>
                  <p className="text-sm font-medium mb-1">Phone</p>
                  <a
                    href={`tel:${selectedMessage.phone}`}
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    <Phone className="h-3 w-3" />
                    {selectedMessage.phone}
                  </a>
                </div>
              )}
              {selectedMessage.propertyId && (
                <div>
                  <p className="text-sm font-medium mb-1">Property</p>
                  <p className="text-sm text-muted-foreground">{getProperty(selectedMessage.propertyId)?.title}</p>
                </div>
              )}
              <div>
                <p className="text-sm font-medium mb-1">Message</p>
                <p className="text-sm text-muted-foreground">{selectedMessage.message}</p>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" asChild>
                  <a href={`mailto:${selectedMessage.email}`}>Reply via Email</a>
                </Button>
                {selectedMessage.phone && (
                  <Button variant="outline" asChild>
                    <a href={`tel:${selectedMessage.phone}`}>Call</a>
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
