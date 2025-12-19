export type UserRole = "user" | "admin" | "agent"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  phone?: string
  company?: string
  createdAt: Date
}

export interface Property {
  id: string
  title: string
  description: string
  price: number
  type: "sale" | "rent"
  propertyType: "house" | "apartment" | "condo" | "townhouse" | "land"
  bedrooms: number
  bathrooms: number
  sqft: number
  address: {
    street: string
    city: string
    state: string
    zip: string
    country: string
  }
  coordinates: {
    lat: number
    lng: number
  }
  images: string[]
  videoUrl?: string
  virtualTourUrl?: string
  features: string[]
  yearBuilt: number
  lotSize?: number
  parking?: number
  agentId: string
  status: "active" | "pending" | "sold" | "rented"
  views: number
  createdAt: Date
  updatedAt: Date
}

export interface Appointment {
  id: string
  userId: string
  propertyId: string
  agentId: string
  type: "viewing" | "inspection" | "consultation"
  date: Date
  time: string
  status: "pending" | "confirmed" | "cancelled" | "completed"
  notes?: string
  createdAt: Date
}

export interface Testimonial {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  comment: string
  propertyId?: string
  agentId?: string
  createdAt: Date
}

export interface ContactMessage {
  id: string
  userId?: string
  name: string
  email: string
  phone?: string
  propertyId?: string
  agentId?: string
  message: string
  status: "new" | "read" | "replied"
  createdAt: Date
}

export interface ViewHistory {
  id: string
  userId: string
  propertyId: string
  viewedAt: Date
}

export interface SavedProperty {
  id: string
  userId: string
  propertyId: string
  savedAt: Date
}
