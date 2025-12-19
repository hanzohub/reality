"use client"

import Link from "next/link"
import Image from "next/image"
import { Edit, Trash2, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import type { Property } from "@/lib/types"
import { usePropertyStore } from "@/lib/store"
import { useToast } from "@/hooks/use-toast"

interface AdminPropertiesListProps {
  properties: Property[]
}

export function AdminPropertiesList({ properties }: AdminPropertiesListProps) {
  const { deleteProperty } = usePropertyStore()
  const { toast } = useToast()

  const handleDelete = (id: string) => {
    deleteProperty(id)
    toast({
      title: "Property deleted",
      description: "The property has been removed from listings",
    })
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No properties yet. Add your first property to get started.</p>
      </div>
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[80px]">Image</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Views</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {properties.map((property) => (
            <TableRow key={property.id}>
              <TableCell>
                <div className="relative w-16 h-16 rounded overflow-hidden">
                  <Image
                    src={property.images[0] || "/placeholder.svg"}
                    alt={property.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </TableCell>
              <TableCell className="font-medium">{property.title}</TableCell>
              <TableCell>
                {property.address.city}, {property.address.state}
              </TableCell>
              <TableCell>${property.price.toLocaleString()}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    property.status === "active" ? "default" : property.status === "pending" ? "secondary" : "outline"
                  }
                >
                  {property.status}
                </Badge>
              </TableCell>
              <TableCell>{property.views}</TableCell>
              <TableCell>
                <div className="flex items-center justify-end gap-2">
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/properties/${property.id}`}>
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/admin/properties/${property.id}/edit`}>
                      <Edit className="h-4 w-4" />
                    </Link>
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button size="icon" variant="ghost">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Property</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete this property? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(property.id)}>Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
