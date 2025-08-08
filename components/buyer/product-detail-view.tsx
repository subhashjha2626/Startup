"use client"
import { Star, Heart, ShoppingCart, X, Truck, RefreshCw, Shield, Headphones, MapPin, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { useStore } from "../../context/store-context"
import type { Product } from "../../context/store-context"

interface ProductDetailViewProps {
  product: Product
  onClose: () => void
  onAddToCart: (product: Product) => void
  onToggleWishlist: (product: Product) => void
  isInWishlist: boolean
}

export default function ProductDetailView({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
}: ProductDetailViewProps) {
  const { getShopBySellerId } = useStore()
  const shop = getShopBySellerId(product.sellerId)

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8 bg-white rounded-lg shadow-lg">
      {/* Product Image Carousel */}
      <div className="relative">
        <Carousel className="w-full max-w-md mx-auto">
          <CarouselContent>
            {product.images.map((image, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex aspect-square items-center justify-center p-6">
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`${product.name} - Image ${index + 1}`}
                        className="object-contain w-full h-full max-h-[500px]"
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-2 right-2 md:-top-4 md:-right-4 bg-white rounded-full shadow-md"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Product Details */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
          {shop && (
            <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
              By <span className="font-semibold text-blue-600">{shop.name}</span>
              {shop.isVerified && <CheckCircle className="w-3 h-3 text-blue-500" />}
              <MapPin className="w-3 h-3 ml-2" /> {shop.location.city}
            </p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center">{renderStars(product.rating)}</div>
            <span className="text-gray-600 text-sm">({product.reviews} reviews)</span>
            {product.isNew && <Badge className="ml-2 bg-green-100 text-green-800">New</Badge>}
            {product.isSale && <Badge className="ml-2 bg-red-100 text-red-800">Sale</Badge>}
          </div>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-bold text-gray-900">₹{product.price}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-lg text-gray-500 line-through">₹{product.originalPrice}</span>
          )}
        </div>

        <p className="text-gray-700 leading-relaxed">{product.description}</p>

        <Separator />

        {/* Key Features */}
        {product.details?.keyFeatures && product.details.keyFeatures.length > 0 && (
          <div>
            <h3 className="font-semibold text-lg mb-2">Key Features</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {product.details.keyFeatures.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {/* General Details */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
          {product.details?.brand && (
            <div>
              <span className="font-semibold">Brand:</span> {product.details.brand}
            </div>
          )}
          {product.details?.manufacturer && (
            <div>
              <span className="font-semibold">Manufacturer:</span> {product.details.manufacturer}
            </div>
          )}
          {product.details?.condition && (
            <div>
              <span className="font-semibold">Condition:</span> {product.details.condition}
            </div>
          )}
          {product.details?.fulfillmentMethod && (
            <div>
              <span className="font-semibold">Fulfillment:</span> {product.details.fulfillmentMethod}
            </div>
          )}
          {product.stock !== undefined && (
            <div>
              <span className="font-semibold">Stock:</span> {product.stock} units
              {product.stock < (product.details?.lowStockThreshold || 5) && (
                <span className="ml-2 text-amber-600 font-medium">(Low Stock!)</span>
              )}
            </div>
          )}
          {product.details?.countryOfOrigin && (
            <div>
              <span className="font-semibold">Country of Origin:</span> {product.details.countryOfOrigin}
            </div>
          )}
          {product.details?.weight && (
            <div>
              <span className="font-semibold">Weight:</span> {product.details.weight} kg
            </div>
          )}
          {product.details?.dimensions && (
            <div>
              <span className="font-semibold">Dimensions:</span>{" "}
              {`${product.details.dimensions.length}x${product.details.dimensions.width}x${product.details.dimensions.height} cm`}
            </div>
          )}
        </div>

        {/* Category-Specific Details */}
        {product.category === "Electronics" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.modelNumber && (
              <div>
                <span className="font-semibold">Model:</span> {product.details.modelNumber}
              </div>
            )}
            {product.details?.powerSource && (
              <div>
                <span className="font-semibold">Power Source:</span> {product.details.powerSource}
              </div>
            )}
            {product.details?.batteryType && (
              <div>
                <span className="font-semibold">Battery:</span> {product.details.batteryType}{" "}
                {product.details.batteryQuantity && `x${product.details.batteryQuantity}`}
              </div>
            )}
            {product.details?.voltage && (
              <div>
                <span className="font-semibold">Voltage:</span> {product.details.voltage}
              </div>
            )}
            {product.details?.compatibility && (
              <div>
                <span className="font-semibold">Compatibility:</span> {product.details.compatibility}
              </div>
            )}
            {product.details?.warrantyPeriod && (
              <div>
                <span className="font-semibold">Warranty:</span> {product.details.warrantyPeriod}
              </div>
            )}
          </div>
        )}

        {product.category === "Clothing" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.gender && (
              <div>
                <span className="font-semibold">Gender:</span> {product.details.gender}
              </div>
            )}
            {product.details?.size && (
              <div>
                <span className="font-semibold">Size:</span> {product.details.size}
              </div>
            )}
            {product.details?.color && (
              <div>
                <span className="font-semibold">Color:</span> {product.details.color}
              </div>
            )}
            {product.details?.material && (
              <div>
                <span className="font-semibold">Material:</span> {product.details.material}
              </div>
            )}
            {product.details?.fitType && (
              <div>
                <span className="font-semibold">Fit Type:</span> {product.details.fitType}
              </div>
            )}
            {product.details?.clothingType && (
              <div>
                <span className="font-semibold">Clothing Type:</span> {product.details.clothingType}
              </div>
            )}
            {product.details?.careInstructions && (
              <div className="col-span-2">
                <span className="font-semibold">Care Instructions:</span> {product.details.careInstructions}
              </div>
            )}
          </div>
        )}

        {product.category === "Accessories" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.accessoryType && (
              <div>
                <span className="font-semibold">Type:</span> {product.details.accessoryType}
              </div>
            )}
            {product.details?.material && (
              <div>
                <span className="font-semibold">Material:</span> {product.details.material}
              </div>
            )}
            {product.details?.color && (
              <div>
                <span className="font-semibold">Color:</span> {product.details.color}
              </div>
            )}
            {product.details?.gender && (
              <div>
                <span className="font-semibold">Gender:</span> {product.details.gender}
              </div>
            )}
            {product.details?.size && (
              <div>
                <span className="font-semibold">Size:</span> {product.details.size}
              </div>
            )}
            {product.details?.styleOccasion && (
              <div>
                <span className="font-semibold">Style/Occasion:</span> {product.details.styleOccasion}
              </div>
            )}
          </div>
        )}

        {product.category === "Home" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.productTypeHome && (
              <div>
                <span className="font-semibold">Product Type:</span> {product.details.productTypeHome}
              </div>
            )}
            {product.details?.material && (
              <div>
                <span className="font-semibold">Material:</span> {product.details.material}
              </div>
            )}
            {product.details?.roomType && (
              <div>
                <span className="font-semibold">Room Type:</span> {product.details.roomType}
              </div>
            )}
            {product.details?.assemblyRequired !== undefined && (
              <div>
                <span className="font-semibold">Assembly Required:</span>{" "}
                {product.details.assemblyRequired ? "Yes" : "No"}
              </div>
            )}
            {product.details?.powerSourceHome && (
              <div>
                <span className="font-semibold">Power Source:</span> {product.details.powerSourceHome}
              </div>
            )}
          </div>
        )}

        {product.category === "Beauty" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.productTypeBeauty && (
              <div>
                <span className="font-semibold">Product Type:</span> {product.details.productTypeBeauty}
              </div>
            )}
            {product.details?.ingredients && (
              <div className="col-span-2">
                <span className="font-semibold">Ingredients:</span> {product.details.ingredients}
              </div>
            )}
            {product.details?.usageInstructions && (
              <div className="col-span-2">
                <span className="font-semibold">Usage Instructions:</span> {product.details.usageInstructions}
              </div>
            )}
            {product.details?.netWeightVolume && (
              <div>
                <span className="font-semibold">Net Weight/Volume:</span> {product.details.netWeightVolume}
              </div>
            )}
            {product.details?.expiryDate && (
              <div>
                <span className="font-semibold">Expiry Date:</span> {product.details.expiryDate}
              </div>
            )}
            {product.details?.dermatologicallyTested !== undefined && (
              <div>
                <span className="font-semibold">Dermatologically Tested:</span>{" "}
                {product.details.dermatologicallyTested ? "Yes" : "No"}
              </div>
            )}
          </div>
        )}

        {product.category === "Sports" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.sportType && (
              <div>
                <span className="font-semibold">Sport Type:</span> {product.details.sportType}
              </div>
            )}
            {product.details?.equipmentType && (
              <div>
                <span className="font-semibold">Equipment Type:</span> {product.details.equipmentType}
              </div>
            )}
            {product.details?.material && (
              <div>
                <span className="font-semibold">Material:</span> {product.details.material}
              </div>
            )}
            {product.details?.size && (
              <div>
                <span className="font-semibold">Size:</span> {product.details.size}
              </div>
            )}
            {product.details?.ageGroup && (
              <div>
                <span className="font-semibold">Age Group:</span> {product.details.ageGroup}
              </div>
            )}
          </div>
        )}

        {product.category === "Books" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.isbn && (
              <div>
                <span className="font-semibold">ISBN:</span> {product.details.isbn}
              </div>
            )}
            {product.details?.bookTitle && (
              <div>
                <span className="font-semibold">Book Title:</span> {product.details.bookTitle}
              </div>
            )}
            {product.details?.author && (
              <div>
                <span className="font-semibold">Author:</span> {product.details.author}
              </div>
            )}
            {product.details?.publisher && (
              <div>
                <span className="font-semibold">Publisher:</span> {product.details.publisher}
              </div>
            )}
            {product.details?.language && (
              <div>
                <span className="font-semibold">Language:</span> {product.details.language}
              </div>
            )}
            {product.details?.publicationDate && (
              <div>
                <span className="font-semibold">Publication Date:</span> {product.details.publicationDate}
              </div>
            )}
            {product.details?.format && (
              <div>
                <span className="font-semibold">Format:</span> {product.details.format}
              </div>
            )}
            {product.details?.numberOfPages && (
              <div>
                <span className="font-semibold">Pages:</span> {product.details.numberOfPages}
              </div>
            )}
            {product.details?.genre && (
              <div>
                <span className="font-semibold">Genre:</span> {product.details.genre}
              </div>
            )}
          </div>
        )}

        {product.category === "Toys" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.ageRange && (
              <div>
                <span className="font-semibold">Age Range:</span> {product.details.ageRange}
              </div>
            )}
            {product.details?.safetyWarnings && (
              <div className="col-span-2">
                <span className="font-semibold">Safety Warnings:</span> {product.details.safetyWarnings}
              </div>
            )}
            {product.details?.batteryRequired !== undefined && (
              <div>
                <span className="font-semibold">Battery Required:</span>{" "}
                {product.details.batteryRequired ? "Yes" : "No"}
              </div>
            )}
            {product.details?.material && (
              <div>
                <span className="font-semibold">Material:</span> {product.details.material}
              </div>
            )}
            {product.details?.educationalFeatures !== undefined && (
              <div>
                <span className="font-semibold">Educational Features:</span>{" "}
                {product.details.educationalFeatures ? "Yes" : "No"}
              </div>
            )}
            {product.details?.toyType && (
              <div>
                <span className="font-semibold">Toy Type:</span> {product.details.toyType}
              </div>
            )}
          </div>
        )}

        {product.category === "Automotive" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.vehicleCompatibility && (
              <div>
                <span className="font-semibold">Vehicle Compatibility:</span> {product.details.vehicleCompatibility}
              </div>
            )}
            {product.details?.partType && (
              <div>
                <span className="font-semibold">Part Type:</span> {product.details.partType}
              </div>
            )}
            {product.details?.material && (
              <div>
                <span className="font-semibold">Material:</span> {product.details.material}
              </div>
            )}
            {product.details?.installationInstructions && (
              <div className="col-span-2">
                <span className="font-semibold">Installation:</span> {product.details.installationInstructions}
              </div>
            )}
            {product.details?.voltageAutomotive && (
              <div>
                <span className="font-semibold">Voltage:</span> {product.details.voltageAutomotive}
              </div>
            )}
            {product.details?.oemNumber && (
              <div>
                <span className="font-semibold">OEM Number:</span> {product.details.oemNumber}
              </div>
            )}
          </div>
        )}

        {product.category === "Health" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.productTypeHealth && (
              <div>
                <span className="font-semibold">Product Type:</span> {product.details.productTypeHealth}
              </div>
            )}
            {product.details?.ingredients && (
              <div className="col-span-2">
                <span className="font-semibold">Ingredients:</span> {product.details.ingredients}
              </div>
            )}
            {product.details?.dosageUsageInstructions && (
              <div className="col-span-2">
                <span className="font-semibold">Usage:</span> {product.details.dosageUsageInstructions}
              </div>
            )}
            {product.details?.expiryDate && (
              <div>
                <span className="font-semibold">Expiry Date:</span> {product.details.expiryDate}
              </div>
            )}
            {product.details?.packagingType && (
              <div>
                <span className="font-semibold">Packaging Type:</span> {product.details.packagingType}
              </div>
            )}
            {product.details?.certification && (
              <div>
                <span className="font-semibold">Certification:</span> {product.details.certification}
              </div>
            )}
          </div>
        )}

        {product.category === "Garden" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.productTypeGarden && (
              <div>
                <span className="font-semibold">Product Type:</span> {product.details.productTypeGarden}
              </div>
            )}
            {product.details?.material && (
              <div>
                <span className="font-semibold">Material:</span> {product.details.material}
              </div>
            )}
            {product.details?.size && (
              <div>
                <span className="font-semibold">Size/Dimensions:</span> {product.details.size}
              </div>
            )}
            {product.details?.indoorOutdoorUse && (
              <div>
                <span className="font-semibold">Indoor/Outdoor Use:</span> {product.details.indoorOutdoorUse}
              </div>
            )}
            {product.details?.sunlightWateringNeeds && (
              <div className="col-span-2">
                <span className="font-semibold">Sunlight/Watering:</span> {product.details.sunlightWateringNeeds}
              </div>
            )}
          </div>
        )}

        {product.category === "Tools" && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
            {product.details?.toolType && (
              <div>
                <span className="font-semibold">Tool Type:</span> {product.details.toolType}
              </div>
            )}
            {product.details?.voltageTools && (
              <div>
                <span className="font-semibold">Voltage:</span> {product.details.voltageTools}
              </div>
            )}
            {product.details?.batteryTypeTools && (
              <div>
                <span className="font-semibold">Battery Type:</span> {product.details.batteryTypeTools}
              </div>
            )}
            {product.details?.material && (
              <div>
                <span className="font-semibold">Material:</span> {product.details.material}
              </div>
            )}
            {product.details?.compatibleAccessories && product.details.compatibleAccessories.length > 0 && (
              <div className="col-span-2">
                <span className="font-semibold">Compatible Accessories:</span>{" "}
                {product.details.compatibleAccessories.join(", ")}
              </div>
            )}
            {product.details?.safetyInstructions && (
              <div className="col-span-2">
                <span className="font-semibold">Safety Instructions:</span> {product.details.safetyInstructions}
              </div>
            )}
          </div>
        )}

        <div className="flex gap-4 mt-6">
          <Button onClick={() => onAddToCart(product)} className="flex-1">
            <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
          </Button>
          <Button variant="outline" onClick={() => onToggleWishlist(product)} className="flex-1">
            <Heart className={`w-4 h-4 mr-2 ${isInWishlist ? "fill-red-500 text-red-500" : ""}`} />
            {isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
          </Button>
        </div>

        <Separator />

        {/* Service Guarantees */}
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-blue-500" />
            <span>Fast Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-purple-500" />
            <span>Easy Returns</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-500" />
            <span>Secure Payments</span>
          </div>
          <div className="flex items-center gap-2">
            <Headphones className="w-5 h-5 text-orange-500" />
            <span>24/7 Support</span>
          </div>
        </div>
      </div>
    </div>
  )
}
