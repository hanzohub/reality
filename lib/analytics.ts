"use client"

// Analytics tracking utilities
export const analytics = {
  // Track page views
  pageView: (url: string) => {
    if (typeof window !== "undefined") {
      console.log("[Analytics] Page view:", url)
      // In production, this would send to your analytics service
      // Example: gtag('event', 'page_view', { page_path: url })
    }
  },

  // Track property views
  propertyView: (propertyId: string, propertyTitle: string) => {
    if (typeof window !== "undefined") {
      console.log("[Analytics] Property view:", { propertyId, propertyTitle })
      // In production: Send to analytics
    }
  },

  // Track search queries
  search: (query: string, filters: Record<string, any>) => {
    if (typeof window !== "undefined") {
      console.log("[Analytics] Search:", { query, filters })
      // In production: Send to analytics
    }
  },

  // Track contact form submissions
  contactSubmit: (propertyId?: string) => {
    if (typeof window !== "undefined") {
      console.log("[Analytics] Contact submitted:", { propertyId })
      // In production: Send to analytics
    }
  },

  // Track appointment requests
  appointmentRequest: (propertyId: string, type: string) => {
    if (typeof window !== "undefined") {
      console.log("[Analytics] Appointment requested:", { propertyId, type })
      // In production: Send to analytics
    }
  },

  // Track property saves
  propertySaved: (propertyId: string) => {
    if (typeof window !== "undefined") {
      console.log("[Analytics] Property saved:", { propertyId })
      // In production: Send to analytics
    }
  },

  // Track calculator usage
  calculatorUse: (calculatorType: "mortgage" | "rent", values: Record<string, number>) => {
    if (typeof window !== "undefined") {
      console.log("[Analytics] Calculator used:", { calculatorType, values })
      // In production: Send to analytics
    }
  },

  // Track user registration
  userRegistered: (userId: string) => {
    if (typeof window !== "undefined") {
      console.log("[Analytics] User registered:", { userId })
      // In production: Send to analytics
    }
  },

  // Track virtual tour views
  virtualTourView: (propertyId: string) => {
    if (typeof window !== "undefined") {
      console.log("[Analytics] Virtual tour viewed:", { propertyId })
      // In production: Send to analytics
    }
  },
}
