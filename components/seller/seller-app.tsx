"use client"

import { useState } from "react"
import { LayoutDashboard, Package, ShoppingBag, Settings, LogOut, Bell, Menu, X, Search, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"
import { useAuth } from "../../context/auth-context"
import { useStore } from "../../context/store-context"

import SellerDashboard from "./seller-dashboard"
import ProductManagement from "./product-management"
import OrderManagement from "./order-management"
import ShopSettings from "./shop-settings"

type SellerView = "dashboard" | "products" | "orders" | "settings"

export default function SellerApp() {
  const { toast } = useToast()
  const { logout, currentUser } = useAuth()
  const { getSellerProducts, getSellerOrders } = useStore()

  const [currentView, setCurrentView] = useState<SellerView>("dashboard")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const products = getSellerProducts(currentUser?.id || "")
  const orders = getSellerOrders(currentUser?.id || "")
  const pendingOrders = orders.filter((order) => order.status === "pending").length

  const handleLogout = () => {
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    })
    logout()
  }

  const renderView = () => {
    switch (currentView) {
      case "dashboard":
        return <SellerDashboard />
      case "products":
        return <ProductManagement />
      case "orders":
        return <OrderManagement />
      case "settings":
        return <ShopSettings />
      default:
        return <SellerDashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Desktop */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
        <div className="flex flex-col flex-grow pt-5 bg-white overflow-y-auto border-r">
          <div className="flex items-center flex-shrink-0 px-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ShopFlow Seller
            </h1>
          </div>
          <div className="mt-8 flex-1 flex flex-col">
            <nav className="flex-1 px-2 pb-4 space-y-2">
              <Button
                variant={currentView === "dashboard" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  currentView === "dashboard" ? "bg-blue-50 text-blue-700" : "text-gray-600"
                }`}
                onClick={() => setCurrentView("dashboard")}
              >
                <LayoutDashboard className="mr-3 h-5 w-5" />
                Dashboard
              </Button>

              <Button
                variant={currentView === "products" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  currentView === "products" ? "bg-blue-50 text-blue-700" : "text-gray-600"
                }`}
                onClick={() => setCurrentView("products")}
              >
                <Package className="mr-3 h-5 w-5" />
                Products
                <Badge className="ml-auto bg-blue-100 text-blue-700">{products.length}</Badge>
              </Button>

              <Button
                variant={currentView === "orders" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  currentView === "orders" ? "bg-blue-50 text-blue-700" : "text-gray-600"
                }`}
                onClick={() => setCurrentView("orders")}
              >
                <ShoppingBag className="mr-3 h-5 w-5" />
                Orders
                {pendingOrders > 0 && <Badge className="ml-auto bg-red-100 text-red-700">{pendingOrders}</Badge>}
              </Button>

              <Button
                variant={currentView === "settings" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  currentView === "settings" ? "bg-blue-50 text-blue-700" : "text-gray-600"
                }`}
                onClick={() => setCurrentView("settings")}
              >
                <Settings className="mr-3 h-5 w-5" />
                Settings
              </Button>

              <div className="pt-4 mt-4 border-t border-gray-200">
                <Button variant="ghost" className="w-full justify-start text-red-500" onClick={handleLogout}>
                  <LogOut className="mr-3 h-5 w-5" />
                  Logout
                </Button>
              </div>
            </nav>
          </div>

          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Building className="h-8 w-8 text-gray-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">{currentUser?.shopDetails?.shopName}</p>
                <p className="text-xs text-gray-500 truncate">{currentUser?.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 flex z-40 md:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
            <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
              <div className="flex-shrink-0 flex items-center px-4">
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ShopFlow Seller
                </h1>
              </div>
              <nav className="mt-5 px-2 space-y-2">
                <Button
                  variant={currentView === "dashboard" ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    currentView === "dashboard" ? "bg-blue-50 text-blue-700" : "text-gray-600"
                  }`}
                  onClick={() => {
                    setCurrentView("dashboard")
                    setMobileMenuOpen(false)
                  }}
                >
                  <LayoutDashboard className="mr-3 h-5 w-5" />
                  Dashboard
                </Button>

                <Button
                  variant={currentView === "products" ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    currentView === "products" ? "bg-blue-50 text-blue-700" : "text-gray-600"
                  }`}
                  onClick={() => {
                    setCurrentView("products")
                    setMobileMenuOpen(false)
                  }}
                >
                  <Package className="mr-3 h-5 w-5" />
                  Products
                  <Badge className="ml-auto bg-blue-100 text-blue-700">{products.length}</Badge>
                </Button>

                <Button
                  variant={currentView === "orders" ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    currentView === "orders" ? "bg-blue-50 text-blue-700" : "text-gray-600"
                  }`}
                  onClick={() => {
                    setCurrentView("orders")
                    setMobileMenuOpen(false)
                  }}
                >
                  <ShoppingBag className="mr-3 h-5 w-5" />
                  Orders
                  {pendingOrders > 0 && <Badge className="ml-auto bg-red-100 text-red-700">{pendingOrders}</Badge>}
                </Button>

                <Button
                  variant={currentView === "settings" ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    currentView === "settings" ? "bg-blue-50 text-blue-700" : "text-gray-600"
                  }`}
                  onClick={() => {
                    setCurrentView("settings")
                    setMobileMenuOpen(false)
                  }}
                >
                  <Settings className="mr-3 h-5 w-5" />
                  Settings
                </Button>

                <div className="pt-4 mt-4 border-t border-gray-200">
                  <Button variant="ghost" className="w-full justify-start text-red-500" onClick={handleLogout}>
                    <LogOut className="mr-3 h-5 w-5" />
                    Logout
                  </Button>
                </div>
              </nav>
            </div>
            <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Building className="h-8 w-8 text-gray-400" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700">{currentUser?.shopDetails?.shopName}</p>
                  <p className="text-xs text-gray-500 truncate">{currentUser?.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="md:pl-64 flex flex-col flex-1">
        <div className="sticky top-0 z-10 md:hidden pl-1 pt-1 sm:pl-3 sm:pt-3 bg-white border-b">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-semibold text-gray-900">
                {currentView === "dashboard" && "Dashboard"}
                {currentView === "products" && "Product Management"}
                {currentView === "orders" && "Order Management"}
                {currentView === "settings" && "Shop Settings"}
              </h1>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Search..."
                    className="pl-10 h-10 rounded-full border-2 border-gray-200 focus:border-blue-500 transition-colors w-40 md:w-64"
                  />
                </div>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">{renderView()}</div>
        </main>
      </div>
    </div>
  )
}
