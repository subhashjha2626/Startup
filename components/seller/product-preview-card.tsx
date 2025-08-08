"use client"

import { Star, Edit, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Product } from "../../context/store-context"

interface ProductPreviewCardProps {
  product: Product
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

export default function ProductPreviewCard({ product, onEdit, onDelete }: ProductPreviewCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-40">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.stock < 5 && (
          <Badge className="absolute top-2 right-2 bg-amber-100 text-amber-800 text-xs">
            ⚠️ Low Stock: {product.stock}
          </Badge>
        )}
        {product.isNew && <Badge className="absolute top-2 left-2 bg-green-100 text-green-800 text-xs">🆕 New</Badge>}
        {product.isSale && <Badge className="absolute top-2 left-2 bg-red-100 text-red-800 text-xs">🔥 Sale</Badge>}
      </div>
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-medium text-sm line-clamp-1">{product.name}</h3>
          <p className="text-xs text-gray-500 line-clamp-2">{product.description}</p>

          <div className="flex items-center gap-1">
            {renderStars(product.rating)}
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="font-bold text-gray-900">₹{product.price}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="ml-1 text-xs text-gray-500 line-through">₹{product.originalPrice}</span>
              )}
            </div>
            <Badge variant="outline" className="text-xs">
              📦 {product.stock}
            </Badge>
          </div>

          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" className="flex-1 text-xs" onClick={() => onEdit(product)}>
              <Edit className="mr-1 h-3 w-3" /> Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 text-xs text-red-600 border-red-200 hover:bg-red-50"
              onClick={() => onDelete(product)}
            >
              <Trash2 className="mr-1 h-3 w-3" /> Delete
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
