"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function SearchBar() {
  const router = useRouter()
  const [location, setLocation] = useState("")
  const [type, setType] = useState("all")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (location) params.set("location", location)
    if (type !== "all") params.set("type", type)
    router.push(`/properties?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className="bg-card rounded-lg shadow-lg p-2 flex flex-col md:flex-row gap-2">
      <div className="flex-1 flex items-center gap-2 px-4 py-2 bg-background rounded-md border">
        <MapPin className="h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="City, ZIP, or Address"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border-0 p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </div>

      <Select value={type} onValueChange={setType}>
        <SelectTrigger className="md:w-[180px]">
          <SelectValue placeholder="Property Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="sale">For Sale</SelectItem>
          <SelectItem value="rent">For Rent</SelectItem>
        </SelectContent>
      </Select>

      <Button type="submit" size="lg" className="gap-2">
        <Search className="h-4 w-4" />
        Search
      </Button>
    </form>
  )
}
