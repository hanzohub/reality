"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { usePropertyStore } from "@/lib/store"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import type { Property } from "@/lib/types"

interface PropertyFormProps {
  property?: Property
  isEdit?: boolean
}

export function PropertyForm({ property, isEdit = false }: PropertyFormProps) {
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const { addProperty, updateProperty } = usePropertyStore()

  const [formData, setFormData] = useState({
    title: property?.title || "",
    description: property?.description || "",
    price: property?.price.toString() || "",
    type: property?.type || "sale",
    propertyType: property?.propertyType || "house",
    bedrooms: property?.bedrooms.toString() || "",
    bathrooms: property?.bathrooms.toString() || "",
    sqft: property?.sqft.toString() || "",
    street: property?.address.street || "",
    city: property?.address.city || "",
    state: property?.address.state || "",
    zip: property?.address.zip || "",
    lat: property?.coordinates.lat.toString() || "",
    lng: property?.coordinates.lng.toString() || "",
    yearBuilt: property?.yearBuilt.toString() || "",
    lotSize: property?.lotSize?.toString() || "",
    parking: property?.parking?.toString() || "",
    status: property?.status || "active",
    videoUrl: property?.videoUrl || "",
    virtualTourUrl: property?.virtualTourUrl || "",
  })

  const [features, setFeatures] = useState<string[]>(property?.features || [])
  const [newFeature, setNewFeature] = useState("")
  const [imageUrls, setImageUrls] = useState<string[]>(property?.images || [])
  const [newImageUrl, setNewImageUrl] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) return

    const propertyData: Omit<Property, "id" | "createdAt" | "updatedAt" | "views"> = {
      title: formData.title,
      description: formData.description,
      price: Number.parseFloat(formData.price),
      type: formData.type as "sale" | "rent",
      propertyType: formData.propertyType as Property["propertyType"],
      bedrooms: Number.parseInt(formData.bedrooms),
      bathrooms: Number.parseFloat(formData.bathrooms),
      sqft: Number.parseInt(formData.sqft),
      address: {
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        country: "USA",
      },
      coordinates: {
        lat: Number.parseFloat(formData.lat) || 34.0522,
        lng: Number.parseFloat(formData.lng) || -118.2437,
      },
      images: imageUrls.length > 0 ? imageUrls : ["/placeholder.svg?height=600&width=800"],
      videoUrl: formData.videoUrl || undefined,
      virtualTourUrl: formData.virtualTourUrl || undefined,
      features,
      yearBuilt: Number.parseInt(formData.yearBuilt),
      lotSize: formData.lotSize ? Number.parseInt(formData.lotSize) : undefined,
      parking: formData.parking ? Number.parseInt(formData.parking) : undefined,
      agentId: user.id,
      status: formData.status as Property["status"],
    }

    if (isEdit && property) {
      updateProperty(property.id, propertyData)
      toast({
        title: "Property updated",
        description: "The property has been successfully updated",
      })
    } else {
      const newProperty: Property = {
        ...propertyData,
        id: Date.now().toString(),
        views: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      addProperty(newProperty)
      toast({
        title: "Property added",
        description: "The property has been successfully listed",
      })
    }

    router.push("/admin")
  }

  const addFeature = () => {
    if (newFeature.trim()) {
      setFeatures([...features, newFeature.trim()])
      setNewFeature("")
    }
  }

  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index))
  }

  const addImage = () => {
    if (newImageUrl.trim()) {
      setImageUrls([...imageUrls, newImageUrl.trim()])
      setNewImageUrl("")
    }
  }

  const removeImage = (index: number) => {
    setImageUrls(imageUrls.filter((_, i) => i !== index))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Property Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Luxurious Modern Villa with Ocean View"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detailed property description..."
              rows={5}
              required
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Listing Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sale">For Sale</SelectItem>
                  <SelectItem value="rent">For Rent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="propertyType">Property Type</Label>
              <Select
                value={formData.propertyType}
                onValueChange={(value) => setFormData({ ...formData, propertyType: value })}
              >
                <SelectTrigger id="propertyType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="condo">Condo</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                  <SelectItem value="land">Land</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                  <SelectItem value="rented">Rented</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="2850000"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bedrooms">Bedrooms</Label>
              <Input
                id="bedrooms"
                type="number"
                value={formData.bedrooms}
                onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                placeholder="5"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bathrooms">Bathrooms</Label>
              <Input
                id="bathrooms"
                type="number"
                step="0.5"
                value={formData.bathrooms}
                onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                placeholder="4.5"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sqft">Square Feet</Label>
              <Input
                id="sqft"
                type="number"
                value={formData.sqft}
                onChange={(e) => setFormData({ ...formData, sqft: e.target.value })}
                placeholder="4500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="yearBuilt">Year Built</Label>
              <Input
                id="yearBuilt"
                type="number"
                value={formData.yearBuilt}
                onChange={(e) => setFormData({ ...formData, yearBuilt: e.target.value })}
                placeholder="2021"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lotSize">Lot Size (sqft)</Label>
              <Input
                id="lotSize"
                type="number"
                value={formData.lotSize}
                onChange={(e) => setFormData({ ...formData, lotSize: e.target.value })}
                placeholder="12000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="parking">Parking Spaces</Label>
              <Input
                id="parking"
                type="number"
                value={formData.parking}
                onChange={(e) => setFormData({ ...formData, parking: e.target.value })}
                placeholder="3"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Location</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="street">Street Address</Label>
            <Input
              id="street"
              value={formData.street}
              onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              placeholder="123 Oceanview Drive"
              required
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Malibu"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                placeholder="CA"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="zip">ZIP Code</Label>
              <Input
                id="zip"
                value={formData.zip}
                onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                placeholder="90265"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="lat">Latitude (optional)</Label>
              <Input
                id="lat"
                type="number"
                step="any"
                value={formData.lat}
                onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                placeholder="34.0259"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lng">Longitude (optional)</Label>
              <Input
                id="lng"
                type="number"
                step="any"
                value={formData.lng}
                onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                placeholder="-118.7798"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Features</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={newFeature}
              onChange={(e) => setNewFeature(e.target.value)}
              placeholder="Add a feature (e.g., Pool, Smart Home)"
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
            />
            <Button type="button" onClick={addFeature}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {features.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-1 bg-secondary px-3 py-1 rounded-full">
                  <span className="text-sm">{feature}</span>
                  <button type="button" onClick={() => removeFeature(index)} className="hover:text-destructive">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Images & Media</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="Image URL"
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addImage())}
            />
            <Button type="button" onClick={addImage}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {imageUrls.length > 0 && (
            <div className="space-y-2">
              {imageUrls.map((url, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-secondary rounded">
                  <span className="text-sm flex-1 truncate">{url}</span>
                  <button type="button" onClick={() => removeImage(index)} className="hover:text-destructive">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="videoUrl">Video URL (optional)</Label>
            <Input
              id="videoUrl"
              value={formData.videoUrl}
              onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
              placeholder="https://example.com/video.mp4"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="virtualTourUrl">Virtual Tour URL (optional)</Label>
            <Input
              id="virtualTourUrl"
              value={formData.virtualTourUrl}
              onChange={(e) => setFormData({ ...formData, virtualTourUrl: e.target.value })}
              placeholder="https://example.com/virtual-tour"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          {isEdit ? "Update Property" : "Add Property"}
        </Button>
      </div>
    </form>
  )
}
