"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { SlidersHorizontal } from "lucide-react"
import { NavHeader } from "@/components/nav-header"
import { Footer } from "@/components/footer"
import { PropertyCard } from "@/components/property-card"
import { PropertyFilters } from "@/components/property-filters"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { mockProperties } from "@/lib/mock-data"

export default function PropertiesPage() {
  const searchParams = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)

  const [filters, setFilters] = useState({
    type: searchParams.get("type") || "all",
    propertyType: searchParams.get("propertyType") || "all",
    minPrice: "",
    maxPrice: "",
    bedrooms: "all",
    bathrooms: "all",
    location: searchParams.get("location") || "",
  })

  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      if (filters.type !== "all" && property.type !== filters.type) return false
      if (filters.propertyType !== "all" && property.propertyType !== filters.propertyType) return false

      if (filters.minPrice) {
        const minPrice = Number.parseFloat(filters.minPrice)
        if (property.price < minPrice) return false
      }

      if (filters.maxPrice) {
        const maxPrice = Number.parseFloat(filters.maxPrice)
        if (property.price > maxPrice) return false
      }

      if (filters.bedrooms !== "all") {
        const minBeds = Number.parseInt(filters.bedrooms)
        if (property.bedrooms < minBeds) return false
      }

      if (filters.bathrooms !== "all") {
        const minBaths = Number.parseInt(filters.bathrooms)
        if (property.bathrooms < minBaths) return false
      }

      if (filters.location) {
        const searchLower = filters.location.toLowerCase()
        const matchesCity = property.address.city.toLowerCase().includes(searchLower)
        const matchesState = property.address.state.toLowerCase().includes(searchLower)
        const matchesZip = property.address.zip.includes(searchLower)
        if (!matchesCity && !matchesState && !matchesZip) return false
      }

      return true
    })
  }, [filters])

  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <main className="flex-1">
        <div className="border-b bg-muted/30">
          <div className="container py-8">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Browse Properties</h1>
            <p className="text-muted-foreground">
              {filteredProperties.length} {filteredProperties.length === 1 ? "property" : "properties"} available
            </p>
          </div>
        </div>

        <div className="container py-8">
          <div className="flex gap-8">
            {/* Desktop Filters */}
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <div className="sticky top-20">
                <PropertyFilters filters={filters} setFilters={setFilters} />
              </div>
            </aside>

            {/* Mobile Filter Button */}
            <div className="lg:hidden fixed bottom-6 right-6 z-40">
              <Sheet open={showFilters} onOpenChange={setShowFilters}>
                <SheetTrigger asChild>
                  <Button size="lg" className="rounded-full shadow-lg gap-2">
                    <SlidersHorizontal className="h-5 w-5" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full sm:max-w-md overflow-y-auto">
                  <div className="mt-6">
                    <PropertyFilters filters={filters} setFilters={setFilters} />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Property Grid */}
            <div className="flex-1">
              {filteredProperties.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-lg text-muted-foreground mb-4">No properties found matching your criteria</p>
                  <Button
                    onClick={() =>
                      setFilters({
                        type: "all",
                        propertyType: "all",
                        minPrice: "",
                        maxPrice: "",
                        bedrooms: "all",
                        bathrooms: "all",
                        location: "",
                      })
                    }
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
