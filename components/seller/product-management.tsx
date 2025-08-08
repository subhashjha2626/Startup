"use client"

import type React from "react"

import { useState } from "react"
import { Plus, Search, Edit, Trash2, Save, Package, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useAuth } from "../../context/auth-context"
import { useStore, type Product } from "../../context/store-context"
import { useToast } from "@/components/ui/use-toast"

// Define a more comprehensive ProductFormData type that mirrors the Product interface's details object
interface ProductFormData {
  // General fields
  name: string
  category: string
  description: string
  images: string[] // Main image is now part of this array, first element
  price: number
  originalPrice: number
  stock: number
  lowStockThreshold: number
  brand: string
  manufacturer: string
  productId: string
  productIdType: "UPC" | "EAN" | "ISBN" | "GTIN" | ""
  manufacturerPartNumber: string
  keyFeatures: string[]
  condition: "New" | "Used - Like New" | "Used - Good" | "Used - Acceptable" | ""
  fulfillmentMethod: "Merchant Fulfilled" | "Warehouse Fulfilled" | ""
  searchKeywords: string[]
  targetAudience: string
  ageRange: string

  // Variations
  hasVariations: boolean
  variationType: string
  variationOptions: string[]

  // Category-specific fields, all optional initially
  modelNumber?: string
  powerSource?: "Battery" | "Wired" | "Rechargeable" | "None" | ""
  batteryType?: string
  batteryQuantity?: number
  voltage?: string
  dimensionsLength?: number
  dimensionsWidth?: number
  dimensionsHeight?: number
  weight?: number
  compatibility?: string
  warrantyPeriod?: string
  countryOfOrigin?: string

  gender?: "Men" | "Women" | "Unisex" | ""
  size?: string
  color?: string
  material?: string
  fitType?: "Regular" | "Slim" | "Loose" | "Athletic" | ""
  clothingType?: string
  careInstructions?: string

  accessoryType?: string
  styleOccasion?: string

  productTypeHome?: string
  roomType?: string
  assemblyRequired?: boolean
  powerSourceHome?: "Battery" | "Wired" | "None" | ""

  productTypeBeauty?: string
  ingredients?: string
  usageInstructions?: string
  netWeightVolume?: string
  expiryDate?: string
  dermatologicallyTested?: boolean

  sportType?: string
  equipmentType?: string
  ageGroupSports?: string // Renamed to avoid conflict

  isbn?: string
  bookTitle?: string
  author?: string
  publisher?: string
  language?: string
  publicationDate?: string
  format?: "Paperback" | "Hardcover" | "eBook" | "Audiobook" | ""
  numberOfPages?: number
  genre?: string

  ageRangeToys?: string // Renamed
  safetyWarnings?: string
  batteryRequired?: boolean
  educationalFeatures?: boolean
  toyType?: string

  vehicleCompatibility?: string
  partType?: string
  installationInstructions?: string
  voltageAutomotive?: string
  oemNumber?: string

  productTypeHealth?: string
  dosageUsageInstructions?: string
  packagingType?: string
  certification?: string

  productTypeGarden?: string
  indoorOutdoorUse?: "Indoor" | "Outdoor" | "Both" | ""
  sunlightWateringNeeds?: string

  toolType?: "Power" | "Manual" | ""
  voltageTools?: string
  batteryTypeTools?: string
  compatibleAccessories?: string[]
  safetyInstructions?: string
}

export default function ProductManagement() {
  const { currentUser } = useAuth()
  const { getSellerProducts, addProduct, updateProduct, deleteProduct } = useStore()
  const { toast } = useToast()

  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null)
  const [currentStep, setCurrentStep] = useState(1)

  const initialNewProductState: ProductFormData = {
    name: "",
    category: "Electronics", // Default category
    description: "",
    images: [],
    price: 0,
    originalPrice: 0,
    stock: 0,
    lowStockThreshold: 5, // Default low stock threshold
    brand: "",
    manufacturer: "",
    productId: "",
    productIdType: "",
    manufacturerPartNumber: "",
    keyFeatures: [""],
    condition: "",
    fulfillmentMethod: "",
    searchKeywords: [""],
    targetAudience: "",
    ageRange: "",
    hasVariations: false,
    variationType: "",
    variationOptions: [""],
  }

  const [newProduct, setNewProduct] = useState<ProductFormData>(initialNewProductState)

  const products = getSellerProducts(currentUser?.id || "")

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const categories = [
    "Electronics",
    "Clothing",
    "Accessories",
    "Home",
    "Beauty",
    "Sports",
    "Books",
    "Toys",
    "Automotive",
    "Health",
    "Garden",
    "Tools",
  ]

  const countries = [
    "India",
    "China",
    "USA",
    "Germany",
    "Japan",
    "South Korea",
    "Taiwan",
    "Malaysia",
    "Thailand",
    "Vietnam",
    "Other",
  ]

  const handleAddProduct = () => {
    // Basic validation for required fields
    if (
      !newProduct.name ||
      !newProduct.brand ||
      newProduct.price <= 0 ||
      !newProduct.description ||
      newProduct.stock <= 0 ||
      newProduct.images.length === 0 || // Ensure at least one image
      !newProduct.condition ||
      !newProduct.fulfillmentMethod
    ) {
      toast({
        title: "Error",
        description: "Please fill all required fields with valid values and upload at least one image.",
        variant: "destructive",
      })
      return
    }

    // Construct the product object for StoreContext
    const productData: Omit<Product, "id" | "rating" | "reviews"> = {
      name: newProduct.name,
      price: newProduct.price,
      originalPrice: newProduct.originalPrice > 0 ? newProduct.originalPrice : undefined,
      description: newProduct.description,
      category: newProduct.category,
      images: newProduct.images.filter((img) => img.trim() !== ""),
      stock: newProduct.stock,
      isNew: false, // Can add a checkbox for this later if needed
      isSale: newProduct.originalPrice > newProduct.price,
      sellerId: currentUser?.id || "",
      details: {
        brand: newProduct.brand,
        manufacturer: newProduct.manufacturer,
        productId: newProduct.productId,
        productIdType: newProduct.productIdType,
        manufacturerPartNumber: newProduct.manufacturerPartNumber,
        keyFeatures: newProduct.keyFeatures.filter((f) => f.trim() !== ""),
        condition: newProduct.condition,
        fulfillmentMethod: newProduct.fulfillmentMethod,
        searchKeywords: newProduct.searchKeywords.filter((k) => k.trim() !== ""),
        lowStockThreshold: newProduct.lowStockThreshold,
        targetAudience: newProduct.targetAudience,
        ageRange: newProduct.ageRange,
        hasVariations: newProduct.hasVariations,
        variationType: newProduct.hasVariations ? newProduct.variationType : undefined,
        variationOptions: newProduct.hasVariations
          ? newProduct.variationOptions.filter((o) => o.trim() !== "")
          : undefined,

        // Category-specific fields
        modelNumber: newProduct.modelNumber,
        powerSource: newProduct.powerSource,
        batteryType: newProduct.batteryType,
        batteryQuantity: newProduct.batteryQuantity,
        voltage: newProduct.voltage,
        dimensions:
          newProduct.dimensionsLength && newProduct.dimensionsWidth && newProduct.dimensionsHeight
            ? {
                length: newProduct.dimensionsLength,
                width: newProduct.dimensionsWidth,
                height: newProduct.dimensionsHeight,
              }
            : undefined,
        weight: newProduct.weight,
        compatibility: newProduct.compatibility,
        warrantyPeriod: newProduct.warrantyPeriod,
        countryOfOrigin: newProduct.countryOfOrigin,

        gender: newProduct.gender,
        size: newProduct.size,
        color: newProduct.color,
        material: newProduct.material,
        fitType: newProduct.fitType,
        clothingType: newProduct.clothingType,
        careInstructions: newProduct.careInstructions,

        accessoryType: newProduct.accessoryType,
        styleOccasion: newProduct.styleOccasion,

        productTypeHome: newProduct.productTypeHome,
        roomType: newProduct.roomType,
        assemblyRequired: newProduct.assemblyRequired,
        powerSourceHome: newProduct.powerSourceHome,

        productTypeBeauty: newProduct.productTypeBeauty,
        ingredients: newProduct.ingredients,
        usageInstructions: newProduct.usageInstructions,
        netWeightVolume: newProduct.netWeightVolume,
        expiryDate: newProduct.expiryDate,
        dermatologicallyTested: newProduct.dermatologicallyTested,

        sportType: newProduct.sportType,
        equipmentType: newProduct.equipmentType,
        ageGroup: newProduct.ageGroupSports,

        isbn: newProduct.isbn,
        bookTitle: newProduct.bookTitle,
        author: newProduct.author,
        publisher: newProduct.publisher,
        language: newProduct.language,
        publicationDate: newProduct.publicationDate,
        format: newProduct.format,
        numberOfPages: newProduct.numberOfPages,
        genre: newProduct.genre,

        ageRange: newProduct.ageRangeToys,
        safetyWarnings: newProduct.safetyWarnings,
        batteryRequired: newProduct.batteryRequired,
        educationalFeatures: newProduct.educationalFeatures,
        toyType: newProduct.toyType,

        vehicleCompatibility: newProduct.vehicleCompatibility,
        partType: newProduct.partType,
        installationInstructions: newProduct.installationInstructions,
        voltageAutomotive: newProduct.voltageAutomotive,
        oemNumber: newProduct.oemNumber,

        productTypeHealth: newProduct.productTypeHealth,
        dosageUsageInstructions: newProduct.dosageUsageInstructions,
        packagingType: newProduct.packagingType,
        certification: newProduct.certification,

        productTypeGarden: newProduct.productTypeGarden,
        indoorOutdoorUse: newProduct.indoorOutdoorUse,
        sunlightWateringNeeds: newProduct.sunlightWateringNeeds,

        toolType: newProduct.toolType,
        voltageTools: newProduct.voltageTools,
        batteryTypeTools: newProduct.batteryTypeTools,
        compatibleAccessories: newProduct.compatibleAccessories?.filter((a) => a.trim() !== ""),
        safetyInstructions: newProduct.safetyInstructions,
      },
    }

    addProduct(productData)

    toast({
      title: "Success",
      description: "Product added successfully",
    })

    // Reset form and close dialog
    setNewProduct(initialNewProductState)
    setCurrentStep(1)
    setIsAddDialogOpen(false)
  }

  const handleEditProduct = () => {
    if (!currentProduct) return

    // Simplified edit for demo, in a real app, you'd map form data back to Product
    updateProduct(currentProduct)

    toast({
      title: "Success",
      description: "Product updated successfully",
    })

    setIsEditDialogOpen(false)
  }

  const handleDeleteProduct = () => {
    if (!currentProduct) return

    deleteProduct(currentProduct.id)

    toast({
      title: "Success",
      description: "Product deleted successfully",
    })

    setIsDeleteDialogOpen(false)
  }

  const openEditDialog = (product: Product) => {
    setCurrentProduct(product)
    setIsEditDialogOpen(true)
  }

  const openDeleteDialog = (product: Product) => {
    setCurrentProduct(product)
    setIsDeleteDialogOpen(true)
  }

  const addArrayField = (field: keyof ProductFormData, value = "") => {
    setNewProduct((prev) => ({
      ...prev,
      [field]: [...((prev[field] as string[]) || []), value],
    }))
  }

  const removeArrayField = (field: keyof ProductFormData, index: number) => {
    setNewProduct((prev) => ({
      ...prev,
      [field]: (prev[field] as string[]).filter((_, i) => i !== index),
    }))
  }

  const updateArrayField = (field: keyof ProductFormData, index: number, value: string) => {
    setNewProduct((prev) => ({
      ...prev,
      [field]: (prev[field] as string[]).map((item, i) => (i === index ? value : item)),
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        updateArrayField("images", index, reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          1
        </div>
        <h3 className="text-lg font-semibold">Basic Information</h3>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div>
          <Label htmlFor="name">Product Title *</Label>
          <Input
            id="name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            placeholder='Example: "Wireless Bluetooth Headphones Over-Ear with Noise Cancelling"'
            required
          />
          <p className="text-xs text-gray-500 mt-1">Be specific and descriptive</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="brand">Brand Name *</Label>
            <Input
              id="brand"
              value={newProduct.brand}
              onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
              placeholder="Who makes the product?"
              required
            />
          </div>
          <div>
            <Label htmlFor="manufacturer">Manufacturer *</Label>
            <Input
              id="manufacturer"
              value={newProduct.manufacturer}
              onChange={(e) => setNewProduct({ ...newProduct, manufacturer: e.target.value })}
              placeholder="If different from brand"
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="category">Product Category *</Label>
          <Select
            value={newProduct.category}
            onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
            required
          >
            <SelectTrigger>
              <SelectValue placeholder="Choose the most relevant category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          2
        </div>
        <h3 className="text-lg font-semibold">Product Identification</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="productId">Product ID (UPC/EAN/ISBN/GTIN) *</Label>
          <Input
            id="productId"
            value={newProduct.productId}
            onChange={(e) => setNewProduct({ ...newProduct, productId: e.target.value })}
            placeholder="Enter barcode number"
            required
          />
        </div>
        <div>
          <Label htmlFor="productIdType">Product ID Type *</Label>
          <Select
            value={newProduct.productIdType}
            onValueChange={(value: "UPC" | "EAN" | "ISBN" | "GTIN" | "") =>
              setNewProduct({ ...newProduct, productIdType: value })
            }
            required
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="UPC">UPC</SelectItem>
              <SelectItem value="EAN">EAN</SelectItem>
              <SelectItem value="ISBN">ISBN</SelectItem>
              <SelectItem value="GTIN">GTIN</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="manufacturerPartNumber">Manufacturer Part Number (optional)</Label>
        <Input
          id="manufacturerPartNumber"
          value={newProduct.manufacturerPartNumber}
          onChange={(e) => setNewProduct({ ...newProduct, manufacturerPartNumber: e.target.value })}
          placeholder="Enter part number if available"
        />
      </div>
    </div>
  )

  const renderStep3 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          3
        </div>
        <h3 className="text-lg font-semibold">Product Description</h3>
      </div>

      <div>
        <Label>Key Features / Bullet Points *</Label>
        <p className="text-xs text-gray-500 mb-2">List 3–5 short, clear features. One per line</p>
        <div className="space-y-2">
          {newProduct.keyFeatures.map((feature, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={feature}
                onChange={(e) => updateArrayField("keyFeatures", index, e.target.value)}
                placeholder={`Feature ${index + 1}`}
                className="flex-1"
                required={index === 0} // Make first feature required
              />
              {newProduct.keyFeatures.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeArrayField("keyFeatures", index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          {newProduct.keyFeatures.length < 5 && (
            <Button type="button" variant="outline" onClick={() => addArrayField("keyFeatures")} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Feature
            </Button>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="description">Full Product Description *</Label>
        <Textarea
          id="description"
          value={newProduct.description}
          onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
          placeholder="Detailed paragraph with use-case, specs, and benefits"
          rows={4}
          required
        />
        <p className="text-xs text-gray-500 mt-1">Include use cases, specifications, and benefits</p>
      </div>
    </div>
  )

  const renderStep4 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          4
        </div>
        <h3 className="text-lg font-semibold">Images Upload</h3>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4" role="alert">
        <p className="font-bold">Note on Image Uploads:</p>
        <p className="text-sm">
          In this demo environment, images are loaded from your local device and displayed using Data URLs. They are{" "}
          <span className="font-semibold">not persistently stored</span> and will disappear if you refresh the page or
          close the application. For persistent storage, a backend or cloud storage service (like Vercel Blob) would be
          required.
        </p>
      </div>

      <div>
        <Label>Product Images *</Label>
        <p className="text-xs text-gray-500 mb-2">Upload 1 to 8 images (Main image first, then additional)</p>
        <div className="space-y-2">
          {newProduct.images.map((image, index) => (
            <div key={index} className="flex items-center gap-2">
              {image && (
                <img
                  src={image || "/placeholder.svg"}
                  alt={`Product Image ${index + 1}`}
                  className="w-16 h-16 object-cover rounded"
                />
              )}
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, index)}
                className="flex-1"
                required={index === 0} // Main image is required
              />
              {newProduct.images.length > 1 && (
                <Button type="button" variant="outline" size="icon" onClick={() => removeArrayField("images", index)}>
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          {newProduct.images.length < 8 && (
            <Button type="button" variant="outline" onClick={() => addArrayField("images")} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Image Slot
            </Button>
          )}
        </div>
      </div>
    </div>
  )

  const renderStep5 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          5
        </div>
        <h3 className="text-lg font-semibold">Variations</h3>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="hasVariations"
          checked={newProduct.hasVariations}
          onCheckedChange={(checked) => setNewProduct({ ...newProduct, hasVariations: !!checked })}
        />
        <Label htmlFor="hasVariations">Does this product have variations?</Label>
      </div>

      {newProduct.hasVariations && (
        <div className="space-y-4 pl-6 border-l-2 border-gray-200">
          <div>
            <Label htmlFor="variationType">Variation Type</Label>
            <Input
              id="variationType"
              value={newProduct.variationType}
              onChange={(e) => setNewProduct({ ...newProduct, variationType: e.target.value })}
              placeholder="e.g., Size, Color"
              required={newProduct.hasVariations}
            />
          </div>

          <div>
            <Label>Options</Label>
            <p className="text-xs text-gray-500 mb-2">List all variations (e.g., Red, Blue, Green)</p>
            <div className="space-y-2">
              {newProduct.variationOptions.map((option, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={option}
                    onChange={(e) => updateArrayField("variationOptions", index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className="flex-1"
                    required={newProduct.hasVariations && index === 0}
                  />
                  {newProduct.variationOptions.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => removeArrayField("variationOptions", index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={() => addArrayField("variationOptions")}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Option
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  const renderStep6 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          6
        </div>
        <h3 className="text-lg font-semibold">Pricing and Inventory</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="price">Selling Price (₹) *</Label>
          <Input
            id="price"
            type="number"
            value={newProduct.price || ""}
            onChange={(e) => setNewProduct({ ...newProduct, price: Number.parseFloat(e.target.value) })}
            placeholder="0.00"
            required
          />
        </div>
        <div>
          <Label htmlFor="originalPrice">Original Price (₹) (Optional)</Label>
          <Input
            id="originalPrice"
            type="number"
            value={newProduct.originalPrice || ""}
            onChange={(e) => setNewProduct({ ...newProduct, originalPrice: Number.parseFloat(e.target.value) })}
            placeholder="0.00"
          />
          <p className="text-xs text-gray-500 mt-1">Set if product is on sale</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="stock">Quantity in Stock *</Label>
          <Input
            id="stock"
            type="number"
            value={newProduct.stock || ""}
            onChange={(e) => setNewProduct({ ...newProduct, stock: Number.parseInt(e.target.value) })}
            placeholder="0"
            required
          />
        </div>
        <div>
          <Label htmlFor="lowStockThreshold">Low Stock Warning Threshold (Optional)</Label>
          <Input
            id="lowStockThreshold"
            type="number"
            value={newProduct.lowStockThreshold || ""}
            onChange={(e) => setNewProduct({ ...newProduct, lowStockThreshold: Number.parseInt(e.target.value) })}
            placeholder="5"
          />
          <p className="text-xs text-gray-500 mt-1">Alert when stock drops below this number</p>
        </div>
      </div>

      <div>
        <Label>Condition *</Label>
        <RadioGroup
          value={newProduct.condition}
          onValueChange={(value: "New" | "Used - Like New" | "Used - Good" | "Used - Acceptable" | "") =>
            setNewProduct({ ...newProduct, condition: value })
          }
          className="mt-2"
          required
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="New" id="new" />
            <Label htmlFor="new">New</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Used - Like New" id="like-new" />
            <Label htmlFor="like-new">Used – Like New</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Used - Good" id="good" />
            <Label htmlFor="good">Used – Good</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Used - Acceptable" id="acceptable" />
            <Label htmlFor="acceptable">Used – Acceptable</Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  )

  const renderStep7 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          7
        </div>
        <h3 className="text-lg font-semibold">Fulfillment Method</h3>
      </div>

      <div>
        <Label>How will this item be shipped? *</Label>
        <RadioGroup
          value={newProduct.fulfillmentMethod}
          onValueChange={(value: "Merchant Fulfilled" | "Warehouse Fulfilled" | "") =>
            setNewProduct({ ...newProduct, fulfillmentMethod: value })
          }
          className="mt-2"
          required
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Merchant Fulfilled" id="merchant" />
            <Label htmlFor="merchant">I will ship it myself (Merchant Fulfilled)</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Warehouse Fulfilled" id="warehouse" />
            <Label htmlFor="warehouse">Store/Platform will handle shipping (Warehouse Fulfilled)</Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  )

  const renderStep8 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          8
        </div>
        <h3 className="text-lg font-semibold">Shipping & Compliance Details</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="weight">Item Weight (kg) *</Label>
          <Input
            id="weight"
            type="number"
            step="0.01"
            value={newProduct.weight || ""}
            onChange={(e) => setNewProduct({ ...newProduct, weight: Number.parseFloat(e.target.value) })}
            placeholder="0.0"
            required
          />
        </div>
        <div>
          <Label htmlFor="countryOfOrigin">Country of Origin *</Label>
          <Select
            value={newProduct.countryOfOrigin || ""}
            onValueChange={(value) => setNewProduct({ ...newProduct, countryOfOrigin: value })}
            required
          >
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label>Product Dimensions (cm) *</Label>
        <div className="grid grid-cols-3 gap-2 mt-2">
          <Input
            type="number"
            value={newProduct.dimensionsLength || ""}
            onChange={(e) => setNewProduct({ ...newProduct, dimensionsLength: Number.parseFloat(e.target.value) })}
            placeholder="Length"
            required
          />
          <Input
            type="number"
            value={newProduct.dimensionsWidth || ""}
            onChange={(e) => setNewProduct({ ...newProduct, dimensionsWidth: Number.parseFloat(e.target.value) })}
            placeholder="Width"
            required
          />
          <Input
            type="number"
            value={newProduct.dimensionsHeight || ""}
            onChange={(e) => setNewProduct({ ...newProduct, dimensionsHeight: Number.parseFloat(e.target.value) })}
            placeholder="Height"
            required
          />
        </div>
      </div>

      {newProduct.category === "Electronics" && (
        <>
          <div>
            <Label htmlFor="powerSource">Power Source</Label>
            <Select
              value={newProduct.powerSource || ""}
              onValueChange={(value: "Battery" | "Wired" | "Rechargeable" | "None" | "") =>
                setNewProduct({ ...newProduct, powerSource: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select power source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Battery">Battery</SelectItem>
                <SelectItem value="Wired">Wired</SelectItem>
                <SelectItem value="Rechargeable">Rechargeable</SelectItem>
                <SelectItem value="None">None</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {(newProduct.powerSource === "Battery" || newProduct.powerSource === "Rechargeable") && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="batteryType">Battery Type</Label>
                <Input
                  id="batteryType"
                  value={newProduct.batteryType || ""}
                  onChange={(e) => setNewProduct({ ...newProduct, batteryType: e.target.value })}
                  placeholder="e.g., AA, AAA, Lithium-ion"
                />
              </div>
              <div>
                <Label htmlFor="batteryQuantity">Battery Quantity</Label>
                <Input
                  id="batteryQuantity"
                  type="number"
                  value={newProduct.batteryQuantity || ""}
                  onChange={(e) => setNewProduct({ ...newProduct, batteryQuantity: Number.parseInt(e.target.value) })}
                  placeholder="1"
                />
              </div>
            </div>
          )}
          <div>
            <Label htmlFor="voltage">Voltage (if applicable)</Label>
            <Input
              id="voltage"
              value={newProduct.voltage || ""}
              onChange={(e) => setNewProduct({ ...newProduct, voltage: e.target.value })}
              placeholder="e.g., 5V, 120V, 240V"
            />
          </div>
        </>
      )}

      {newProduct.category === "Automotive" && (
        <div>
          <Label htmlFor="voltageAutomotive">Voltage (if electrical)</Label>
          <Input
            id="voltageAutomotive"
            value={newProduct.voltageAutomotive || ""}
            onChange={(e) => setNewProduct({ ...newProduct, voltageAutomotive: e.target.value })}
            placeholder="e.g., 12V, 24V"
          />
        </div>
      )}

      {newProduct.category === "Tools" && (
        <>
          <div>
            <Label htmlFor="voltageTools">Voltage (if electrical)</Label>
            <Input
              id="voltageTools"
              value={newProduct.voltageTools || ""}
              onChange={(e) => setNewProduct({ ...newProduct, voltageTools: e.target.value })}
              placeholder="e.g., 18V, 220V"
            />
          </div>
          <div>
            <Label htmlFor="batteryTypeTools">Battery Type (if cordless)</Label>
            <Input
              id="batteryTypeTools"
              value={newProduct.batteryTypeTools || ""}
              onChange={(e) => setNewProduct({ ...newProduct, batteryTypeTools: e.target.value })}
              placeholder="e.g., Li-ion, NiCad"
            />
          </div>
        </>
      )}

      {newProduct.category === "Toys" && (
        <div className="flex items-center space-x-2">
          <Checkbox
            id="batteryRequired"
            checked={newProduct.batteryRequired}
            onCheckedChange={(checked) => setNewProduct({ ...newProduct, batteryRequired: !!checked })}
          />
          <Label htmlFor="batteryRequired">Battery Required?</Label>
        </div>
      )}

      <div className="flex items-center space-x-2">
        <Checkbox
          id="isHazardous"
          checked={newProduct.isHazardous}
          onCheckedChange={(checked) => setNewProduct({ ...newProduct, isHazardous: !!checked })}
        />
        <Label htmlFor="isHazardous">Is this a hazardous item?</Label>
      </div>
    </div>
  )

  const renderStep9 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          9
        </div>
        <h3 className="text-lg font-semibold">Search & SEO Optimization</h3>
      </div>

      <div>
        <Label>Search Keywords / Tags</Label>
        <p className="text-xs text-gray-500 mb-2">Hidden keywords to help customers find your product</p>
        <div className="space-y-2">
          {newProduct.searchKeywords.map((keyword, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={keyword}
                onChange={(e) => updateArrayField("searchKeywords", index, e.target.value)}
                placeholder={`Keyword ${index + 1}`}
                className="flex-1"
              />
              {newProduct.searchKeywords.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeArrayField("searchKeywords", index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" onClick={() => addArrayField("searchKeywords")} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Keyword
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="targetAudience">Target Audience</Label>
          <Input
            id="targetAudience"
            value={newProduct.targetAudience}
            onChange={(e) => setNewProduct({ ...newProduct, targetAudience: e.target.value })}
            placeholder="e.g., Men, Women, Kids, Pets"
          />
        </div>
        <div>
          <Label htmlFor="ageRange">Age Range (if applicable)</Label>
          <Input
            id="ageRange"
            value={newProduct.ageRange}
            onChange={(e) => setNewProduct({ ...newProduct, ageRange: e.target.value })}
            placeholder="e.g., 3-5 years, 18+ Adults"
          />
        </div>
      </div>
    </div>
  )

  const renderStep10 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          10
        </div>
        <h3 className="text-lg font-semibold">Additional Details (Category Specific)</h3>
      </div>

      {newProduct.category === "Electronics" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="compatibility">Compatibility</Label>
            <Input
              id="compatibility"
              value={newProduct.compatibility || ""}
              onChange={(e) => setNewProduct({ ...newProduct, compatibility: e.target.value })}
              placeholder="e.g., Android, iOS, Windows, Mac"
            />
          </div>
          <div>
            <Label htmlFor="warrantyPeriod">Warranty Period</Label>
            <Input
              id="warrantyPeriod"
              value={newProduct.warrantyPeriod || ""}
              onChange={(e) => setNewProduct({ ...newProduct, warrantyPeriod: e.target.value })}
              placeholder="e.g., 1 year, 6 months"
            />
          </div>
        </div>
      )}

      {newProduct.category === "Clothing" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="gender">Gender</Label>
            <Select
              value={newProduct.gender || ""}
              onValueChange={(value: "Men" | "Women" | "Unisex" | "") =>
                setNewProduct({ ...newProduct, gender: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Men">Men</SelectItem>
                <SelectItem value="Women">Women</SelectItem>
                <SelectItem value="Unisex">Unisex</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="size">Size (e.g., S, M, L or 28, 30, 32)</Label>
              <Input
                id="size"
                value={newProduct.size || ""}
                onChange={(e) => setNewProduct({ ...newProduct, size: e.target.value })}
                placeholder="e.g., S, M, L or 28, 30, 32"
              />
              <p className="text-xs text-gray-500 mt-1">Comma-separated values if multiple sizes</p>
            </div>
            <div>
              <Label htmlFor="color">Color</Label>
              <Input
                id="color"
                value={newProduct.color || ""}
                onChange={(e) => setNewProduct({ ...newProduct, color: e.target.value })}
                placeholder="e.g., Red, Blue, Black"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="material">Material</Label>
              <Input
                id="material"
                value={newProduct.material || ""}
                onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })}
                placeholder="e.g., Cotton, Polyester, Denim"
              />
            </div>
            <div>
              <Label htmlFor="fitType">Fit Type</Label>
              <Select
                value={newProduct.fitType || ""}
                onValueChange={(value: "Regular" | "Slim" | "Loose" | "Athletic" | "") =>
                  setNewProduct({ ...newProduct, fitType: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select fit type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Regular">Regular</SelectItem>
                  <SelectItem value="Slim">Slim</SelectItem>
                  <SelectItem value="Loose">Loose</SelectItem>
                  <SelectItem value="Athletic">Athletic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="clothingType">Clothing Type</Label>
            <Input
              id="clothingType"
              value={newProduct.clothingType || ""}
              onChange={(e) => setNewProduct({ ...newProduct, clothingType: e.target.value })}
              placeholder="e.g., Shirt, Dress, Jeans"
            />
          </div>
          <div>
            <Label htmlFor="careInstructions">Care Instructions</Label>
            <Textarea
              id="careInstructions"
              value={newProduct.careInstructions || ""}
              onChange={(e) => setNewProduct({ ...newProduct, careInstructions: e.target.value })}
              placeholder="e.g., Machine wash cold, Tumble dry low"
              rows={2}
            />
          </div>
        </div>
      )}

      {newProduct.category === "Accessories" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="accessoryType">Type</Label>
            <Input
              id="accessoryType"
              value={newProduct.accessoryType || ""}
              onChange={(e) => setNewProduct({ ...newProduct, accessoryType: e.target.value })}
              placeholder="e.g., Watch, Jewelry, Belt, Hat"
            />
          </div>
          <div>
            <Label htmlFor="material">Material</Label>
            <Input
              id="material"
              value={newProduct.material || ""}
              onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })}
              placeholder="e.g., Leather, Metal, Fabric"
            />
          </div>
          <div>
            <Label htmlFor="color">Color</Label>
            <Input
              id="color"
              value={newProduct.color || ""}
              onChange={(e) => setNewProduct({ ...newProduct, color: e.target.value })}
              placeholder="e.g., Gold, Silver, Black"
            />
          </div>
          <div>
            <Label htmlFor="gender">Gender</Label>
            <Select
              value={newProduct.gender || ""}
              onValueChange={(value: "Men" | "Women" | "Unisex" | "") =>
                setNewProduct({ ...newProduct, gender: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select gender" />
                <SelectContent>
                  <SelectItem value="Men">Men</SelectItem>
                  <SelectItem value="Women">Women</SelectItem>
                  <SelectItem value="Unisex">Unisex</SelectItem>
                </SelectContent>
              </SelectTrigger>
            </Select>
          </div>
          <div>
            <Label htmlFor="size">Size (if applicable)</Label>
            <Input
              id="size"
              value={newProduct.size || ""}
              onChange={(e) => setNewProduct({ ...newProduct, size: e.target.value })}
              placeholder="e.g., One Size, S, M, L"
            />
          </div>
          <div>
            <Label htmlFor="styleOccasion">Style / Occasion</Label>
            <Input
              id="styleOccasion"
              value={newProduct.styleOccasion || ""}
              onChange={(e) => setNewProduct({ ...newProduct, styleOccasion: e.target.value })}
              placeholder="e.g., Casual, Formal, Sport"
            />
          </div>
        </div>
      )}

      {newProduct.category === "Home" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="productTypeHome">Product Type</Label>
            <Input
              id="productTypeHome"
              value={newProduct.productTypeHome || ""}
              onChange={(e) => setNewProduct({ ...newProduct, productTypeHome: e.target.value })}
              placeholder="e.g., Furniture, Decor, Lighting"
            />
          </div>
          <div>
            <Label htmlFor="material">Material</Label>
            <Input
              id="material"
              value={newProduct.material || ""}
              onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })}
              placeholder="e.g., Wood, Metal, Ceramic"
            />
          </div>
          <div>
            <Label htmlFor="roomType">Room Type</Label>
            <Input
              id="roomType"
              value={newProduct.roomType || ""}
              onChange={(e) => setNewProduct({ ...newProduct, roomType: e.target.value })}
              placeholder="e.g., Living Room, Bedroom, Kitchen"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="assemblyRequired"
              checked={newProduct.assemblyRequired}
              onCheckedChange={(checked) => setNewProduct({ ...newProduct, assemblyRequired: !!checked })}
            />
            <Label htmlFor="assemblyRequired">Assembly Required?</Label>
          </div>
          <div>
            <Label htmlFor="powerSourceHome">Power Source (if applicable)</Label>
            <Select
              value={newProduct.powerSourceHome || ""}
              onValueChange={(value: "Battery" | "Wired" | "None" | "") =>
                setNewProduct({ ...newProduct, powerSourceHome: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select power source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Battery">Battery</SelectItem>
                <SelectItem value="Wired">Wired</SelectItem>
                <SelectItem value="None">None</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {newProduct.category === "Beauty" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="productTypeBeauty">Product Type</Label>
            <Input
              id="productTypeBeauty"
              value={newProduct.productTypeBeauty || ""}
              onChange={(e) => setNewProduct({ ...newProduct, productTypeBeauty: e.target.value })}
              placeholder="e.g., Makeup, Skincare, Haircare"
            />
          </div>
          <div>
            <Label htmlFor="ingredients">Ingredients (if consumable)</Label>
            <Textarea
              id="ingredients"
              value={newProduct.ingredients || ""}
              onChange={(e) => setNewProduct({ ...newProduct, ingredients: e.target.value })}
              placeholder="List all ingredients"
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="usageInstructions">Usage Instructions</Label>
            <Textarea
              id="usageInstructions"
              value={newProduct.usageInstructions || ""}
              onChange={(e) => setNewProduct({ ...newProduct, usageInstructions: e.target.value })}
              placeholder="How to use the product"
              rows={2}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="netWeightVolume">Net Weight / Volume</Label>
              <Input
                id="netWeightVolume"
                value={newProduct.netWeightVolume || ""}
                onChange={(e) => setNewProduct({ ...newProduct, netWeightVolume: e.target.value })}
                placeholder="e.g., 50g, 30ml"
              />
            </div>
            <div>
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                type="date"
                value={newProduct.expiryDate || ""}
                onChange={(e) => setNewProduct({ ...newProduct, expiryDate: e.target.value })}
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="dermatologicallyTested"
              checked={newProduct.dermatologicallyTested}
              onCheckedChange={(checked) => setNewProduct({ ...newProduct, dermatologicallyTested: !!checked })}
            />
            <Label htmlFor="dermatologicallyTested">Dermatologically Tested?</Label>
          </div>
        </div>
      )}

      {newProduct.category === "Sports" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="sportType">Sport Type</Label>
            <Input
              id="sportType"
              value={newProduct.sportType || ""}
              onChange={(e) => setNewProduct({ ...newProduct, sportType: e.target.value })}
              placeholder="e.g., Cricket, Football, Running"
            />
          </div>
          <div>
            <Label htmlFor="equipmentType">Equipment Type</Label>
            <Input
              id="equipmentType"
              value={newProduct.equipmentType || ""}
              onChange={(e) => setNewProduct({ ...newProduct, equipmentType: e.target.value })}
              placeholder="e.g., Bat, Ball, Racket"
            />
          </div>
          <div>
            <Label htmlFor="material">Material</Label>
            <Input
              id="material"
              value={newProduct.material || ""}
              onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })}
              placeholder="e.g., Wood, Leather, Plastic"
            />
          </div>
          <div>
            <Label htmlFor="size">Size (if applicable)</Label>
            <Input
              id="size"
              value={newProduct.size || ""}
              onChange={(e) => setNewProduct({ ...newProduct, size: e.target.value })}
              placeholder="e.g., Standard, Junior, Senior"
            />
          </div>
          <div>
            <Label htmlFor="ageGroupSports">Age Group</Label>
            <Input
              id="ageGroupSports"
              value={newProduct.ageGroupSports || ""}
              onChange={(e) => setNewProduct({ ...newProduct, ageGroupSports: e.target.value })}
              placeholder="e.g., Kids, Teens, Adults"
            />
          </div>
        </div>
      )}

      {newProduct.category === "Books" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="isbn">ISBN</Label>
            <Input
              id="isbn"
              value={newProduct.isbn || ""}
              onChange={(e) => setNewProduct({ ...newProduct, isbn: e.target.value })}
              placeholder="e.g., 978-0321765723"
            />
          </div>
          <div>
            <Label htmlFor="bookTitle">Book Title</Label>
            <Input
              id="bookTitle"
              value={newProduct.bookTitle || ""}
              onChange={(e) => setNewProduct({ ...newProduct, bookTitle: e.target.value })}
              placeholder="Enter full book title"
            />
          </div>
          <div>
            <Label htmlFor="author">Author</Label>
            <Input
              id="author"
              value={newProduct.author || ""}
              onChange={(e) => setNewProduct({ ...newProduct, author: e.target.value })}
              placeholder="e.g., J.K. Rowling"
            />
          </div>
          <div>
            <Label htmlFor="publisher">Publisher</Label>
            <Input
              id="publisher"
              value={newProduct.publisher || ""}
              onChange={(e) => setNewProduct({ ...newProduct, publisher: e.target.value })}
              placeholder="e.g., Bloomsbury Publishing"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="language">Language</Label>
              <Input
                id="language"
                value={newProduct.language || ""}
                onChange={(e) => setNewProduct({ ...newProduct, language: e.target.value })}
                placeholder="e.g., English, Hindi"
              />
            </div>
            <div>
              <Label htmlFor="publicationDate">Publication Date</Label>
              <Input
                id="publicationDate"
                type="date"
                value={newProduct.publicationDate || ""}
                onChange={(e) => setNewProduct({ ...newProduct, publicationDate: e.target.value })}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="format">Format</Label>
            <Select
              value={newProduct.format || ""}
              onValueChange={(value: "Paperback" | "Hardcover" | "eBook" | "Audiobook" | "") =>
                setNewProduct({ ...newProduct, format: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Paperback">Paperback</SelectItem>
                <SelectItem value="Hardcover">Hardcover</SelectItem>
                <SelectItem value="eBook">eBook</SelectItem>
                <SelectItem value="Audiobook">Audiobook</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="numberOfPages">Number of Pages</Label>
              <Input
                id="numberOfPages"
                type="number"
                value={newProduct.numberOfPages || ""}
                onChange={(e) => setNewProduct({ ...newProduct, numberOfPages: Number.parseInt(e.target.value) })}
                placeholder="0"
              />
            </div>
            <div>
              <Label htmlFor="genre">Genre / Category</Label>
              <Input
                id="genre"
                value={newProduct.genre || ""}
                onChange={(e) => setNewProduct({ ...newProduct, genre: e.target.value })}
                placeholder="e.g., Fiction, Science, History"
              />
            </div>
          </div>
        </div>
      )}

      {newProduct.category === "Toys" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="ageRangeToys">Age Range</Label>
            <Input
              id="ageRangeToys"
              value={newProduct.ageRangeToys || ""}
              onChange={(e) => setNewProduct({ ...newProduct, ageRangeToys: e.target.value })}
              placeholder="e.g., 3-5 years, 6+ years"
            />
          </div>
          <div>
            <Label htmlFor="safetyWarnings">Safety Warnings</Label>
            <Textarea
              id="safetyWarnings"
              value={newProduct.safetyWarnings || ""}
              onChange={(e) => setNewProduct({ ...newProduct, safetyWarnings: e.target.value })}
              placeholder="e.g., Choking Hazard: Small Parts"
              rows={2}
            />
          </div>
          <div>
            <Label htmlFor="material">Material</Label>
            <Input
              id="material"
              value={newProduct.material || ""}
              onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })}
              placeholder="e.g., Plastic, Wood, Fabric"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="educationalFeatures"
              checked={newProduct.educationalFeatures}
              onCheckedChange={(checked) => setNewProduct({ ...newProduct, educationalFeatures: !!checked })}
            />
            <Label htmlFor="educationalFeatures">Educational Features?</Label>
          </div>
          <div>
            <Label htmlFor="toyType">Toy Type</Label>
            <Input
              id="toyType"
              value={newProduct.toyType || ""}
              onChange={(e) => setNewProduct({ ...newProduct, toyType: e.target.value })}
              placeholder="e.g., Puzzle, Action Figure, Board Game"
            />
          </div>
        </div>
      )}

      {newProduct.category === "Automotive" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="vehicleCompatibility">Vehicle Compatibility</Label>
            <Input
              id="vehicleCompatibility"
              value={newProduct.vehicleCompatibility || ""}
              onChange={(e) => setNewProduct({ ...newProduct, vehicleCompatibility: e.target.value })}
              placeholder="e.g., Make, Model, Year"
            />
          </div>
          <div>
            <Label htmlFor="partType">Part Type</Label>
            <Input
              id="partType"
              value={newProduct.partType || ""}
              onChange={(e) => setNewProduct({ ...newProduct, partType: e.target.value })}
              placeholder="e.g., Brake Pad, Oil Filter, Headlight"
            />
          </div>
          <div>
            <Label htmlFor="material">Material</Label>
            <Input
              id="material"
              value={newProduct.material || ""}
              onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })}
              placeholder="e.g., Metal, Rubber, Plastic"
            />
          </div>
          <div>
            <Label htmlFor="installationInstructions">Installation Instructions</Label>
            <Textarea
              id="installationInstructions"
              value={newProduct.installationInstructions || ""}
              onChange={(e) => setNewProduct({ ...newProduct, installationInstructions: e.target.value })}
              placeholder="Provide installation steps or link to guide"
              rows={2}
            />
          </div>
          <div>
            <Label htmlFor="oemNumber">OEM Number (if applicable)</Label>
            <Input
              id="oemNumber"
              value={newProduct.oemNumber || ""}
              onChange={(e) => setNewProduct({ ...newProduct, oemNumber: e.target.value })}
              placeholder="Original Equipment Manufacturer number"
            />
          </div>
        </div>
      )}

      {newProduct.category === "Health" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="productTypeHealth">Product Type</Label>
            <Input
              id="productTypeHealth"
              value={newProduct.productTypeHealth || ""}
              onChange={(e) => setNewProduct({ ...newProduct, productTypeHealth: e.target.value })}
              placeholder="e.g., Supplement, Medical Equipment"
            />
          </div>
          <div>
            <Label htmlFor="ingredients">Ingredients (if consumable)</Label>
            <Textarea
              id="ingredients"
              value={newProduct.ingredients || ""}
              onChange={(e) => setNewProduct({ ...newProduct, ingredients: e.target.value })}
              placeholder="List all ingredients"
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="dosageUsageInstructions">Dosage / Usage Instructions</Label>
            <Textarea
              id="dosageUsageInstructions"
              value={newProduct.dosageUsageInstructions || ""}
              onChange={(e) => setNewProduct({ ...newProduct, dosageUsageInstructions: e.target.value })}
              placeholder="How to use or dosage information"
              rows={2}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                type="date"
                value={newProduct.expiryDate || ""}
                onChange={(e) => setNewProduct({ ...newProduct, expiryDate: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="packagingType">Packaging Type</Label>
              <Input
                id="packagingType"
                value={newProduct.packagingType || ""}
                onChange={(e) => setNewProduct({ ...newProduct, packagingType: e.target.value })}
                placeholder="e.g., Bottle, Box, Blister Pack"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="certification">Certification (e.g., FDA Approved)</Label>
            <Input
              id="certification"
              value={newProduct.certification || ""}
              onChange={(e) => setNewProduct({ ...newProduct, certification: e.target.value })}
              placeholder="e.g., FDA Approved, GMP Certified"
            />
          </div>
        </div>
      )}

      {newProduct.category === "Garden" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="productTypeGarden">Product Type</Label>
            <Input
              id="productTypeGarden"
              value={newProduct.productTypeGarden || ""}
              onChange={(e) => setNewProduct({ ...newProduct, productTypeGarden: e.target.value })}
              placeholder="e.g., Plant, Tool, Pot, Seed"
            />
          </div>
          <div>
            <Label htmlFor="material">Material</Label>
            <Input
              id="material"
              value={newProduct.material || ""}
              onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })}
              placeholder="e.g., Plastic, Ceramic, Metal"
            />
          </div>
          <div>
            <Label htmlFor="size">Size / Dimensions</Label>
            <Input
              id="size"
              value={newProduct.size || ""}
              onChange={(e) => setNewProduct({ ...newProduct, size: e.target.value })}
              placeholder="e.g., Small, 10cm pot, 20x30cm"
            />
          </div>
          <div>
            <Label htmlFor="indoorOutdoorUse">Indoor or Outdoor Use</Label>
            <Select
              value={newProduct.indoorOutdoorUse || ""}
              onValueChange={(value: "Indoor" | "Outdoor" | "Both" | "") =>
                setNewProduct({ ...newProduct, indoorOutdoorUse: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select use" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Indoor">Indoor</SelectItem>
                <SelectItem value="Outdoor">Outdoor</SelectItem>
                <SelectItem value="Both">Both</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="sunlightWateringNeeds">Sunlight / Watering Needs</Label>
            <Textarea
              id="sunlightWateringNeeds"
              value={newProduct.sunlightWateringNeeds || ""}
              onChange={(e) => setNewProduct({ ...newProduct, sunlightWateringNeeds: e.target.value })}
              placeholder="e.g., Full sun, Water daily"
              rows={2}
            />
          </div>
        </div>
      )}

      {newProduct.category === "Tools" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="toolType">Tool Type</Label>
            <Select
              value={newProduct.toolType || ""}
              onValueChange={(value: "Power" | "Manual" | "") => setNewProduct({ ...newProduct, toolType: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select tool type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Power">Power</SelectItem>
                <SelectItem value="Manual">Manual</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="material">Material</Label>
            <Input
              id="material"
              value={newProduct.material || ""}
              onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })}
              placeholder="e.g., Steel, Plastic, Wood"
            />
          </div>
          <div>
            <Label>Compatible Accessories</Label>
            <div className="space-y-2">
              {(newProduct.compatibleAccessories || []).map((accessory, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={accessory}
                    onChange={(e) => updateArrayField("compatibleAccessories", index, e.target.value)}
                    placeholder={`Accessory ${index + 1}`}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeArrayField("compatibleAccessories", index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={() => addArrayField("compatibleAccessories")}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Accessory
              </Button>
            </div>
          </div>
          <div>
            <Label htmlFor="safetyInstructions">Safety Instructions</Label>
            <Textarea
              id="safetyInstructions"
              value={newProduct.safetyInstructions || ""}
              onChange={(e) => setNewProduct({ ...newProduct, safetyInstructions: e.target.value })}
              placeholder="Important safety guidelines"
              rows={2}
            />
          </div>
        </div>
      )}
    </div>
  )

  const renderStep11 = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
          11
        </div>
        <h3 className="text-lg font-semibold">Terms & Review</h3>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg space-y-4">
        <div className="flex items-start space-x-2">
          <Checkbox id="terms1" required />
          <Label htmlFor="terms1" className="text-sm">
            I confirm that all information is accurate and the product complies with platform policies.
          </Label>
        </div>

        <div className="flex items-start space-x-2">
          <Checkbox id="terms2" required />
          <Label htmlFor="terms2" className="text-sm">
            I agree to the platform's seller terms and conditions.
          </Label>
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">Product Summary</h4>
        <div className="text-sm text-blue-800 space-y-1">
          <p>
            <strong>Product:</strong> {newProduct.name || "Not specified"}
          </p>
          <p>
            <strong>Brand:</strong> {newProduct.brand || "Not specified"}
          </p>
          <p>
            <strong>Category:</strong> {newProduct.category}
          </p>
          <p>
            <strong>Price:</strong> ₹{newProduct.price || 0}
          </p>
          <p>
            <strong>Stock:</strong> {newProduct.stock || 0} units
          </p>
          <p>
            <strong>Condition:</strong> {newProduct.condition || "Not specified"}
          </p>
          <p>
            <strong>Images:</strong> {newProduct.images.length} uploaded
          </p>
        </div>
      </div>
    </div>
  )

  const totalSteps = 11
  const isLastStep = currentStep === totalSteps
  const isFirstStep = currentStep === 1

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 w-full sm:w-64 md:w-80"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} className="w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" /> Add Product
        </Button>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No products found</h3>
          <p className="text-gray-500 mt-1 mb-4">
            {products.length === 0 ? "Start by adding your first product" : "Try adjusting your search or filter"}
          </p>
          {products.length === 0 && (
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" /> Add Your First Product
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="relative h-48">
                <img
                  src={product.images?.[0] || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.stock < (product.details?.lowStockThreshold || 5) && (
                  <Badge className="absolute top-2 right-2 bg-amber-100 text-amber-800">
                    Low Stock: {product.stock}
                  </Badge>
                )}
                {product.isNew && <Badge className="absolute top-2 left-2 bg-green-100 text-green-800">New</Badge>}
                {product.isSale && <Badge className="absolute top-2 left-2 bg-red-100 text-red-800">Sale</Badge>}
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-gray-900 line-clamp-1">{product.name}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2 mt-1">{product.description}</p>
                    <div className="mt-2 flex items-center">
                      <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="ml-2 text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                      )}
                    </div>
                    <div className="mt-1 flex items-center text-sm">
                      <span className="text-gray-500">Stock: {product.stock}</span>
                      <span className="mx-2 text-gray-300">•</span>
                      <span className="text-gray-500">{product.category}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => openEditDialog(product)}
                  >
                    <Edit className="mr-1 h-4 w-4" /> Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                    onClick={() => openDeleteDialog(product)}
                  >
                    <Trash2 className="mr-1 h-4 w-4" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add Product Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
            <DialogDescription>Complete all steps to list your product professionally</DialogDescription>
          </DialogHeader>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>
                Step {currentStep} of {totalSteps}
              </span>
              <span>{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Content */}
          <div className="py-4">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
            {currentStep === 5 && renderStep5()}
            {currentStep === 6 && renderStep6()}
            {currentStep === 7 && renderStep7()}
            {currentStep === 8 && renderStep8()}
            {currentStep === 9 && renderStep9()}
            {currentStep === 10 && renderStep10()}
            {currentStep === 11 && renderStep11()}
          </div>

          <DialogFooter className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={isFirstStep}
            >
              Previous
            </Button>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>

              {isLastStep ? (
                <Button onClick={handleAddProduct}>
                  <Save className="mr-2 h-4 w-4" />
                  Add Product
                </Button>
              ) : (
                <Button onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 1))}>Next</Button>
              )}
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog - Simplified version */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>Update the details of your product</DialogDescription>
          </DialogHeader>
          {currentProduct && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="edit-name">Product Name*</Label>
                  <Input
                    id="edit-name"
                    value={currentProduct.name}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                    placeholder="Enter product name"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-price">Price (₹)*</Label>
                  <Input
                    id="edit-price"
                    type="number"
                    value={currentProduct.price || ""}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, price: Number.parseFloat(e.target.value) })}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-stock">Stock*</Label>
                  <Input
                    id="edit-stock"
                    type="number"
                    value={currentProduct.stock || ""}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, stock: Number.parseInt(e.target.value) })}
                    placeholder="0"
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="edit-description">Description*</Label>
                  <Textarea
                    id="edit-description"
                    value={currentProduct.description}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                    placeholder="Enter product description"
                    rows={3}
                  />
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditProduct}>
              <Save className="mr-2 h-4 w-4" /> Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Product Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Delete Product</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this product? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {currentProduct && (
            <div className="flex items-center space-x-4 py-4">
              <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
                <img
                  src={currentProduct.images?.[0] || "/placeholder.svg"}
                  alt={currentProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{currentProduct.name}</h4>
                <p className="text-sm text-gray-500">
                  ₹{currentProduct.price} • {currentProduct.category}
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteProduct}>
              <Trash2 className="mr-2 h-4 w-4" /> Delete Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
