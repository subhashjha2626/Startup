"use client"

import { useState } from "react"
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
  Filter,
  SlidersHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Enhanced sample data with more products for each collection
const allProducts = {
  "summer-essentials": [
    {
      id: 101,
      name: "UV Protection Sunglasses",
      price: 7199.99,
      originalPrice: 9600.0,
      rating: 4.8,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop&crop=center",
      category: "Summer Essentials",
      isNew: true,
      description: "Premium UV400 protection with polarized lenses",
    },
    {
      id: 102,
      name: "Beach Tote Bag",
      price: 3679.99,
      rating: 4.6,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center",
      category: "Summer Essentials",
      isSale: true,
      description: "Waterproof canvas tote perfect for beach days",
    },
    {
      id: 103,
      name: "Cooling Towel Set",
      price: 2399.99,
      rating: 4.7,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=300&h=300&fit=crop&crop=center",
      category: "Summer Essentials",
      description: "Instant cooling technology for hot summer days",
    },
    {
      id: 104,
      name: "Portable Beach Umbrella",
      price: 6399.99,
      rating: 4.5,
      reviews: 67,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&h=300&fit=crop&crop=center",
      category: "Summer Essentials",
      description: "Lightweight and wind-resistant beach umbrella",
    },
    {
      id: 105,
      name: "Waterproof Phone Case",
      price: 1999.99,
      rating: 4.9,
      reviews: 445,
      image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=300&h=300&fit=crop&crop=center",
      category: "Summer Essentials",
      description: "IPX8 waterproof protection for all smartphones",
    },
    {
      id: 106,
      name: "Summer Hat Collection",
      price: 3199.99,
      rating: 4.4,
      reviews: 123,
      image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=300&h=300&fit=crop&crop=center",
      category: "Summer Essentials",
      description: "Stylish sun protection hats in various styles",
    },
  ],
  "tech-gadgets": [
    {
      id: 201,
      name: "Wireless Earbuds Pro",
      price: 15999.99,
      originalPrice: 19999.99,
      rating: 4.9,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop&crop=center",
      category: "Tech Gadgets",
      isNew: true,
      description: "Active noise cancellation with 30-hour battery life",
    },
    {
      id: 202,
      name: "Smart Home Hub",
      price: 11999.99,
      rating: 4.7,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&crop=center",
      category: "Tech Gadgets",
      description: "Control all your smart devices from one central hub",
    },
    {
      id: 203,
      name: "4K Action Camera",
      price: 23999.99,
      rating: 4.8,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=300&h=300&fit=crop&crop=center",
      category: "Tech Gadgets",
      isSale: true,
      description: "Ultra HD recording with image stabilization",
    },
    {
      id: 204,
      name: "Wireless Charging Station",
      price: 7199.99,
      rating: 4.6,
      reviews: 345,
      image: "https://images.unsplash.com/photo-1609592806596-4d8b5e1b8e8d?w=300&h=300&fit=crop&crop=center",
      category: "Tech Gadgets",
      description: "Charge 3 devices simultaneously with fast charging",
    },
    {
      id: 205,
      name: "Smart Fitness Tracker",
      price: 14399.99,
      rating: 4.5,
      reviews: 678,
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=300&h=300&fit=crop&crop=center",
      category: "Tech Gadgets",
      description: "Advanced health monitoring with GPS tracking",
    },
    {
      id: 206,
      name: "Portable Bluetooth Speaker",
      price: 6399.99,
      rating: 4.7,
      reviews: 456,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop&crop=center",
      category: "Tech Gadgets",
      description: "360-degree sound with waterproof design",
    },
  ],
  "home-living": [
    {
      id: 301,
      name: "Aromatherapy Diffuser",
      price: 5599.99,
      rating: 4.8,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop&crop=center",
      category: "Home & Living",
      isNew: true,
      description: "Ultrasonic essential oil diffuser with LED lighting",
    },
    {
      id: 302,
      name: "Memory Foam Pillow Set",
      price: 7199.99,
      originalPrice: 9600.0,
      rating: 4.9,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop&crop=center",
      category: "Home & Living",
      isSale: true,
      description: "Ergonomic support for better sleep quality",
    },
    {
      id: 303,
      name: "Smart Plant Pot",
      price: 3679.99,
      rating: 4.6,
      reviews: 123,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop&crop=center",
      category: "Home & Living",
      description: "Self-watering system with app connectivity",
    },
    {
      id: 304,
      name: "Luxury Throw Blanket",
      price: 6399.99,
      rating: 4.7,
      reviews: 345,
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop&crop=center",
      category: "Home & Living",
      description: "Ultra-soft microfiber in multiple colors",
    },
    {
      id: 305,
      name: "LED Strip Lights",
      price: 2799.99,
      rating: 4.5,
      reviews: 789,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&crop=center",
      category: "Home & Living",
      description: "RGB color-changing lights with remote control",
    },
    {
      id: 306,
      name: "Ceramic Dinnerware Set",
      price: 10399.99,
      rating: 4.8,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop&crop=center",
      category: "Home & Living",
      description: "16-piece modern dinnerware for 4 people",
    },
  ],
  "fashion-forward": [
    {
      id: 401,
      name: "Designer Crossbody Bag",
      price: 12799.99,
      originalPrice: 16000.0,
      rating: 4.9,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center",
      category: "Fashion Forward",
      isNew: true,
      description: "Premium leather with adjustable strap",
    },
    {
      id: 402,
      name: "Minimalist Watch",
      price: 15999.99,
      rating: 4.8,
      reviews: 456,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&crop=center",
      category: "Fashion Forward",
      description: "Swiss movement with sapphire crystal",
    },
    {
      id: 403,
      name: "Silk Scarf Collection",
      price: 7199.99,
      rating: 4.7,
      reviews: 123,
      image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=300&h=300&fit=crop&crop=center",
      category: "Fashion Forward",
      isSale: true,
      description: "Hand-printed silk scarves in various patterns",
    },
    {
      id: 404,
      name: "Statement Earrings",
      price: 3999.99,
      rating: 4.6,
      reviews: 345,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=300&fit=crop&crop=center",
      category: "Fashion Forward",
      description: "Gold-plated with natural gemstones",
    },
    {
      id: 405,
      name: "Leather Ankle Boots",
      price: 14399.99,
      rating: 4.8,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop&crop=center",
      category: "Fashion Forward",
      description: "Genuine leather with comfortable heel",
    },
    {
      id: 406,
      name: "Cashmere Blend Sweater",
      price: 10399.99,
      rating: 4.9,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=300&fit=crop&crop=center",
      category: "Fashion Forward",
      description: "Luxurious cashmere blend in multiple colors",
    },
  ],
}

const homeProducts = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 23999.99,
    originalPrice: 31999.99,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop&crop=center",
    category: "Electronics",
    isNew: true,
  },
  {
    id: 2,
    name: "Organic Cotton T-Shirt",
    price: 3999.99,
    rating: 4.6,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop&crop=center",
    category: "Clothing",
    isSale: true,
  },
  {
    id: 3,
    name: "Smart Fitness Watch",
    price: 15999.99,
    rating: 4.9,
    reviews: 256,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&crop=center",
    category: "Electronics",
  },
  {
    id: 4,
    name: "Minimalist Backpack",
    price: 7199.99,
    rating: 4.7,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center",
    category: "Accessories",
  },
  {
    id: 5,
    name: "Ceramic Coffee Mug Set",
    price: 2799.99,
    rating: 4.5,
    reviews: 143,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop&crop=center",
    category: "Home",
  },
  {
    id: 6,
    name: "Wireless Charging Pad",
    price: 4799.99,
    rating: 4.4,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1609592806596-4d8b5e1b8e8d?w=300&h=300&fit=crop&crop=center",
    category: "Electronics",
  },
]

const collections = [
  {
    id: "summer-essentials",
    name: "Summer Essentials",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop&crop=center",
    itemCount: 24,
    description: "Beat the heat with our curated summer collection",
    gradient: "from-orange-400 to-pink-500",
  },
  {
    id: "tech-gadgets",
    name: "Tech Gadgets",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=400&fit=crop&crop=center",
    itemCount: 18,
    description: "Latest technology for modern living",
    gradient: "from-blue-500 to-purple-600",
  },
  {
    id: "home-living",
    name: "Home & Living",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop&crop=center",
    itemCount: 32,
    description: "Transform your space into a sanctuary",
    gradient: "from-green-400 to-blue-500",
  },
  {
    id: "fashion-forward",
    name: "Fashion Forward",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop&crop=center",
    itemCount: 45,
    description: "Stay ahead with trending fashion pieces",
    gradient: "from-purple-500 to-pink-500",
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

interface EcommerceStoreProps {
  onLogout: () => void
}

export default function EcommerceStore({ onLogout }: EcommerceStoreProps) {
  const [currentPage, setCurrentPage] = useState("home")
  const [cartItems, setCartItems] = useState([])
  const [wishlistItems, setWishlistItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isWishlistOpen, setIsWishlistOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [email, setEmail] = useState("")
  const [sortBy, setSortBy] = useState("featured")
  const [priceRange, setPriceRange] = useState("all")

  const categories = ["All", "Electronics", "Clothing", "Accessories", "Home"]

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
  }

  const toggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.filter((item) => item.id !== product.id)
      }
      return [...prev, product]
    })
  }

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.id === productId)
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getFilteredProducts = (products) => {
    let filtered = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesSearch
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

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  const renderHeader = () => (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <button
              onClick={() => setCurrentPage("home")}
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform"
            >
              ShopFlow
            </button>
            <nav className="hidden lg:flex space-x-6">
              <button
                onClick={() => setCurrentPage("home")}
                className={`text-gray-700 hover:text-blue-600 transition-colors font-medium ${
                  currentPage === "home" ? "text-blue-600" : ""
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
                      onClick={() => setCurrentPage(collection.id)}
                      className="cursor-pointer"
                    >
                      <div>
                        <div className="font-medium">{collection.name}</div>
                        <div className="text-sm text-gray-500">{collection.itemCount} items</div>
                      </div>
                    </DropdownMenuItem>
                  ))}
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
                <DropdownMenuItem>Order History</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem onClick={onLogout}>Sign Out</DropdownMenuItem>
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

  const renderProductCard = (product) => (
    <Card
      key={product.id}
      className="group overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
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
        <Button
          onClick={() => addToCart(product)}
          className="w-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
        >
          Quick Add
        </Button>
      </CardContent>
    </Card>
  )

  const renderCollectionPage = (collectionId) => {
    const collection = collections.find((c) => c.id === collectionId)
    const products = allProducts[collectionId] || []
    const filteredProducts = getFilteredProducts(products)

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {renderHeader()}

        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <button onClick={() => setCurrentPage("home")} className="hover:text-blue-600 transition-colors">
              Home
            </button>
            <span>/</span>
            <span className="text-gray-900 font-medium">{collection?.name}</span>
          </div>
        </div>

        {/* Collection Hero */}
        <section
          className={`relative overflow-hidden bg-gradient-to-r ${collection?.gradient || "from-blue-600 to-purple-600"}`}
        >
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-3xl text-white">
              <button
                onClick={() => setCurrentPage("home")}
                className="flex items-center text-white/80 hover:text-white mb-4 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </button>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{collection?.name}</h1>
              <p className="text-xl mb-6 opacity-90">{collection?.description}</p>
              <div className="flex items-center space-x-4">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {products.length} Products
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  Free Shipping
                </Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Filters and Sort */}
        <section className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4" />
                    Sort by: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1).replace("-", " ")}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setSortBy("featured")}>Featured</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("newest")}>Newest</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("price-low")}>Price: Low to High</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("price-high")}>Price: High to Low</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("rating")}>Highest Rated</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Price Range
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setPriceRange("all")}>All Prices</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setPriceRange("under-4000")}>Under ₹4,000</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setPriceRange("4000-8000")}>₹4,000 - ₹8,000</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setPriceRange("8000-16000")}>₹8,000 - ₹16,000</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setPriceRange("over-16000")}>Over ₹16,000</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="text-sm text-gray-600">
              Showing {filteredProducts.length} of {products.length} products
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(renderProductCard)}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setSortBy("featured")
                  setPriceRange("all")
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </div>
          )}

          {/* Collection-specific content sections */}
          {filteredProducts.length > 0 && (
            <>
              {/* Collection Features */}
              <section className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <Card className="rounded-2xl border-0 shadow-lg text-center p-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Star className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold mb-3">Premium Quality</h4>
                    <p className="text-gray-600">
                      All products in this collection are carefully selected for superior quality and durability.
                    </p>
                  </Card>
                  <Card className="rounded-2xl border-0 shadow-lg text-center p-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ShoppingCart className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold mb-3">Fast Shipping</h4>
                    <p className="text-gray-600">
                      Get your {collection?.name.toLowerCase()} delivered quickly with our express shipping options.
                    </p>
                  </Card>
                  <Card className="rounded-2xl border-0 shadow-lg text-center p-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold mb-3">Customer Favorite</h4>
                    <p className="text-gray-600">
                      These products are loved by thousands of customers worldwide with excellent reviews.
                    </p>
                  </Card>
                </div>
              </section>

              {/* Related Collections */}
              <section className="bg-gray-50 py-16">
                <div className="container mx-auto px-4">
                  <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">You Might Also Like</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {collections
                      .filter((c) => c.id !== currentPage)
                      .slice(0, 3)
                      .map((relatedCollection) => (
                        <Card
                          key={relatedCollection.id}
                          onClick={() => setCurrentPage(relatedCollection.id)}
                          className="rounded-2xl border-0 shadow-lg overflow-hidden group cursor-pointer transform transition-all duration-300 hover:scale-105"
                        >
                          <div className="relative overflow-hidden">
                            <img
                              src={relatedCollection.image || "/placeholder.svg"}
                              alt={relatedCollection.name}
                              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div
                              className={`absolute inset-0 bg-gradient-to-t ${relatedCollection.gradient} opacity-60`}
                            ></div>
                            <div className="absolute bottom-4 left-4 text-white">
                              <h4 className="text-lg font-bold">{relatedCollection.name}</h4>
                              <p className="text-sm opacity-90">{relatedCollection.itemCount} items</p>
                            </div>
                          </div>
                        </Card>
                      ))}
                  </div>
                </div>
              </section>
            </>
          )}
        </section>

        {renderFooter()}
      </div>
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
                <button onClick={() => setCurrentPage("home")} className="hover:text-white transition-colors">
                  All Products
                </button>
              </li>
              {collections.map((collection) => (
                <li key={collection.id}>
                  <button onClick={() => setCurrentPage(collection.id)} className="hover:text-white transition-colors">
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

  const renderHomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {renderHeader()}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl text-white">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Summer Sale
              <span className="block text-2xl md:text-4xl font-normal mt-2">Up to 50% Off</span>
            </h2>
            <p className="text-xl mb-8 opacity-90">Discover amazing deals on premium products. Limited time offer!</p>
            <Button
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Shop Now
            </Button>
          </div>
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

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-8">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Featured Products</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {homeProducts
            .filter((product) => {
              const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
              const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
              return matchesSearch && matchesCategory
            })
            .map(renderProductCard)}
        </div>
      </section>

      {/* Featured Collections */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Featured Collections</h3>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {collections.map((collection) => (
            <div
              key={collection.id}
              onClick={() => setCurrentPage(collection.id)}
              className="flex-shrink-0 w-80 relative rounded-2xl overflow-hidden group cursor-pointer transform transition-all duration-300 hover:scale-105"
            >
              <img
                src={collection.image || "/placeholder.svg"}
                alt={collection.name}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${collection.gradient} opacity-60`}></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-xl font-bold mb-2">{collection.name}</h4>
                <p className="text-sm opacity-90 mb-2">{collection.description}</p>
                <p className="text-sm opacity-75">{collection.itemCount} items</p>
              </div>
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowLeft className="w-4 h-4 text-white rotate-180" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">What Our Customers Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="rounded-2xl border-0 shadow-lg bg-white">
                <CardContent className="p-8 text-center">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                  />
                  <div className="flex justify-center mb-4">{renderStars(testimonial.rating)}</div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                  <h5 className="font-semibold text-gray-800">{testimonial.name}</h5>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Why Choose ShopFlow?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Free Shipping</h4>
            <p className="text-gray-600">
              Free shipping on all orders over ₹4000. Fast and reliable delivery worldwide.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Quality Guarantee</h4>
            <p className="text-gray-600">Premium quality products with 30-day money-back guarantee.</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-semibold mb-3">24/7 Support</h4>
            <p className="text-gray-600">Round-the-clock customer support to help you with any questions.</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-semibold mb-3">Trusted Brand</h4>
            <p className="text-gray-600">Over 100,000 satisfied customers and 5-star reviews worldwide.</p>
          </div>
        </div>
      </section>

      {/* Brand Partners Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Trusted by Leading Brands</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex items-center justify-center">
                <img
                  src={`/placeholder.svg?height=60&width=120&text=Brand${i + 1}`}
                  alt={`Brand ${i + 1}`}
                  className="h-12 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Special Offers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="relative overflow-hidden rounded-2xl border-0 shadow-lg bg-gradient-to-r from-red-500 to-pink-500 text-white">
            <CardContent className="p-8">
              <h4 className="text-2xl font-bold mb-4">Flash Sale</h4>
              <p className="text-lg mb-4">Up to 70% off on selected items</p>
              <p className="text-sm opacity-90 mb-6">Limited time offer - ends in 24 hours</p>
              <Button className="bg-white text-red-500 hover:bg-gray-100">Shop Now</Button>
            </CardContent>
          </Card>
          <Card className="relative overflow-hidden rounded-2xl border-0 shadow-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white">
            <CardContent className="p-8">
              <h4 className="text-2xl font-bold mb-4">New Customer</h4>
              <p className="text-lg mb-4">Get 20% off your first order</p>
              <p className="text-sm opacity-90 mb-6">Use code: WELCOME20</p>
              <Button className="bg-white text-blue-500 hover:bg-gray-100">Claim Offer</Button>
            </CardContent>
          </Card>
          <Card className="relative overflow-hidden rounded-2xl border-0 shadow-lg bg-gradient-to-r from-green-500 to-teal-500 text-white">
            <CardContent className="p-8">
              <h4 className="text-2xl font-bold mb-4">Free Shipping</h4>
              <p className="text-lg mb-4">On orders over ₹4000</p>
              <p className="text-sm opacity-90 mb-6">No minimum purchase required</p>
              <Button className="bg-white text-green-500 hover:bg-gray-100">Start Shopping</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* More Customer Reviews */}
      <section className="bg-gradient-to-r from-purple-50 to-pink-50 py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">More Happy Customers</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }, (_, i) => (
              <Card key={i} className="rounded-2xl border-0 shadow-lg bg-white">
                <CardContent className="p-6 text-center">
                  <img
                    src={`https://images.unsplash.com/photo-${1494790108755 + i}?w=60&h=60&fit=crop&crop=face`}
                    alt={`Customer ${i + 4}`}
                    className="w-12 h-12 rounded-full mx-auto mb-4 object-cover"
                  />
                  <div className="flex justify-center mb-3">{renderStars(5)}</div>
                  <p className="text-gray-600 text-sm mb-3 italic">
                    "Excellent service and amazing product quality. Highly recommended!"
                  </p>
                  <h5 className="font-semibold text-gray-800 text-sm">Customer {i + 4}</h5>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog/News Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Latest News & Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Array.from({ length: 3 }, (_, i) => (
            <Card key={i} className="rounded-2xl border-0 shadow-lg overflow-hidden group cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-${1441986300917 + i * 1000}?w=400&h=200&fit=crop`}
                  alt={`Blog post ${i + 1}`}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <Badge className="mb-3">Lifestyle</Badge>
                <h4 className="text-xl font-semibold mb-3 group-hover:text-blue-600 transition-colors">
                  {i === 0 && "10 Summer Fashion Trends You Need to Know"}
                  {i === 1 && "How to Choose the Perfect Tech Gadgets"}
                  {i === 2 && "Home Decor Ideas for Modern Living"}
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  Discover the latest trends and tips to enhance your lifestyle with our curated selection of products.
                </p>
                <div className="flex items-center text-sm text-gray-500">
                  <span>June {15 + i}, 2024</span>
                  <span className="mx-2">•</span>
                  <span>5 min read</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Frequently Asked Questions</h3>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "What is your return policy?",
                answer:
                  "We offer a 30-day money-back guarantee on all products. Items must be returned in original condition.",
              },
              {
                question: "How long does shipping take?",
                answer:
                  "Standard shipping takes 3-5 business days. Express shipping is available for 1-2 day delivery.",
              },
              {
                question: "Do you ship internationally?",
                answer: "Yes, we ship to over 50 countries worldwide. International shipping rates vary by location.",
              },
              {
                question: "How can I track my order?",
                answer: "Once your order ships, you'll receive a tracking number via email to monitor your package.",
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards, PayPal, UPI, and digital wallets for your convenience.",
              },
            ].map((faq, i) => (
              <Card key={i} className="rounded-xl border-0 shadow-md">
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold mb-3 text-gray-800">{faq.question}</h4>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Preview Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-gray-800">About ShopFlow</h3>
            <p className="text-lg text-gray-600 mb-6">
              Founded in 2020, ShopFlow has become a trusted destination for quality products and exceptional customer
              service. We believe in making shopping simple, enjoyable, and accessible to everyone.
            </p>
            <p className="text-gray-600 mb-8">
              Our team carefully curates each product to ensure you receive only the best quality items. From the latest
              tech gadgets to timeless fashion pieces, we have something for every lifestyle and budget.
            </p>
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600 mb-2">100K+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600 mb-2">50K+</div>
                <div className="text-sm text-gray-600">Products Sold</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-pink-600 mb-2">4.9★</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=400&fit=crop"
              alt="About ShopFlow"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Stay in the Loop</h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new products, exclusive deals, and special
            offers.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-full h-12 bg-white/10 border-white/20 text-white placeholder:text-white/70"
            />
            <Button className="rounded-full h-12 bg-white text-blue-600 hover:bg-gray-100 transition-colors px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {renderFooter()}
    </div>
  )

  // Render current page
  const renderCurrentPage = () => {
    if (currentPage === "home") {
      return renderHomePage()
    } else if (collections.find((c) => c.id === currentPage)) {
      return renderCollectionPage(currentPage)
    }
    return renderHomePage()
  }

  return (
    <>
      {renderCurrentPage()}

      {/* Floating Cart Button */}
      <Button
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-2xl transition-all duration-300 transform hover:scale-110 z-50"
        size="icon"
      >
        <ShoppingCart className="w-6 h-6" />
        {getTotalItems() > 0 && (
          <Badge className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
            {getTotalItems()}
          </Badge>
        )}
      </Button>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-semibold">Shopping Cart</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <p className="text-center text-gray-500 mt-8">Your cart is empty</p>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <p className="text-gray-600">
                          ₹{item.price} x {item.quantity}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cartItems.length > 0 && (
              <div className="border-t p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-2xl font-bold">₹{getTotalPrice().toFixed(2)}</span>
                </div>
                <Button className="w-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Checkout
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Sidebar */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsWishlistOpen(false)}></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-semibold">My Wishlist</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsWishlistOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {wishlistItems.length === 0 ? (
                <div className="text-center text-gray-500 mt-8">
                  <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p>Your wishlist is empty</p>
                  <p className="text-sm mt-2">Add items you love to save them for later</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {wishlistItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <p className="text-gray-600">₹{item.price}</p>
                        <Button
                          size="sm"
                          onClick={() => addToCart(item)}
                          className="mt-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        >
                          Add to Cart
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleWishlist(item)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
