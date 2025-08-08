"use client"

import { useState, useEffect } from "react"
import {
  Search,
  ShoppingCart,
  Star,
  Heart,
  Menu,
  X,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  User,
  ChevronDown,
  ArrowLeft,
  CreditCard,
  MapPin,
  Truck,
  Shield,
  Headphones,
  RefreshCw,
  Smartphone,
  Laptop,
  Camera,
  Watch,
  Sofa,
  Lightbulb,
  Coffee,
  Shirt,
  ShoppingBag,
  Store,
  CheckCircle,
  Calendar,
  Package,
  Users,
  Navigation,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "../../context/auth-context"
import { useStore, type Product } from "../../context/store-context"
import { useToast } from "@/components/ui/use-toast"
import ProductDetailView from "./product-detail-view"

const collections = [
  {
    id: "summer-essentials",
    name: "Summer Essentials",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop&crop=center",
    itemCount: 24,
    description: "Beat the heat with our curated summer collection",
    gradient: "from-orange-400 to-pink-500",
    icon: "☀️",
    theme: "summer",
    category: "Clothing",
  },
  {
    id: "tech-gadgets",
    name: "Tech Gadgets",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=400&fit=crop&crop=center",
    itemCount: 18,
    description: "Latest technology for modern living",
    gradient: "from-blue-500 to-purple-600",
    icon: "📱",
    theme: "tech",
    category: "Electronics",
  },
  {
    id: "home-living",
    name: "Home & Living",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop&crop=center",
    itemCount: 32,
    description: "Transform your space into a sanctuary",
    gradient: "from-green-400 to-blue-500",
    icon: "🏠",
    theme: "home",
    category: "Home",
  },
  {
    id: "fashion-forward",
    name: "Fashion Forward",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop&crop=center",
    itemCount: 45,
    description: "Stay ahead with trending fashion pieces",
    gradient: "from-purple-500 to-pink-500",
    icon: "👗",
    theme: "fashion",
    category: "Clothing",
  },
]

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face",
    rating: 5,
    text: "Amazing quality products and super fast delivery. I'm a customer for life!",
  },
  {
    id: 2,
    name: "Mike Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face",
    rating: 5,
    text: "The customer service is outstanding. They really care about their customers.",
  },
  {
    id: 3,
    name: "Emily Davis",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face",
    rating: 5,
    text: "Best shopping experience I've had online. Highly recommend!",
  },
]

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free shipping on orders over ₹999",
    color: "text-blue-500",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "100% secure payment processing",
    color: "text-green-500",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "30-day hassle-free returns",
    color: "text-purple-500",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer support",
    color: "text-orange-500",
  },
]

const brands = [
  { name: "Apple", logo: "🍎" },
  { name: "Samsung", logo: "📱" },
  { name: "Nike", logo: "✓" },
  { name: "Adidas", logo: "⚡" },
  { name: "Sony", logo: "🎵" },
  { name: "LG", logo: "📺" },
]

const blogPosts = [
  {
    id: 1,
    title: "Top 10 Tech Trends for 2024",
    excerpt: "Discover the latest technology trends that will shape the future...",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop",
    date: "Dec 15, 2024",
    category: "Technology",
  },
  {
    id: 2,
    title: "Summer Fashion Guide",
    excerpt: "Stay stylish and comfortable with our summer fashion tips...",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=200&fit=crop",
    date: "Dec 12, 2024",
    category: "Fashion",
  },
  {
    id: 3,
    title: "Home Decor Ideas",
    excerpt: "Transform your living space with these amazing decor ideas...",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
    date: "Dec 10, 2024",
    category: "Home",
  },
]

export default function BuyerApp() {
  const { logout, currentUser } = useAuth()
  const {
    products,
    cartItems,
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    clearCart,
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    createOrder,
    getBuyerOrders,
    shops,
    getShopById,
    getShopBySellerId,
    getShopProducts,
  } = useStore()
  const { toast } = useToast()

  const [currentPage, setCurrentPage] = useState("home")
  const [currentShopId, setCurrentShopId] = useState<string | null>(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isWishlistOpen, setIsWishlistOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isOrdersOpen, setIsOrdersOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [email, setEmail] = useState("")
  const [sortBy, setSortBy] = useState("featured")
  const [priceRange, setPriceRange] = useState("all")
  const [visibleProducts, setVisibleProducts] = useState(6)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isProductDetailOpen, setIsProductDetailOpen] = useState(false)
  const [locationPermissionDenied, setLocationPermissionDenied] = useState(false)
  const [isLoadingLocation, setIsLoadingLocation] = useState(true)

  const [checkoutData, setCheckoutData] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    paymentMethod: "COD" as "COD" | "card" | "upi",
  })

  const categories = ["All", "Electronics", "Clothing", "Accessories", "Home", "Beauty", "Sports", "Books", "Toys"]
  const orders = getBuyerOrders(currentUser?.id || "")

  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  // Set the maximum distance to 30km as requested
  const MAX_DISTANCE_KM = 30

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const isInWishlist = (productId: string) => {
    return wishlistItems.some((item) => item.id === productId)
  }

  const toggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      toast({
        title: "Removed from wishlist",
        description: `${product.name} has been removed from your wishlist`,
      })
    } else {
      addToWishlist(product)
      toast({
        title: "Added to wishlist",
        description: `${product.name} has been added to your wishlist`,
      })
    }
  }

  const handleAddToCart = (product: Product) => {
    addToCart(product)
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart`,
    })
  }

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add some items to your cart before checkout",
        variant: "destructive",
      })
      return
    }
    setIsCheckoutOpen(true)
  }

  const handlePlaceOrder = () => {
    if (
      !checkoutData.name ||
      !checkoutData.phone ||
      !checkoutData.street ||
      !checkoutData.city ||
      !checkoutData.state ||
      !checkoutData.zip
    ) {
      toast({
        title: "Missing information",
        description: "Please fill all required fields",
        variant: "destructive",
      })
      return
    }

    const order = createOrder({
      userId: currentUser?.id || "",
      items: cartItems,
      address: {
        name: checkoutData.name,
        street: checkoutData.street,
        city: checkoutData.city,
        state: checkoutData.state,
        zip: checkoutData.zip,
        phone: checkoutData.phone,
      },
      paymentMethod: checkoutData.paymentMethod,
    })

    clearCart()
    setIsCheckoutOpen(false)

    toast({
      title: "Order placed successfully!",
      description: `Your order #${order.id.slice(-6)} has been placed`,
    })
  }

  const handleLogout = () => {
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    })
    logout()
  }

  // Improved Haversine formula for accurate distance calculation
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371 // Radius of the Earth in kilometers
    const dLat = toRadians(lat2 - lat1)
    const dLng = toRadians(lng2 - lng1)

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    const distance = R * c

    return Math.round(distance * 100) / 100 // Round to 2 decimal places
  }

  const toRadians = (degrees: number): number => {
    return degrees * (Math.PI / 180)
  }

  // Get nearby shops based on user location with improved filtering
  const getNearbyShops = () => {
    if (!userLocation) {
      console.log("No user location available")
      return []
    }

    console.log("=== NEARBY SHOPS CALCULATION ===")
    console.log("User location:", userLocation)
    console.log("Total shops in system:", shops.length)
    console.log("Max distance:", MAX_DISTANCE_KM, "km")

    const shopsWithDistance = shops
      .map((shop) => {
        const distance = calculateDistance(
          userLocation.lat,
          userLocation.lng,
          shop.location.coordinates.lat,
          shop.location.coordinates.lng,
        )

        console.log(`Shop: ${shop.name}`)
        console.log(`  Location: ${shop.location.coordinates.lat}, ${shop.location.coordinates.lng}`)
        console.log(`  Distance: ${distance}km`)
        console.log(`  Within range: ${distance <= MAX_DISTANCE_KM}`)

        return {
          ...shop,
          distance,
        }
      })
      .filter((shop) => {
        const isWithinRange = shop.distance <= MAX_DISTANCE_KM
        console.log(`${shop.name} - Distance: ${shop.distance}km, Within range: ${isWithinRange}`)
        return isWithinRange
      })
      .sort((a, b) => a.distance - b.distance)

    console.log("Nearby shops found:", shopsWithDistance.length)
    console.log(
      "Nearby shops:",
      shopsWithDistance.map((s) => ({ name: s.name, distance: s.distance })),
    )
    console.log("=== END NEARBY SHOPS CALCULATION ===")

    return shopsWithDistance
  }

  // Get products from nearby shops only
  const getLocationBasedProducts = () => {
    if (!userLocation) {
      console.log("No user location for products")
      return []
    }

    const nearbyShops = getNearbyShops()
    const nearbyShopIds = nearbyShops.map((shop) => shop.sellerId)

    console.log("=== LOCATION BASED PRODUCTS ===")
    console.log("Nearby shop seller IDs:", nearbyShopIds)
    console.log("Total products in system:", products.length)

    const locationBasedProducts = products.filter((product) => {
      const isFromNearbyShop = nearbyShopIds.includes(product.sellerId)
      console.log(`Product: ${product.name}, Seller: ${product.sellerId}, From nearby shop: ${isFromNearbyShop}`)
      return isFromNearbyShop
    })

    console.log("Location-based products found:", locationBasedProducts.length)
    console.log("=== END LOCATION BASED PRODUCTS ===")

    return locationBasedProducts
  }

  const getFilteredProducts = (productList: Product[]) => {
    let filtered = productList.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      default:
        // Keep original order for "featured"
        break
    }

    // Filter by price range
    if (priceRange !== "all") {
      switch (priceRange) {
        case "under-4000":
          filtered = filtered.filter((p) => p.price < 4000)
          break
        case "4000-8000":
          filtered = filtered.filter((p) => p.price >= 4000 && p.price <= 8000)
          break
        case "8000-16000":
          filtered = filtered.filter((p) => p.price >= 8000 && p.price <= 16000)
          break
        case "over-16000":
          filtered = filtered.filter((p) => p.price > 16000)
          break
      }
    }

    return filtered
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  // Enhanced location detection with better error handling
  const getUserLocation = () => {
    setIsLoadingLocation(true)
    setLocationPermissionDenied(false)

    console.log("=== GETTING USER LOCATION ===")

    if (!navigator.geolocation) {
      console.log("Geolocation not supported")
      setIsLoadingLocation(false)
      setLocationPermissionDenied(true)
      toast({
        title: "Location not supported",
        description: "Your browser doesn't support location services",
        variant: "destructive",
      })
      return
    }

    const options = {
      enableHighAccuracy: true,
      timeout: 15000, // 15 seconds timeout
      maximumAge: 0, // Don't use cached location
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        }

        console.log("Location detected:", newLocation)
        console.log("Location accuracy:", position.coords.accuracy, "meters")

        setUserLocation(newLocation)
        setIsLoadingLocation(false)

        toast({
          title: "Location detected",
          description: `Lat: ${newLocation.lat.toFixed(6)}, Lng: ${newLocation.lng.toFixed(6)}`,
        })

        // Log shops and distances after location is set
        setTimeout(() => {
          console.log("=== SHOPS ANALYSIS ===")
          shops.forEach((shop) => {
            const distance = calculateDistance(
              newLocation.lat,
              newLocation.lng,
              shop.location.coordinates.lat,
              shop.location.coordinates.lng,
            )
            console.log(`${shop.name}: ${distance}km away`)
          })
          console.log("=== END SHOPS ANALYSIS ===")
        }, 1000)
      },
      (error) => {
        console.error("Geolocation error:", error)
        setIsLoadingLocation(false)
        setLocationPermissionDenied(true)

        let errorMessage = "Unable to get your location"
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access denied. Please enable location permissions and try again."
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information unavailable. Please check your GPS settings."
            break
          case error.TIMEOUT:
            errorMessage = "Location request timed out. Please try again."
            break
        }

        toast({
          title: "Location Error",
          description: errorMessage,
          variant: "destructive",
        })
      },
      options,
    )
  }

  // Get location on component mount
  useEffect(() => {
    getUserLocation()
  }, [])

  // Debug function to log all location and shop data
  const debugLocationInfo = () => {
    console.log("=== COMPLETE DEBUG INFO ===")
    console.log("User Location:", userLocation)
    console.log("User ID:", currentUser?.id)
    console.log("Total Shops:", shops.length)

    shops.forEach((shop, index) => {
      console.log(`Shop ${index + 1}:`, {
        id: shop.id,
        name: shop.name,
        sellerId: shop.sellerId,
        coordinates: shop.location.coordinates,
        address: shop.location.address,
        city: shop.location.city,
      })
    })

    if (userLocation) {
      console.log("Distance calculations:")
      shops.forEach((shop) => {
        const distance = calculateDistance(
          userLocation.lat,
          userLocation.lng,
          shop.location.coordinates.lat,
          shop.location.coordinates.lng,
        )
        console.log(`${shop.name}: ${distance}km (within ${MAX_DISTANCE_KM}km: ${distance <= MAX_DISTANCE_KM})`)
      })

      const nearbyShops = getNearbyShops()
      console.log(
        "Nearby shops:",
        nearbyShops.map((s) => ({ name: s.name, distance: s.distance })),
      )

      const locationProducts = getLocationBasedProducts()
      console.log("Location-based products:", locationProducts.length)
    }

    console.log("=== END COMPLETE DEBUG INFO ===")
  }

  const renderLocationAlert = () => {
    if (isLoadingLocation) {
      return (
        <Alert className="mb-6">
          <Navigation className="h-4 w-4 animate-spin" />
          <AlertDescription>Getting your location to show nearby shops and products...</AlertDescription>
        </Alert>
      )
    }

    if (locationPermissionDenied || !userLocation) {
      return (
        <Alert className="mb-6 border-orange-200 bg-orange-50">
          <AlertCircle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            Location access is required to show nearby shops and products within {MAX_DISTANCE_KM}km.
            <Button variant="link" className="p-0 h-auto text-orange-600 underline ml-1" onClick={getUserLocation}>
              Enable Location
            </Button>
          </AlertDescription>
        </Alert>
      )
    }

    const nearbyShopsCount = getNearbyShops().length
    return (
      <Alert className="mb-6 border-green-200 bg-green-50">
        <CheckCircle className="h-4 w-4 text-green-600" />
        <AlertDescription className="text-green-800">
          Location detected! Showing {nearbyShopsCount} shops within {MAX_DISTANCE_KM}km of your location.
          <Button variant="link" className="p-0 h-auto text-green-600 underline ml-1" onClick={debugLocationInfo}>
            Debug Info
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  const renderHeader = () => (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <button
              onClick={() => {
                setCurrentPage("home")
                setCurrentShopId(null)
              }}
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform"
            >
              ShopFlow
            </button>
            <nav className="hidden lg:flex space-x-6">
              <button
                onClick={() => {
                  setCurrentPage("home")
                  setCurrentShopId(null)
                }}
                className={`text-gray-700 hover:text-blue-600 transition-colors font-medium ${
                  currentPage === "home" && !currentShopId ? "text-blue-600" : ""
                }`}
              >
                Home
              </button>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  Collections <ChevronDown className="w-4 h-4 ml-1" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  {collections.map((collection) => (
                    <DropdownMenuItem
                      key={collection.id}
                      onClick={() => {
                        setCurrentPage(collection.id)
                        setCurrentShopId(null)
                      }}
                      className="cursor-pointer"
                    >
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          <span>{collection.icon}</span>
                          {collection.name}
                        </div>
                        <div className="text-sm text-gray-500">{collection.itemCount} items</div>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  Nearby Shops <ChevronDown className="w-4 h-4 ml-1" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  {getNearbyShops()
                    .slice(0, 5)
                    .map((shop) => (
                      <DropdownMenuItem
                        key={shop.id}
                        onClick={() => {
                          setCurrentPage("shop")
                          setCurrentShopId(shop.id)
                        }}
                        className="cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={shop.logo || "/placeholder.svg"}
                            alt={shop.name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div>
                            <div className="font-medium flex items-center gap-1">
                              {shop.name}
                              {shop.isVerified && <CheckCircle className="w-3 h-3 text-blue-500" />}
                            </div>
                            <div className="text-sm text-gray-500">{shop.distance?.toFixed(1)} km away</div>
                          </div>
                        </div>
                      </DropdownMenuItem>
                    ))}
                  {getNearbyShops().length === 0 && (
                    <DropdownMenuItem disabled>
                      <div className="text-gray-500">No nearby shops found</div>
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                About
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Contact
              </a>
            </nav>
          </div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10 rounded-full border-2 border-gray-200 focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <User className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>My Account</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsOrdersOpen(true)}>Order History</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Wishlist Button */}
            <Button variant="ghost" size="icon" onClick={() => setIsWishlistOpen(true)} className="relative">
              <Heart className={`w-5 h-5 ${wishlistItems.length > 0 ? "fill-red-500 text-red-500" : ""}`} />
              {wishlistItems.length > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {wishlistItems.length}
                </Badge>
              )}
            </Button>

            {/* Cart Button */}
            <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(true)} className="relative">
              <ShoppingCart className="w-5 h-5" />
              {getTotalItems() > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {getTotalItems()}
                </Badge>
              )}
            </Button>

            {/* Location Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={getUserLocation}
              className="relative"
              title="Update Location"
              disabled={isLoadingLocation}
            >
              <MapPin
                className={`w-5 h-5 ${
                  isLoadingLocation
                    ? "animate-pulse text-orange-600"
                    : userLocation
                      ? "text-green-600"
                      : "text-gray-600"
                }`}
              />
            </Button>

            {/* Mobile Menu */}
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 rounded-full border-2 border-gray-200 focus:border-blue-500 transition-colors"
            />
          </div>
        </div>
      </div>
    </header>
  )

  const renderProductCard = (product: Product) => (
    <Card
      key={product.id}
      className="group overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.images?.[0] || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.isNew && <Badge className="absolute top-3 left-3 bg-green-500 hover:bg-green-500">New</Badge>}
        {product.isSale && <Badge className="absolute top-3 left-3 bg-red-500 hover:bg-red-500">Sale</Badge>}
        <Button
          size="icon"
          variant="secondary"
          onClick={() => toggleWishlist(product)}
          className={`absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full ${
            isInWishlist(product.id) ? "bg-red-100 text-red-500" : ""
          }`}
        >
          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
        </Button>
      </div>
      <CardContent className="p-6">
        <h4 className="font-semibold text-lg mb-2 text-gray-800 line-clamp-2">{product.name}</h4>
        {product.description && <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">{renderStars(product.rating)}</div>
          <span className="text-sm text-gray-500">({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-800">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => handleAddToCart(product)}
            className="flex-1 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            Quick Add
          </Button>
          <Button
            onClick={() => {
              setSelectedProduct(product)
              setIsProductDetailOpen(true)
            }}
            variant="outline"
            className="px-4 rounded-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
          >
            View
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  const renderShopCard = (shop: any) => {
    return (
      <Card
        key={shop.id}
        className="group overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
      >
        <div className="relative overflow-hidden h-32">
          <img
            src={shop.banner || "/placeholder.svg"}
            alt={shop.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <Badge className="absolute top-3 right-3 bg-white/90 text-gray-900">{shop.distance?.toFixed(1)} km</Badge>
          <div className="absolute bottom-4 left-4 flex items-center gap-3">
            <img
              src={shop.logo || "/placeholder.svg"}
              alt={shop.name}
              className="w-12 h-12 rounded-full border-4 border-white object-cover"
            />
            <div className="text-white">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-lg">{shop.name}</h4>
                {shop.isVerified && <CheckCircle className="w-4 h-4 text-blue-400" />}
              </div>
              <div className="flex items-center gap-2 text-sm opacity-90">
                <div className="flex items-center">{renderStars(shop.rating)}</div>
                <span>({shop.totalOrders} orders)</span>
              </div>
            </div>
          </div>
        </div>
        <CardContent className="p-6">
          <p className="text-gray-600 mb-4 line-clamp-2">{shop.description}</p>
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <Package className="w-4 h-4" />
              <span>{shop.totalProducts} Products</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{shop.location.city}</span>
            </div>
          </div>
          <Button
            onClick={() => {
              setCurrentPage("shop")
              setCurrentShopId(shop.id)
            }}
            className="w-full rounded-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
          >
            <Store className="w-4 h-4 mr-2" />
            Visit Store
          </Button>
        </CardContent>
      </Card>
    )
  }

  const renderFooter = () => (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              ShopFlow
            </h4>
            <p className="text-gray-400 mb-6">
              Your premium destination for quality products and exceptional shopping experience.
            </p>
            <div className="flex space-x-4">
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Shop</h5>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button
                  onClick={() => {
                    setCurrentPage("home")
                    setCurrentShopId(null)
                  }}
                  className="hover:text-white transition-colors"
                >
                  All Products
                </button>
              </li>
              {collections.map((collection) => (
                <li key={collection.id}>
                  <button
                    onClick={() => {
                      setCurrentPage(collection.id)
                      setCurrentShopId(null)
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {collection.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Support</h5>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Returns
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Company</h5>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 ShopFlow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )

  const renderShopPage = () => {
    if (!currentShopId) return null

    const shop = getShopById(currentShopId)
    if (!shop) return null

    const shopProducts = getShopProducts(currentShopId)
    const filteredProducts = getFilteredProducts(shopProducts)

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {renderHeader()}

        {/* Shop Hero */}
        <section className="relative overflow-hidden">
          <div className="relative h-64 md:h-80">
            <img src={shop.banner || "/placeholder.svg"} alt={shop.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="container mx-auto">
              <Button
                variant="ghost"
                onClick={() => {
                  setCurrentPage("home")
                  setCurrentShopId(null)
                }}
                className="text-white hover:bg-white/20 mb-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
              <div className="flex items-start gap-6">
                <img
                  src={shop.logo || "/placeholder.svg"}
                  alt={shop.name}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-white object-cover"
                />
                <div className="text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl md:text-4xl font-bold">{shop.name}</h1>
                    {shop.isVerified && <CheckCircle className="w-6 h-6 text-blue-400" />}
                  </div>
                  <p className="text-lg opacity-90 mb-4">{shop.description}</p>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">{renderStars(shop.rating)}</div>
                      <span>{shop.rating} Rating</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      <span>{shop.totalProducts} Products</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{shop.totalOrders} Orders</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>Since {new Date(shop.joinedDate).getFullYear()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shop Stats */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-blue-600 mb-2">{shop.totalProducts}</div>
                <p className="text-gray-600">Total Products</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-green-600 mb-2">{shop.totalOrders}</div>
                <p className="text-gray-600">Orders Completed</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-purple-600 mb-2">{shop.rating}</div>
                <p className="text-gray-600">Average Rating</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-orange-600 mb-2">
                  {new Date().getFullYear() - new Date(shop.joinedDate).getFullYear()}+
                </div>
                <p className="text-gray-600">Years Experience</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Shop Categories */}
        <section className="container mx-auto px-4 py-8">
          <h3 className="text-2xl font-bold mb-6">Shop Categories</h3>
          <div className="flex gap-2 flex-wrap">
            {shop.categories.map((category) => (
              <Badge key={category} variant="outline" className="px-4 py-2 text-sm">
                {category}
              </Badge>
            ))}
          </div>
        </section>

        {/* Products */}
        <section className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold">Shop Products ({filteredProducts.length})</h3>
            <div className="flex gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border rounded-lg"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <Store className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
              <p className="text-gray-500">This shop doesn't have any products matching your criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(renderProductCard)}
            </div>
          )}
        </section>

        {/* Related Shops */}
        <section className="container mx-auto px-4 py-16">
          <h3 className="text-3xl font-bold text-center mb-12">Other Nearby Shops</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getNearbyShops()
              .filter((s) => s.id !== currentShopId)
              .slice(0, 3)
              .map(renderShopCard)}
          </div>
        </section>

        {renderFooter()}
      </div>
    )
  }

  const renderCollectionPage = (collectionId: string) => {
    const collection = collections.find((c) => c.id === collectionId)
    if (!collection) return null

    // Filter products by collection category AND location
    const locationBasedProducts = getLocationBasedProducts()
    const collectionProducts = locationBasedProducts.filter((product) => product.category === collection.category)
    const filteredProducts = getFilteredProducts(collectionProducts)

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {renderHeader()}

        {renderLocationAlert()}

        {/* Collection Hero */}
        <section className={`relative overflow-hidden bg-gradient-to-r ${collection.gradient}`}>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative container mx-auto px-4 py-20">
            <div className="flex items-center mb-4">
              <Button
                variant="ghost"
                onClick={() => {
                  setCurrentPage("home")
                  setCurrentShopId(null)
                }}
                className="text-white hover:bg-white/20 mr-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </div>
            <div className="max-w-3xl text-white">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl">{collection.icon}</span>
                <div>
                  <h1 className="text-4xl md:text-6xl font-bold">{collection.name}</h1>
                  <p className="text-xl opacity-90 mt-2">{collection.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-lg">
                <span>{filteredProducts.length} Nearby Products</span>
                <span>•</span>
                <span>Free Shipping</span>
                <span>•</span>
                <span>Easy Returns</span>
              </div>
            </div>
          </div>
        </section>

        {/* Collection-specific content */}
        {collectionId === "summer-essentials" && (
          <section className="container mx-auto px-4 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card className="bg-gradient-to-r from-orange-100 to-pink-100 border-0">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🌞</div>
                  <h3 className="font-bold text-lg mb-2">Summer Sale</h3>
                  <p className="text-gray-600">Up to 50% off on summer essentials</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-blue-100 to-cyan-100 border-0">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🏖️</div>
                  <h3 className="font-bold text-lg mb-2">Beach Ready</h3>
                  <p className="text-gray-600">Complete beach outfit collections</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-green-100 to-teal-100 border-0">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🌴</div>
                  <h3 className="font-bold text-lg mb-2">Tropical Vibes</h3>
                  <p className="text-gray-600">Bring vacation vibes to your wardrobe</p>
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        {collectionId === "tech-gadgets" && (
          <section className="container mx-auto px-4 py-16">
            <h3 className="text-3xl font-bold text-center mb-12">Shop by Category</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {[
                { icon: Smartphone, name: "Smartphones", count: "25+" },
                { icon: Laptop, name: "Laptops", count: "15+" },
                { icon: Camera, name: "Cameras", count: "12+" },
                { icon: Watch, name: "Smartwatches", count: "18+" },
              ].map((category, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <category.icon className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                    <h4 className="font-semibold mb-2">{category.name}</h4>
                    <p className="text-gray-500 text-sm">{category.count} products</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {collectionId === "home-living" && (
          <section className="container mx-auto px-4 py-16">
            <h3 className="text-3xl font-bold text-center mb-12">Transform Your Space</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: Sofa,
                  title: "Living Room",
                  description: "Comfortable furniture for relaxation",
                  image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
                },
                {
                  icon: Coffee,
                  title: "Kitchen & Dining",
                  description: "Essential items for cooking and dining",
                  image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
                },
                {
                  icon: Lightbulb,
                  title: "Lighting",
                  description: "Beautiful lighting solutions",
                  image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=300&fit=crop",
                },
              ].map((room, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative h-48">
                    <img
                      src={room.image || "/placeholder.svg"}
                      alt={room.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <room.icon className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h4 className="font-bold text-lg mb-2">{room.title}</h4>
                    <p className="text-gray-600">{room.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {collectionId === "fashion-forward" && (
          <section className="container mx-auto px-4 py-16">
            <h3 className="text-3xl font-bold text-center mb-12">Latest Fashion Trends</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-gradient-to-r from-purple-100 to-pink-100 border-0">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <Shirt className="w-8 h-8 text-purple-600" />
                    <h4 className="font-bold text-xl">Trending Now</h4>
                  </div>
                  <p className="text-gray-700 mb-4">
                    Discover the latest fashion trends that are taking the world by storm.
                  </p>
                  <Button className="bg-purple-600 hover:bg-purple-700">Explore Trends</Button>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-pink-100 to-rose-100 border-0">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <ShoppingBag className="w-8 h-8 text-pink-600" />
                    <h4 className="font-bold text-xl">Style Guide</h4>
                  </div>
                  <p className="text-gray-700 mb-4">Get personalized style recommendations from our fashion experts.</p>
                  <Button className="bg-pink-600 hover:bg-pink-700">Get Styled</Button>
                </CardContent>
              </Card>
            </div>
          </section>
        )}

        {/* Products Grid */}
        <section className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold">Nearby Products ({filteredProducts.length})</h3>
            <div className="flex gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border rounded-lg"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>

          {!userLocation ? (
            <div className="text-center py-16">
              <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Location Required</h3>
              <p className="text-gray-500 mb-4">Enable location access to see nearby products</p>
              <Button onClick={getUserLocation} className="bg-blue-600 hover:bg-blue-700">
                <Navigation className="w-4 h-4 mr-2" />
                Enable Location
              </Button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <Store className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No nearby products found</h3>
              <p className="text-gray-500">Try expanding your search radius or check back later</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(renderProductCard)}
            </div>
          )}
        </section>

        {renderFooter()}
      </div>
    )
  }

  const renderHomePage = () => {
    const nearbyShops = getNearbyShops()
    const locationBasedProducts = getLocationBasedProducts()
    const filteredProducts = getFilteredProducts(locationBasedProducts)

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {renderHeader()}

        {renderLocationAlert()}

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative container mx-auto px-4 py-20 md:py-32">
            <div className="max-w-3xl text-white">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
                Discover Nearby
                <span className="block text-2xl md:text-4xl font-normal mt-2">Premium Products</span>
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Shop from local stores around you. Fresh products, fast delivery!
              </p>
              {userLocation && (
                <div className="flex items-center gap-2 mb-6 text-lg">
                  <MapPin className="w-5 h-5 text-green-400" />
                  <span>
                    Showing {nearbyShops.length} shops within {MAX_DISTANCE_KM}km
                  </span>
                </div>
              )}
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="bg-white text-gray-900 hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                  onClick={() => !userLocation && getUserLocation()}
                >
                  {userLocation ? "Shop Now" : "Enable Location & Shop"}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/20 text-white border-white hover:bg-white/30"
                  onClick={debugLocationInfo}
                >
                  Debug Info
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className={`w-12 h-12 mx-auto mb-4 ${feature.color}`} />
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1 md:hidden">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 rounded-full border-2 border-gray-200 focus:border-blue-500 transition-colors"
                />
              </div>
              <div className="flex gap-2 flex-wrap justify-center">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className="rounded-full transition-all duration-300"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid with Pagination */}
        <section className="container mx-auto px-4 py-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
            {userLocation ? "Nearby Products" : "Featured Products"}
          </h3>

          {!userLocation ? (
            <div className="text-center py-16">
              <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Location Required</h3>
              <p className="text-gray-500 mb-4">Enable location access to see nearby products and shops</p>
              <Button onClick={getUserLocation} className="bg-blue-600 hover:bg-blue-700">
                <Navigation className="w-4 h-4 mr-2" />
                Enable Location
              </Button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <Store className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No nearby products found</h3>
              <p className="text-gray-500">No shops found within {MAX_DISTANCE_KM}km of your location</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.slice(0, visibleProducts).map(renderProductCard)}
              </div>
              {visibleProducts < filteredProducts.length && (
                <div className="text-center mt-12">
                  <Button
                    onClick={() => setVisibleProducts((prev) => prev + 6)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-3 rounded-full"
                  >
                    Load More Products
                  </Button>
                </div>
              )}
            </>
          )}
        </section>

        {/* Collections Section */}
        <section className="container mx-auto px-4 py-16">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Shop by Collection</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((collection) => (
              <Card
                key={collection.id}
                className="group overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
                onClick={() => {
                  setCurrentPage(collection.id)
                  setCurrentShopId(null)
                }}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${collection.gradient} opacity-80`}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">{collection.icon}</div>
                      <h4 className="font-bold text-xl">{collection.name}</h4>
                      <p className="text-sm opacity-90">{collection.itemCount} items</p>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600 text-center">{collection.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Popular Shops Section */}
        <section className="container mx-auto px-4 py-16">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
            {userLocation ? "Nearby Shops" : "Popular Shops"}
          </h3>

          {!userLocation ? (
            <div className="text-center py-16">
              <Store className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Location Required</h3>
              <p className="text-gray-500 mb-4">Enable location access to see nearby shops</p>
              <Button onClick={getUserLocation} className="bg-blue-600 hover:bg-blue-700">
                <Navigation className="w-4 h-4 mr-2" />
                Enable Location
              </Button>
            </div>
          ) : nearbyShops.length === 0 ? (
            <div className="text-center py-16">
              <Store className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No nearby shops found</h3>
              <p className="text-gray-500">No shops found within {MAX_DISTANCE_KM}km of your location</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{nearbyShops.slice(0, 6).map(renderShopCard)}</div>
          )}
        </section>

        {/* Newsletter Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">Stay Updated</h3>
            <p className="text-xl text-white/90 mb-8">Get the latest deals and new arrivals in your inbox</p>
            <div className="max-w-md mx-auto flex gap-4">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-12 rounded-full"
              />
              <Button className="bg-white text-gray-900 hover:bg-gray-100 px-8 rounded-full">Subscribe</Button>
            </div>
          </div>
        </section>

        {renderFooter()}
      </div>
    )
  }

  // Cart Dialog
  const renderCartDialog = () => (
    <Dialog open={isCartOpen} onOpenChange={setIsCartOpen}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Shopping Cart ({getTotalItems()} items)
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            <>
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
                  <img
                    src={item.images?.[0] || "/placeholder.svg"}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-gray-600">₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateCartItemQuantity(item.id, Math.max(0, item.quantity - 1))}
                    >
                      -
                    </Button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </Button>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => removeFromCart(item.id)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total: ₹{getTotalPrice()}</span>
                  <Button onClick={handleCheckout} className="bg-blue-600 hover:bg-blue-700">
                    Proceed to Checkout
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )

  // Wishlist Dialog
  const renderWishlistDialog = () => (
    <Dialog open={isWishlistOpen} onOpenChange={setIsWishlistOpen}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5" />
            Wishlist ({wishlistItems.length} items)
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {wishlistItems.length === 0 ? (
            <div className="text-center py-8">
              <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Your wishlist is empty</p>
            </div>
          ) : (
            wishlistItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
                <img
                  src={item.images?.[0] || "/placeholder.svg"}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-gray-600">₹{item.price}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {renderStars(item.rating)}
                    <span className="text-sm text-gray-500">({item.reviews})</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleAddToCart(item)}>
                    Add to Cart
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => removeFromWishlist(item.id)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  )

  // Checkout Dialog
  const renderCheckoutDialog = () => (
    <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Checkout</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* Order Summary */}
          <div>
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
              <div className="border-t pt-2 font-semibold">
                <div className="flex justify-between">
                  <span>Total</span>
                  <span>₹{getTotalPrice()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Information */}
          <div>
            <h3 className="font-semibold mb-4">Shipping Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={checkoutData.name}
                  onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={checkoutData.phone}
                  onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="street">Street Address</Label>
                <Input
                  id="street"
                  value={checkoutData.street}
                  onChange={(e) => setCheckoutData({ ...checkoutData, street: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={checkoutData.city}
                  onChange={(e) => setCheckoutData({ ...checkoutData, city: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  value={checkoutData.state}
                  onChange={(e) => setCheckoutData({ ...checkoutData, state: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="zip">ZIP Code</Label>
                <Input
                  id="zip"
                  value={checkoutData.zip}
                  onChange={(e) => setCheckoutData({ ...checkoutData, zip: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="font-semibold mb-4">Payment Method</h3>
            <RadioGroup
              value={checkoutData.paymentMethod}
              onValueChange={(value: "COD" | "card" | "upi") =>
                setCheckoutData({ ...checkoutData, paymentMethod: value })
              }
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="COD" id="cod" />
                <Label htmlFor="cod">Cash on Delivery</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card">Credit/Debit Card</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="upi" id="upi" />
                <Label htmlFor="upi">UPI</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsCheckoutOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handlePlaceOrder} className="bg-green-600 hover:bg-green-700">
            <CreditCard className="w-4 h-4 mr-2" />
            Place Order
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  // Orders Dialog
  const renderOrdersDialog = () => (
    <Dialog open={isOrdersOpen} onOpenChange={setIsOrdersOpen}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Order History</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-8">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No orders found</p>
            </div>
          ) : (
            orders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-semibold">Order #{order.id.slice(-6)}</h4>
                      <p className="text-gray-600">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <Badge
                      variant={
                        order.status === "delivered"
                          ? "default"
                          : order.status === "cancelled"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div key={item.product.id} className="flex justify-between">
                        <span>
                          {item.product.name} x {item.quantity}
                        </span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-2 mt-2 font-semibold">
                    <div className="flex justify-between">
                      <span>Total</span>
                      <span>₹{order.total}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  )

  // Product Detail Dialog
  const renderProductDetailDialog = () => (
    <Dialog open={isProductDetailOpen} onOpenChange={setIsProductDetailOpen}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        {selectedProduct && (
          <ProductDetailView
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={toggleWishlist}
            isInWishlist={isInWishlist(selectedProduct.id)}
            onClose={() => setIsProductDetailOpen(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  )

  // Main render logic
  if (currentPage === "shop" && currentShopId) {
    return (
      <>
        {renderShopPage()}
        {renderCartDialog()}
        {renderWishlistDialog()}
        {renderCheckoutDialog()}
        {renderOrdersDialog()}
        {renderProductDetailDialog()}
      </>
    )
  }

  if (collections.some((c) => c.id === currentPage)) {
    return (
      <>
        {renderCollectionPage(currentPage)}
        {renderCartDialog()}
        {renderWishlistDialog()}
        {renderCheckoutDialog()}
        {renderOrdersDialog()}
        {renderProductDetailDialog()}
      </>
    )
  }

  return (
    <>
      {renderHomePage()}
      {renderCartDialog()}
      {renderWishlistDialog()}
      {renderCheckoutDialog()}
      {renderOrdersDialog()}
      {renderProductDetailDialog()}
    </>
  )
}
