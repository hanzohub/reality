"use client"

import { mockProperties } from "@/lib/mock-data"
import { PropertyCard } from "./property-card"

export function FeaturedProperties() {
  const featured = mockProperties.slice(0, 3)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featured.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  )
}
