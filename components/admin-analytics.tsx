"use client"

import { TrendingUp, Eye, Home, DollarSign } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import type { Property } from "@/lib/types"

interface AdminAnalyticsProps {
  properties: Property[]
}

export function AdminAnalytics({ properties }: AdminAnalyticsProps) {
  // Calculate analytics metrics
  const totalViews = properties.reduce((sum, p) => sum + p.views, 0)
  const activeListings = properties.filter((p) => p.status === "active")
  const avgViewsPerProperty = properties.length > 0 ? Math.round(totalViews / properties.length) : 0

  const totalValue = properties
    .filter((p) => p.type === "sale" && p.status === "active")
    .reduce((sum, p) => sum + p.price, 0)

  const avgPrice =
    activeListings.filter((p) => p.type === "sale").length > 0
      ? Math.round(
          activeListings.filter((p) => p.type === "sale").reduce((sum, p) => sum + p.price, 0) /
            activeListings.filter((p) => p.type === "sale").length,
        )
      : 0

  // Top performing properties
  const topProperties = [...properties].sort((a, b) => b.views - a.views).slice(0, 5)

  // Property type breakdown
  const typeBreakdown = properties.reduce(
    (acc, p) => {
      acc[p.propertyType] = (acc[p.propertyType] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  // Status breakdown
  const statusBreakdown = properties.reduce(
    (acc, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Eye className="h-4 w-4 text-primary" />
              Total Views
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all properties</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-accent" />
              Avg. Views
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{avgViewsPerProperty}</div>
            <p className="text-xs text-muted-foreground mt-1">Per property</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-chart-3" />
              Avg. Price
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${(avgPrice / 1000).toFixed(0)}K</div>
            <p className="text-xs text-muted-foreground mt-1">For sale listings</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Home className="h-4 w-4 text-chart-4" />
              Total Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${(totalValue / 1000000).toFixed(1)}M</div>
            <p className="text-xs text-muted-foreground mt-1">Active listings value</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Properties</CardTitle>
            <CardDescription>By number of views</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProperties.map((property, index) => (
                <div key={property.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-sm line-clamp-1">{property.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {property.address.city}, {property.address.state}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold">
                    <Eye className="h-3 w-3" />
                    {property.views}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Property Breakdown</CardTitle>
            <CardDescription>By type and status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-sm font-medium mb-3">Property Types</h4>
              <div className="space-y-2">
                {Object.entries(typeBreakdown).map(([type, count]) => (
                  <div key={type} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground capitalize">{type}</span>
                    <span className="font-semibold">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium mb-3">Status</h4>
              <div className="space-y-2">
                {Object.entries(statusBreakdown).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground capitalize">{status}</span>
                    <span className="font-semibold">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
