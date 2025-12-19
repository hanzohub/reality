"use client"

import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { mockTestimonials } from "@/lib/mock-data"

export function TestimonialsSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {mockTestimonials.slice(0, 3).map((testimonial) => (
        <Card key={testimonial.id}>
          <CardContent className="pt-6 space-y-4">
            <div className="flex gap-1">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
            <div className="flex items-center gap-3 pt-2">
              <Avatar>
                <AvatarImage src={testimonial.userAvatar || "/placeholder.svg"} alt={testimonial.userName} />
                <AvatarFallback>{testimonial.userName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{testimonial.userName}</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(testimonial.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
