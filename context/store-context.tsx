"use client"

import { createContext, useContext, useState, useMemo, type ReactNode } from "react"

// Types
export interface Product {
  id: string
  sellerId: string
  name: string
  price: number
  originalPrice?: number
  description: string
  category: string
  images: string[] // Changed from single image to multiple images
  stock: number
  rating: number
  reviews: number
  isNew?: boolean
  isSale?: boolean
  // New: Dynamic details object for category-specific fields
  details: {
    // General fields
    brand?: string
    manufacturer?: string
    productId?: string
    productIdType?: "UPC" | "EAN" | "ISBN" | "GTIN"
    manufacturerPartNumber?: string
    keyFeatures?: string[]
    condition?: "New" | "Used - Like New" | "Used - Good" | "Used - Acceptable"
    fulfillmentMethod?: "Merchant Fulfilled" | "Warehouse Fulfilled"
    searchKeywords?: string[]
    lowStockThreshold?: number

    // Electronics
    modelNumber?: string
    powerSource?: "Battery" | "Wired" | "Rechargeable" | "None"
    batteryType?: string
    batteryQuantity?: number
    voltage?: string
    dimensions?: { length: number; width: number; height: number }
    weight?: number
    compatibility?: string
    warrantyPeriod?: string
    countryOfOrigin?: string

    // Clothing
    gender?: "Men" | "Women" | "Unisex"
    size?: string
    color?: string
    material?: string
    fitType?: "Regular" | "Slim" | "Loose" | "Athletic"
    clothingType?: string
    careInstructions?: string

    // Accessories
    accessoryType?: string
    styleOccasion?: string

    // Home
    productTypeHome?: string // Renamed to avoid conflict with general productType
    roomType?: string
    assemblyRequired?: boolean
    powerSourceHome?: "Battery" | "Wired" | "None" // Renamed to avoid conflict
    // Dimensions & Weight already in general

    // Beauty
    productTypeBeauty?: string // Renamed
    ingredients?: string
    usageInstructions?: string
    netWeightVolume?: string
    expiryDate?: string
    dermatologicallyTested?: boolean
    // Country of Origin already in general

    // Sports
    sportType?: string
    equipmentType?: string
    ageGroup?: string

    // Books
    isbn?: string
    bookTitle?: string // Renamed to avoid conflict with general name
    author?: string
    publisher?: string
    language?: string
    publicationDate?: string
    format?: "Paperback" | "Hardcover" | "eBook" | "Audiobook"
    numberOfPages?: number
    genre?: string

    // Toys
    ageRange?: string
    safetyWarnings?: string
    batteryRequired?: boolean
    educationalFeatures?: boolean
    toyType?: string
    // Dimensions & Weight already in general

    // Automotive
    vehicleCompatibility?: string
    partType?: string
    installationInstructions?: string
    voltageAutomotive?: string // Renamed
    oemNumber?: string
    // Dimensions & Weight already in general

    // Health
    productTypeHealth?: string // Renamed
    dosageUsageInstructions?: string
    packagingType?: string
    certification?: string

    // Garden
    productTypeGarden?: string // Renamed
    indoorOutdoorUse?: "Indoor" | "Outdoor" | "Both"
    sunlightWateringNeeds?: string
    // Size / Dimensions & Weight already in general

    // Tools
    toolType?: "Power" | "Manual"
    voltageTools?: string // Renamed
    batteryTypeTools?: string // Renamed
    compatibleAccessories?: string[]
    safetyInstructions?: string
    // Dimensions & Weight already in general
  }
}

export interface CartItem extends Product {
  quantity: number
}

export interface WishlistItem extends Product {}

export interface OrderItem {
  product: Product
  quantity: number
  price: number
}

export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  createdAt: Date
  address: {
    name: string
    street: string
    city: string
    state: string
    zip: string
    phone: string
  }
  paymentMethod: "COD" | "card" | "upi"
  paymentStatus: "pending" | "completed"
  updatedAt: Date
}

// Add joinedDate to the Shop interface to track when shops are added
export interface Shop {
  id: string
  sellerId: string
  name: string
  description: string
  logo: string
  banner: string
  rating: number
  totalProducts: number
  totalOrders: number
  joinedDate: Date
  isVerified: boolean
  categories: string[]
  location: {
    address: string
    city: string
    state: string
    zipCode: string
    coordinates: {
      lat: number
      lng: number
    }
  }
}

// Add a new function to add shops to the StoreContextType interface
interface StoreContextType {
  products: Product[]
  addProduct: (product: Omit<Product, "id" | "rating" | "reviews">) => void
  updateProduct: (product: Product) => void
  deleteProduct: (productId: string) => void
  getSellerProducts: (sellerId: string) => Product[]

  cartItems: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateCartItemQuantity: (productId: string, quantity: number) => void
  clearCart: () => void

  wishlistItems: WishlistItem[]
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void

  orders: Order[]
  createOrder: (orderData: {
    userId: string
    items: CartItem[]
    address: Order["address"]
    paymentMethod: Order["paymentMethod"]
  }) => Order
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  getBuyerOrders: (userId: string) => Order[]
  getSellerOrders: (sellerId: string) => Order[]

  shops: Shop[]
  addShop: (shop: Omit<Shop, "id" | "joinedDate" | "totalOrders" | "totalProducts" | "rating">) => Shop
  getShopById: (shopId: string) => Shop | undefined
  getShopBySellerId: (sellerId: string) => Shop | undefined
  getShopProducts: (shopId: string) => Product[]
}

// Sample products - keeping existing ones for demo
const initialProducts: Product[] = [
  {
    id: "p1",
    sellerId: "seller-1",
    name: "Premium Wireless Headphones",
    price: 23999.99,
    originalPrice: 31999.99,
    description:
      "High-quality wireless headphones with active noise cancellation, premium sound quality, and long-lasting battery life",
    category: "Electronics",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&h=500&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop&crop=center",
    ],
    stock: 25,
    rating: 4.8,
    reviews: 124,
    isNew: true,
    details: {
      brand: "AudioTech",
      manufacturer: "AudioTech Inc.",
      productId: "ELEC001",
      productIdType: "UPC",
      keyFeatures: ["Active Noise Cancellation", "30-hour Battery Life", "Comfortable Over-Ear Design"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["headphones", "wireless", "noise cancelling", "audio"],
      lowStockThreshold: 5,
      modelNumber: "ATH-ANC300",
      powerSource: "Rechargeable",
      batteryType: "Lithium-ion",
      batteryQuantity: 1,
      voltage: "3.7V",
      dimensions: { length: 20, width: 18, height: 8 },
      weight: 0.25,
      compatibility: "Bluetooth 5.0",
      warrantyPeriod: "2 years",
      countryOfOrigin: "China",
    },
  },
  {
    id: "p2",
    sellerId: "seller-2",
    name: "Smart Fitness Watch",
    price: 15999.99,
    description: "Track your health and fitness with this advanced smartwatch",
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&crop=center"],
    stock: 15,
    rating: 4.9,
    reviews: 256,
    details: {
      brand: "FitGear",
      manufacturer: "FitGear Co.",
      productId: "ELEC002",
      productIdType: "EAN",
      keyFeatures: ["Heart Rate Monitor", "GPS Tracking", "Waterproof"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["smartwatch", "fitness tracker", "wearable"],
      lowStockThreshold: 3,
      modelNumber: "FG-SW100",
      powerSource: "Rechargeable",
      batteryType: "Lithium-ion",
      batteryQuantity: 1,
      voltage: "3.8V",
      dimensions: { length: 4, width: 4, height: 1.2 },
      weight: 0.05,
      compatibility: "Android, iOS",
      warrantyPeriod: "1 year",
      countryOfOrigin: "Vietnam",
    },
  },
  {
    id: "p3",
    sellerId: "seller-1",
    name: "Wireless Charging Pad",
    price: 5999.99,
    description: "Fast wireless charging for all compatible devices",
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=300&fit=crop&crop=center"],
    stock: 30,
    rating: 4.4,
    reviews: 98,
    details: {
      brand: "ChargeFast",
      manufacturer: "ChargeFast Tech",
      productId: "ELEC003",
      productIdType: "UPC",
      keyFeatures: ["15W Fast Charging", "Qi Compatible", "Sleek Design"],
      condition: "New",
      fulfillmentMethod: "Merchant Fulfilled",
      searchKeywords: ["wireless charger", "charging pad", "qi charger"],
      lowStockThreshold: 10,
      modelNumber: "CF-WP15",
      powerSource: "Wired",
      dimensions: { length: 10, width: 10, height: 1 },
      weight: 0.1,
      compatibility: "All Qi-enabled devices",
      warrantyPeriod: "6 months",
      countryOfOrigin: "China",
    },
  },
  {
    id: "p4",
    sellerId: "seller-3",
    name: "Bluetooth Speaker",
    price: 8999.99,
    description: "Portable speaker with amazing sound quality",
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop&crop=center"],
    stock: 20,
    rating: 4.6,
    reviews: 145,
    details: {
      brand: "SoundBlast",
      manufacturer: "SoundBlast Audio",
      productId: "ELEC004",
      productIdType: "EAN",
      keyFeatures: ["Portable", "High-fidelity Sound", "Long Battery Life"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["bluetooth speaker", "portable speaker", "audio"],
      lowStockThreshold: 5,
      modelNumber: "SB-P200",
      powerSource: "Rechargeable",
      batteryType: "Lithium-ion",
      batteryQuantity: 1,
      voltage: "7.4V",
      dimensions: { length: 20, width: 8, height: 8 },
      weight: 0.5,
      compatibility: "Bluetooth 5.0",
      warrantyPeriod: "1 year",
      countryOfOrigin: "China",
    },
  },
  {
    id: "p5",
    sellerId: "seller-2",
    name: "Gaming Mouse",
    price: 4999.99,
    description: "High-precision gaming mouse with RGB lighting",
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop&crop=center"],
    stock: 40,
    rating: 4.7,
    reviews: 89,
    details: {
      brand: "GamePro",
      manufacturer: "GamePro Gear",
      productId: "ELEC005",
      productIdType: "UPC",
      keyFeatures: ["Adjustable DPI", "RGB Lighting", "Ergonomic Design"],
      condition: "New",
      fulfillmentMethod: "Merchant Fulfilled",
      searchKeywords: ["gaming mouse", "pc gaming", "rgb mouse"],
      lowStockThreshold: 10,
      modelNumber: "GP-GM500",
      powerSource: "Wired",
      dimensions: { length: 12, width: 7, height: 4 },
      weight: 0.15,
      compatibility: "Windows, macOS",
      warrantyPeriod: "1 year",
      countryOfOrigin: "Taiwan",
    },
  },
  {
    id: "p6",
    sellerId: "seller-1",
    name: "Laptop Stand",
    price: 2999.99,
    description: "Ergonomic laptop stand for better posture",
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop&crop=center"],
    stock: 35,
    rating: 4.5,
    reviews: 67,
    details: {
      brand: "ErgoDesk",
      manufacturer: "ErgoDesk Solutions",
      productId: "ELEC006",
      productIdType: "GTIN",
      keyFeatures: ["Adjustable Height", "Ventilated Design", "Portable"],
      condition: "New",
      fulfillmentMethod: "Merchant Fulfilled",
      searchKeywords: ["laptop stand", "ergonomic", "desk accessory"],
      lowStockThreshold: 7,
      modelNumber: "ED-LS200",
      powerSource: "None",
      dimensions: { length: 25, width: 25, height: 5 },
      weight: 0.8,
      compatibility: "All laptops up to 17 inches",
      warrantyPeriod: "6 months",
      countryOfOrigin: "China",
    },
  },

  // Clothing
  {
    id: "p7",
    sellerId: "seller-4",
    name: "Organic Cotton T-Shirt",
    price: 3999.99,
    description: "Soft, organic cotton t-shirt. Eco-friendly and comfortable.",
    category: "Clothing",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop&crop=center"],
    stock: 50,
    rating: 4.6,
    reviews: 89,
    isSale: true,
    details: {
      brand: "EcoWear",
      manufacturer: "EcoWear Apparel",
      productId: "CLO001",
      productIdType: "EAN",
      keyFeatures: ["100% Organic Cotton", "Breathable Fabric", "Unisex Fit"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["organic t-shirt", "cotton tee", "sustainable fashion"],
      lowStockThreshold: 10,
      gender: "Unisex",
      size: "S, M, L, XL",
      color: "White, Black, Grey",
      material: "Organic Cotton",
      fitType: "Regular",
      clothingType: "T-Shirt",
      careInstructions: "Machine wash cold, tumble dry low",
    },
  },
  {
    id: "p8",
    sellerId: "seller-4",
    name: "Summer Dress",
    price: 6999.99,
    description: "Light and breezy summer dress perfect for hot days",
    category: "Clothing",
    images: ["https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=300&fit=crop&crop=center"],
    stock: 25,
    rating: 4.8,
    reviews: 156,
    isNew: true,
    details: {
      brand: "Sunshine Styles",
      manufacturer: "Sunshine Apparel",
      productId: "CLO002",
      productIdType: "UPC",
      keyFeatures: ["Lightweight Fabric", "Floral Print", "Adjustable Straps"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["summer dress", "floral dress", "women's fashion"],
      lowStockThreshold: 5,
      gender: "Women",
      size: "XS, S, M, L",
      color: "Yellow, Blue, Pink",
      material: "Rayon Blend",
      fitType: "Loose",
      clothingType: "Dress",
      careInstructions: "Hand wash cold, hang dry",
    },
  },
  {
    id: "p9",
    sellerId: "seller-5",
    name: "Denim Jacket",
    price: 8999.99,
    description: "Classic denim jacket for all seasons",
    category: "Clothing",
    images: ["https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=300&h=300&fit=crop&crop=center"],
    stock: 30,
    rating: 4.7,
    reviews: 234,
    details: {
      brand: "Urban Denim",
      manufacturer: "Urban Wear Co.",
      productId: "CLO003",
      productIdType: "ISBN", // Example of using ISBN for clothing, though unlikely in real life
      keyFeatures: ["Classic Fit", "Durable Denim", "Multiple Pockets"],
      condition: "New",
      fulfillmentMethod: "Merchant Fulfilled",
      searchKeywords: ["denim jacket", "men's jacket", "casual wear"],
      lowStockThreshold: 8,
      gender: "Men",
      size: "M, L, XL, XXL",
      color: "Blue, Black",
      material: "Denim",
      fitType: "Regular",
      clothingType: "Jacket",
      careInstructions: "Machine wash cold, do not bleach",
    },
  },
  {
    id: "p10",
    sellerId: "seller-4",
    name: "Running Shoes",
    price: 12999.99,
    description: "Comfortable running shoes for daily workouts",
    category: "Clothing", // Often categorized under Sports, but can be Clothing
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop&crop=center"],
    stock: 40,
    rating: 4.9,
    reviews: 345,
    details: {
      brand: "StrideFast",
      manufacturer: "StrideFast Footwear",
      productId: "CLO004",
      productIdType: "GTIN",
      keyFeatures: ["Lightweight", "Cushioned Sole", "Breathable Mesh"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["running shoes", "athletic footwear", "sneakers"],
      lowStockThreshold: 10,
      gender: "Unisex",
      size: "7, 8, 9, 10, 11, 12",
      color: "White, Black, Blue",
      material: "Synthetic Mesh",
      fitType: "Athletic",
      clothingType: "Footwear",
      careInstructions: "Wipe clean with damp cloth",
    },
  },

  // Home
  {
    id: "p11",
    sellerId: "seller-6",
    name: "Ceramic Coffee Mug Set",
    price: 2999.99,
    description: "Set of 4 beautiful ceramic coffee mugs",
    category: "Home",
    images: ["https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=300&h=300&fit=crop&crop=center"],
    stock: 60,
    rating: 4.5,
    reviews: 78,
    details: {
      brand: "HomeComfort",
      manufacturer: "HomeComfort Ceramics",
      productId: "HOME001",
      productIdType: "UPC",
      keyFeatures: ["Dishwasher Safe", "Microwave Safe", "Elegant Design"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["coffee mugs", "ceramic mugs", "kitchen accessories"],
      lowStockThreshold: 15,
      productTypeHome: "Drinkware",
      roomType: "Kitchen",
      assemblyRequired: false,
      powerSourceHome: "None",
      dimensions: { length: 10, width: 8, height: 10 },
      weight: 0.3,
    },
  },
  {
    id: "p12",
    sellerId: "seller-6",
    name: "Throw Pillow Set",
    price: 4999.99,
    description: "Decorative throw pillows to brighten up your living space",
    category: "Home",
    images: ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop&crop=center"],
    stock: 35,
    rating: 4.4,
    reviews: 92,
    details: {
      brand: "CozyHome",
      manufacturer: "CozyHome Textiles",
      productId: "HOME002",
      productIdType: "EAN",
      keyFeatures: ["Soft Fabric", "Removable Covers", "Variety of Colors"],
      condition: "New",
      fulfillmentMethod: "Merchant Fulfilled",
      searchKeywords: ["throw pillows", "decorative pillows", "home decor"],
      lowStockThreshold: 8,
      productTypeHome: "Decorative Pillows",
      roomType: "Living Room",
      assemblyRequired: false,
      powerSourceHome: "None",
      dimensions: { length: 45, width: 45, height: 15 },
      weight: 0.5,
    },
  },
  {
    id: "p13",
    sellerId: "seller-7",
    name: "LED Desk Lamp",
    price: 7999.99,
    description: "Adjustable LED desk lamp with multiple brightness levels",
    category: "Home",
    images: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=center"],
    stock: 25,
    rating: 4.7,
    reviews: 134,
    details: {
      brand: "BrightLight",
      manufacturer: "BrightLight Solutions",
      productId: "HOME003",
      productIdType: "GTIN",
      keyFeatures: ["Adjustable Brightness", "USB Charging Port", "Touch Control"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["desk lamp", "led lamp", "office lighting"],
      lowStockThreshold: 5,
      productTypeHome: "Lighting",
      roomType: "Office",
      assemblyRequired: true,
      powerSourceHome: "Wired",
      dimensions: { length: 20, width: 20, height: 50 },
      weight: 1.2,
      voltage: "12V",
      warrantyPeriod: "1 year",
    },
  },
  {
    id: "p14",
    sellerId: "seller-6",
    name: "Kitchen Knife Set",
    price: 15999.99,
    description: "Professional kitchen knife set with wooden block",
    category: "Home",
    images: ["https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop&crop=center"],
    stock: 20,
    rating: 4.8,
    reviews: 167,
    details: {
      brand: "ChefMaster",
      manufacturer: "ChefMaster Cutlery",
      productId: "HOME004",
      productIdType: "UPC",
      keyFeatures: ["High Carbon Steel", "Ergonomic Handles", "Wooden Block Included"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["kitchen knives", "chef knives", "cutlery set"],
      lowStockThreshold: 3,
      productTypeHome: "Cutlery",
      roomType: "Kitchen",
      assemblyRequired: false,
      powerSourceHome: "None",
      dimensions: { length: 35, width: 20, height: 25 },
      weight: 2.5,
      warrantyPeriod: "Lifetime",
    },
  },

  // Beauty
  {
    id: "p15",
    sellerId: "seller-8",
    name: "Organic Face Moisturizer",
    price: 3999.99,
    description: "Hydrating face moisturizer made with organic ingredients",
    category: "Beauty",
    images: ["https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop&crop=center"],
    stock: 45,
    rating: 4.6,
    reviews: 203,
    details: {
      brand: "NaturalGlow",
      manufacturer: "NaturalGlow Cosmetics",
      productId: "BEAUTY001",
      productIdType: "EAN",
      keyFeatures: ["Organic Ingredients", "Suitable for All Skin Types", "Cruelty-Free"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["face moisturizer", "organic skincare", "natural beauty"],
      lowStockThreshold: 10,
      productTypeBeauty: "Moisturizer",
      ingredients: "Aloe Vera, Jojoba Oil, Vitamin E",
      usageInstructions: "Apply to clean face twice daily",
      netWeightVolume: "50ml",
      expiryDate: "2025-12-31",
      dermatologicallyTested: true,
      countryOfOrigin: "USA",
    },
  },
  {
    id: "p16",
    sellerId: "seller-8",
    name: "Lipstick Set",
    price: 5999.99,
    description: "Set of 5 long-lasting lipsticks in various shades",
    category: "Beauty",
    images: ["https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300&h=300&fit=crop&crop=center"],
    stock: 30,
    rating: 4.7,
    reviews: 145,
    details: {
      brand: "ColorPop",
      manufacturer: "ColorPop Beauty",
      productId: "BEAUTY002",
      productIdType: "UPC",
      keyFeatures: ["Long-lasting", "Variety of Shades", "Moisturizing Formula"],
      condition: "New",
      fulfillmentMethod: "Merchant Fulfilled",
      searchKeywords: ["lipstick", "makeup", "cosmetics"],
      lowStockThreshold: 7,
      productTypeBeauty: "Lipstick",
      ingredients: "Beeswax, Vitamin E, Natural Pigments",
      usageInstructions: "Apply directly to lips",
      netWeightVolume: "3.5g each",
      expiryDate: "2026-06-30",
      dermatologicallyTested: true,
      countryOfOrigin: "France",
    },
  },

  // Sports
  {
    id: "p17",
    sellerId: "seller-9",
    name: "Yoga Mat",
    price: 4999.99,
    description: "Non-slip yoga mat for comfortable workouts",
    category: "Sports",
    images: ["https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop&crop=center"],
    stock: 40,
    rating: 4.8,
    reviews: 189,
    details: {
      brand: "ZenFit",
      manufacturer: "ZenFit Equipment",
      productId: "SPORTS001",
      productIdType: "GTIN",
      keyFeatures: ["Non-slip Surface", "Eco-friendly Material", "Lightweight"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["yoga mat", "exercise mat", "fitness equipment"],
      lowStockThreshold: 10,
      sportType: "Yoga",
      equipmentType: "Mat",
      ageGroup: "Adult",
      dimensions: { length: 183, width: 61, height: 0.6 },
      weight: 1.2,
      material: "TPE (Thermoplastic Elastomer)",
    },
  },
  {
    id: "p18",
    sellerId: "seller-9",
    name: "Resistance Bands Set",
    price: 2999.99,
    description: "Set of resistance bands for strength training",
    category: "Sports",
    images: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center"],
    stock: 55,
    rating: 4.5,
    reviews: 98,
    details: {
      brand: "PowerFlex",
      manufacturer: "PowerFlex Fitness",
      productId: "SPORTS002",
      productIdType: "UPC",
      keyFeatures: ["Multiple Resistance Levels", "Portable", "Durable Material"],
      condition: "New",
      fulfillmentMethod: "Merchant Fulfilled",
      searchKeywords: ["resistance bands", "strength training", "home gym"],
      lowStockThreshold: 12,
      sportType: "Strength Training",
      equipmentType: "Resistance Bands",
      ageGroup: "Adult",
      dimensions: { length: 120, width: 5, height: 0.5 },
      weight: 0.5,
      material: "Natural Latex",
    },
  },

  // Books
  {
    id: "p19",
    sellerId: "seller-10",
    name: "The Art of Programming",
    price: 2999.99,
    description: "Comprehensive guide to modern programming techniques",
    category: "Books",
    images: ["https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=300&fit=crop&crop=center"],
    stock: 25,
    rating: 4.9,
    reviews: 267,
    details: {
      brand: "TechBooks",
      manufacturer: "TechBooks Publishing",
      productId: "BOOK001",
      productIdType: "ISBN",
      keyFeatures: ["Comprehensive Coverage", "Practical Examples", "Expert Author"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["programming book", "coding", "software development"],
      lowStockThreshold: 5,
      isbn: "978-0123456789",
      bookTitle: "The Art of Programming",
      author: "John Smith",
      publisher: "TechBooks Publishing",
      language: "English",
      publicationDate: "2023-01-15",
      format: "Paperback",
      numberOfPages: 450,
      genre: "Technology",
    },
  },
  {
    id: "p20",
    sellerId: "seller-10",
    name: "Mindfulness and Meditation",
    price: 1999.99,
    description: "A guide to finding peace through mindfulness practices",
    category: "Books",
    images: ["https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop&crop=center"],
    stock: 35,
    rating: 4.7,
    reviews: 156,
    details: {
      brand: "WellnessBooks",
      manufacturer: "WellnessBooks Inc.",
      productId: "BOOK002",
      productIdType: "ISBN",
      keyFeatures: ["Practical Techniques", "Easy to Follow", "Illustrated"],
      condition: "New",
      fulfillmentMethod: "Merchant Fulfilled",
      searchKeywords: ["mindfulness", "meditation", "self-help"],
      lowStockThreshold: 8,
      isbn: "978-0987654321",
      bookTitle: "Mindfulness and Meditation",
      author: "Sarah Johnson",
      publisher: "WellnessBooks Inc.",
      language: "English",
      publicationDate: "2022-08-20",
      format: "Hardcover",
      numberOfPages: 280,
      genre: "Self-Help",
    },
  },

  // Toys
  {
    id: "p21",
    sellerId: "seller-11",
    name: "Educational Building Blocks",
    price: 3999.99,
    description: "Colorful building blocks to enhance creativity and learning",
    category: "Toys",
    images: ["https://images.unsplash.com/photo-1558877385-1c4b6e0b6e4e?w=300&h=300&fit=crop&crop=center"],
    stock: 50,
    rating: 4.8,
    reviews: 234,
    details: {
      brand: "LearnPlay",
      manufacturer: "LearnPlay Toys",
      productId: "TOY001",
      productIdType: "EAN",
      keyFeatures: ["Educational", "Safe Materials", "Bright Colors"],
      condition: "New",
      fulfillmentMethod: "Warehouse Fulfilled",
      searchKeywords: ["building blocks", "educational toys", "kids toys"],
      lowStockThreshold: 12,
      ageRange: "3-8 years",
      safetyWarnings: "Small parts - choking hazard for children under 3",
      batteryRequired: false,
      educationalFeatures: true,
      toyType: "Building Blocks",
      dimensions: { length: 30, width: 20, height: 15 },
      weight: 1.5,
    },
  },
  {
    id: "p22",
    sellerId: "seller-11",
    name: "Remote Control Car",
    price: 7999.99,
    description: "High-speed remote control car for outdoor fun",
    category: "Toys",
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&crop=center"],
    stock: 20,
    rating: 4.6,
    reviews: 145,
    details: {
      brand: "SpeedRacer",
      manufacturer: "SpeedRacer Toys",
      productId: "TOY002",
      productIdType: "UPC",
      keyFeatures: ["High Speed", "Durable Design", "Long Range Control"],
      condition: "New",
      fulfillmentMethod: "Merchant Fulfilled",
      searchKeywords: ["rc car", "remote control", "toy car"],
      lowStockThreshold: 5,
      ageRange: "8+ years",
      safetyWarnings: "Adult supervision recommended",
      batteryRequired: true,
      educationalFeatures: false,
      toyType: "Remote Control Vehicle",
      dimensions: { length: 25, width: 15, height: 10 },
      weight: 0.8,
      batteryType: "AA",
      batteryQuantity: 4,
    },
  },
]

// Sample shops data with realistic coordinates for different cities in India
const initialShops: Shop[] = [
  {
    id: "shop-1",
    sellerId: "seller-1",
    name: "TechHub Electronics",
    description: "Your one-stop shop for all electronic gadgets and accessories",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=300&fit=crop&crop=center",
    rating: 4.8,
    totalProducts: 156,
    totalOrders: 2340,
    joinedDate: new Date("2020-03-15"),
    isVerified: true,
    categories: ["Electronics", "Accessories"],
    location: {
      address: "123 Tech Street, Sector 18",
      city: "Gurgaon",
      state: "Haryana",
      zipCode: "122001",
      coordinates: {
        lat: 28.4595, // Gurgaon coordinates
        lng: 77.0266,
      },
    },
  },
  {
    id: "shop-2",
    sellerId: "seller-2",
    name: "FitGear Store",
    description: "Premium fitness equipment and wearables for health enthusiasts",
    logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=300&fit=crop&crop=center",
    rating: 4.9,
    totalProducts: 89,
    totalOrders: 1567,
    joinedDate: new Date("2021-07-22"),
    isVerified: true,
    categories: ["Electronics", "Sports"],
    location: {
      address: "456 Fitness Avenue, Koramangala",
      city: "Bangalore",
      state: "Karnataka",
      zipCode: "560034",
      coordinates: {
        lat: 12.9352, // Bangalore coordinates
        lng: 77.6245,
      },
    },
  },
  {
    id: "shop-3",
    sellerId: "seller-3",
    name: "SoundBlast Audio",
    description: "High-quality audio equipment and sound systems",
    logo: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=300&fit=crop&crop=center",
    rating: 4.6,
    totalProducts: 67,
    totalOrders: 890,
    joinedDate: new Date("2019-11-08"),
    isVerified: false,
    categories: ["Electronics"],
    location: {
      address: "789 Music Lane, Andheri West",
      city: "Mumbai",
      state: "Maharashtra",
      zipCode: "400058",
      coordinates: {
        lat: 19.1136, // Mumbai coordinates
        lng: 72.8697,
      },
    },
  },
  {
    id: "shop-4",
    sellerId: "seller-4",
    name: "EcoWear Fashion",
    description: "Sustainable and eco-friendly clothing for conscious consumers",
    logo: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=300&fit=crop&crop=center",
    rating: 4.7,
    totalProducts: 234,
    totalOrders: 3456,
    joinedDate: new Date("2020-01-12"),
    isVerified: true,
    categories: ["Clothing"],
    location: {
      address: "321 Green Street, Connaught Place",
      city: "New Delhi",
      state: "Delhi",
      zipCode: "110001",
      coordinates: {
        lat: 28.6139, // Delhi coordinates
        lng: 77.209,
      },
    },
  },
  {
    id: "shop-5",
    sellerId: "seller-5",
    name: "Urban Denim Co.",
    description: "Premium denim and casual wear for modern lifestyle",
    logo: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=300&fit=crop&crop=center",
    rating: 4.5,
    totalProducts: 145,
    totalOrders: 2100,
    joinedDate: new Date("2021-05-18"),
    isVerified: true,
    categories: ["Clothing"],
    location: {
      address: "654 Fashion Boulevard, Park Street",
      city: "Kolkata",
      state: "West Bengal",
      zipCode: "700016",
      coordinates: {
        lat: 22.5726, // Kolkata coordinates
        lng: 88.3639,
      },
    },
  },
  {
    id: "shop-6",
    sellerId: "seller-6",
    name: "HomeComfort Living",
    description: "Beautiful home decor and kitchen essentials",
    logo: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=300&fit=crop&crop=center",
    rating: 4.4,
    totalProducts: 189,
    totalOrders: 1890,
    joinedDate: new Date("2020-09-30"),
    isVerified: true,
    categories: ["Home"],
    location: {
      address: "987 Home Street, Banjara Hills",
      city: "Hyderabad",
      state: "Telangana",
      zipCode: "500034",
      coordinates: {
        lat: 17.385, // Hyderabad coordinates
        lng: 78.4867,
      },
    },
  },
  {
    id: "shop-7",
    sellerId: "seller-7",
    name: "BrightLight Solutions",
    description: "Innovative lighting solutions for homes and offices",
    logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&h=300&fit=crop&crop=center",
    rating: 4.8,
    totalProducts: 78,
    totalOrders: 1234,
    joinedDate: new Date("2021-02-14"),
    isVerified: true,
    categories: ["Home", "Electronics"],
    location: {
      address: "147 Light Avenue, Vastrapur",
      city: "Ahmedabad",
      state: "Gujarat",
      zipCode: "380015",
      coordinates: {
        lat: 23.0225, // Ahmedabad coordinates
        lng: 72.5714,
      },
    },
  },
  {
    id: "shop-8",
    sellerId: "seller-8",
    name: "NaturalGlow Beauty",
    description: "Organic and natural beauty products for radiant skin",
    logo: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=300&fit=crop&crop=center",
    rating: 4.9,
    totalProducts: 123,
    totalOrders: 2567,
    joinedDate: new Date("2019-12-05"),
    isVerified: true,
    categories: ["Beauty"],
    location: {
      address: "258 Beauty Lane, Viman Nagar",
      city: "Pune",
      state: "Maharashtra",
      zipCode: "411014",
      coordinates: {
        lat: 18.5204, // Pune coordinates
        lng: 73.8567,
      },
    },
  },
  {
    id: "shop-9",
    sellerId: "seller-9",
    name: "ZenFit Wellness",
    description: "Fitness equipment and wellness products for healthy living",
    logo: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=300&fit=crop&crop=center",
    rating: 4.7,
    totalProducts: 95,
    totalOrders: 1456,
    joinedDate: new Date("2020-06-20"),
    isVerified: true,
    categories: ["Sports"],
    location: {
      address: "369 Wellness Road, Anna Nagar",
      city: "Chennai",
      state: "Tamil Nadu",
      zipCode: "600040",
      coordinates: {
        lat: 13.0827, // Chennai coordinates
        lng: 80.2707,
      },
    },
  },
  {
    id: "shop-10",
    sellerId: "seller-10",
    name: "TechBooks Publishing",
    description: "Educational and technical books for students and professionals",
    logo: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=300&fit=crop&crop=center",
    rating: 4.6,
    totalProducts: 456,
    totalOrders: 3890,
    joinedDate: new Date("2018-04-10"),
    isVerified: true,
    categories: ["Books"],
    location: {
      address: "741 Knowledge Street, Sector 62",
      city: "Noida",
      state: "Uttar Pradesh",
      zipCode: "201309",
      coordinates: {
        lat: 28.6139, // Noida coordinates (close to Delhi)
        lng: 77.391,
      },
    },
  },
  {
    id: "shop-11",
    sellerId: "seller-11",
    name: "LearnPlay Toys",
    description: "Educational and fun toys for children of all ages",
    logo: "https://images.unsplash.com/photo-1558877385-1c4b6e0b6e4e?w=100&h=100&fit=crop&crop=center",
    banner: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=300&fit=crop&crop=center",
    rating: 4.8,
    totalProducts: 234,
    totalOrders: 2890,
    joinedDate: new Date("2020-08-15"),
    isVerified: true,
    categories: ["Toys"],
    location: {
      address: "852 Play Street, Whitefield",
      city: "Bangalore",
      state: "Karnataka",
      zipCode: "560066",
      coordinates: {
        lat: 12.9698, // Bangalore Whitefield coordinates
        lng: 77.75,
      },
    },
  },
]

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [shops, setShops] = useState<Shop[]>(initialShops)

  // Product management
  const addProduct = (productData: Omit<Product, "id" | "rating" | "reviews">) => {
    const newProduct: Product = {
      ...productData,
      id: `p${Date.now()}`,
      rating: 0,
      reviews: 0,
    }
    setProducts((prev) => [...prev, newProduct])
  }

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map((product) => (product.id === updatedProduct.id ? updatedProduct : product)))
  }

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId))
  }

  const getSellerProducts = (sellerId: string) => {
    return products.filter((product) => product.sellerId === sellerId)
  }

  // Cart management
  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id)
      if (existingItem) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
  }

  const updateCartItemQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCartItems((prev) => prev.map((item) => (item.id === productId ? { ...item, quantity } : item)))
  }

  const clearCart = () => {
    setCartItems([])
  }

  // Wishlist management
  const addToWishlist = (product: Product) => {
    setWishlistItems((prev) => {
      if (prev.find((item) => item.id === product.id)) {
        return prev
      }
      return [...prev, product]
    })
  }

  const removeFromWishlist = (productId: string) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== productId))
  }

  // Order management
  const createOrder = (orderData: {
    userId: string
    items: CartItem[]
    address: Order["address"]
    paymentMethod: Order["paymentMethod"]
  }) => {
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      userId: orderData.userId,
      items: orderData.items.map((item) => ({
        product: item,
        quantity: item.quantity,
        price: item.price,
      })),
      total: orderData.items.reduce((total, item) => total + item.price * item.quantity, 0),
      status: "pending",
      createdAt: new Date(),
      address: orderData.address,
      paymentMethod: orderData.paymentMethod,
      paymentStatus: "pending",
      updatedAt: new Date(),
    }

    setOrders((prev) => [...prev, newOrder])
    return newOrder
  }

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status, updatedAt: new Date() } : order)),
    )
  }

  const getBuyerOrders = (userId: string) => {
    return orders
      .filter((order) => order.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  const getSellerOrders = (sellerId: string) => {
    return orders
      .filter((order) => order.items.some((item) => item.product.sellerId === sellerId))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  // Shop management
  const addShop = (shopData: Omit<Shop, "id" | "joinedDate" | "totalOrders" | "totalProducts" | "rating">) => {
    const newShop: Shop = {
      ...shopData,
      id: `shop-${Date.now()}`,
      joinedDate: new Date(),
      totalOrders: 0,
      totalProducts: 0,
      rating: 0,
    }
    setShops((prev) => [...prev, newShop])
    return newShop
  }

  const getShopById = (shopId: string) => {
    return shops.find((shop) => shop.id === shopId)
  }

  const getShopBySellerId = (sellerId: string) => {
    return shops.find((shop) => shop.sellerId === sellerId)
  }

  const getShopProducts = (shopId: string) => {
    const shop = getShopById(shopId)
    if (!shop) return []
    return products.filter((product) => product.sellerId === shop.sellerId)
  }

  // Update shop stats when products or orders change
  const contextValue = useMemo(() => {
    // Update shop stats
    const updatedShops = shops.map((shop) => {
      const shopProducts = products.filter((product) => product.sellerId === shop.sellerId)
      const shopOrders = orders.filter((order) => order.items.some((item) => item.product.sellerId === shop.sellerId))

      return {
        ...shop,
        totalProducts: shopProducts.length,
        totalOrders: shopOrders.length,
        rating: shopProducts.length > 0 ? shopProducts.reduce((sum, p) => sum + p.rating, 0) / shopProducts.length : 0,
      }
    })

    // Only update if there are actual changes
    if (JSON.stringify(updatedShops) !== JSON.stringify(shops)) {
      setShops(updatedShops)
    }

    return {
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      getSellerProducts,
      cartItems,
      addToCart,
      removeFromCart,
      updateCartItemQuantity,
      clearCart,
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      orders,
      createOrder,
      updateOrderStatus,
      getBuyerOrders,
      getSellerOrders,
      shops: updatedShops,
      addShop,
      getShopById,
      getShopBySellerId,
      getShopProducts,
    }
  }, [products, cartItems, wishlistItems, orders, shops])

  return <StoreContext.Provider value={contextValue}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider")
  }
  return context
}
