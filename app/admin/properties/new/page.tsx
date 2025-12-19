"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { NavHeader } from "@/components/nav-header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { PropertyForm } from "@/components/property-form"
import { useAuth } from "@/lib/auth-context"

export default function NewPropertyPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user || (user.role !== "admin" && user.role !== "agent")) {
      router.push("/login")
    }
  }, [user, router])

  if (!user || (user.role !== "admin" && user.role !== "agent")) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <main className="flex-1 bg-muted/30">
        <div className="container py-8 max-w-4xl">
          <Button variant="ghost" onClick={() => router.back()} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>

          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Add New Property</h1>
            <p className="text-muted-foreground">Fill in the details to list a new property</p>
          </div>

          <PropertyForm />
        </div>
      </main>

      <Footer />
    </div>
  )
}
