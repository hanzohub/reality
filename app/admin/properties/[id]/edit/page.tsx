"use client"

import { use, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { NavHeader } from "@/components/nav-header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { PropertyForm } from "@/components/property-form"
import { useAuth } from "@/lib/auth-context"
import { usePropertyStore } from "@/lib/store"

interface EditPropertyPageProps {
  params: Promise<{ id: string }>
}

export default function EditPropertyPage({ params }: EditPropertyPageProps) {
  const resolvedParams = use(params)
  const { user } = useAuth()
  const router = useRouter()
  const { properties } = usePropertyStore()

  const property = properties.find((p) => p.id === resolvedParams.id)

  useEffect(() => {
    if (!user || (user.role !== "admin" && user.role !== "agent")) {
      router.push("/login")
    }
  }, [user, router])

  if (!user || (user.role !== "admin" && user.role !== "agent")) {
    return null
  }

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col">
        <NavHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Property not found</h1>
            <Button onClick={() => router.push("/admin")}>Back to Dashboard</Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <main className="flex-1 bg-muted/30">
        <div className="container py-8 max-w-4xl">
          <Button variant="ghost" onClick={() => router.back()} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Edit Property</h1>
            <p className="text-muted-foreground">Update property details</p>
          </div>

          <PropertyForm property={property} isEdit />
        </div>
      </main>

      <Footer />
    </div>
  )
}
