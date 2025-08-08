"use client"

import { useState, useMemo } from "react"
import {
  TrendingUp,
  ShoppingBag,
  Package,
  Users,
  ArrowUpRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "../../context/auth-context"
import { useStore, type Order } from "../../context/store-context"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"

export default function SellerDashboard() {
  const { currentUser } = useAuth()
  const { getSellerProducts, getSellerOrders, updateOrderStatus, addProduct } = useStore()
  const { toast } = useToast()

  const [isAddProductOpen, setIsAddProductOpen] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: 0,
    originalPrice: 0,
    description: "",
    category: "Electronics",
    image: "",
    stock: 0,
    isNew: false,
    isSale: false,
  })

  const products = getSellerProducts(currentUser?.id || "")
  const orders = getSellerOrders(currentUser?.id || "")

  const stats = useMemo(() => {
    // Calculate dashboard stats
    const totalSales = orders.reduce((sum, order) => {
      // Only count completed or delivered orders
      if (order.status === "delivered" || order.status === "confirmed") {
        return sum + order.total
      }
      return sum
    }, 0)

    const pendingOrders = orders.filter((order) => order.status === "pending").length
    const lowStockProducts = products.filter((product) => product.stock < 5).length

    // Get unique customer count
    const uniqueCustomers = new Set(orders.map((order) => order.userId)).size

    return {
      totalSales,
      totalOrders: orders.length,
      pendingOrders,
      totalProducts: products.length,
      lowStockProducts,
      totalCustomers: uniqueCustomers,
    }
  }, [orders.length, products.length, orders.map((o) => o.status).join(","), products.map((p) => p.stock).join(",")])

  const handleUpdateOrderStatus = (orderId: string, status: Order["status"]) => {
    updateOrderStatus(orderId, status)
  }

  const handleAddProduct = () => {
    if (!newProduct.name || newProduct.price <= 0 || !newProduct.description || newProduct.stock <= 0) {
      toast({
        title: "Error",
        description: "Please fill all required fields with valid values",
        variant: "destructive",
      })
      return
    }

    addProduct({
      ...newProduct,
      sellerId: currentUser?.id || "",
    })

    toast({
      title: "Success! 🎉",
      description: `${newProduct.name} has been added to your store`,
    })

    setNewProduct({
      name: "",
      price: 0,
      originalPrice: 0,
      description: "",
      category: "Electronics",
      image: "",
      stock: 0,
      isNew: false,
      isSale: false,
    })

    setIsAddProductOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Sales</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">₹{stats.totalSales.toLocaleString()}</h3>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <span className="flex items-center text-green-600">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                12%
              </span>
              <span className="text-gray-500 ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Orders</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.totalOrders}</h3>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <ShoppingBag className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <span className="flex items-center text-green-600">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                8%
              </span>
              <span className="text-gray-500 ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Products</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.totalProducts}</h3>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <Package className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              {stats.lowStockProducts > 0 ? (
                <span className="flex items-center text-amber-600">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {stats.lowStockProducts} low stock
                </span>
              ) : (
                <span className="flex items-center text-green-600">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  All in stock
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Customers</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.totalCustomers}</h3>
              </div>
              <div className="bg-pink-100 p-3 rounded-full">
                <Users className="h-6 w-6 text-pink-600" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <span className="flex items-center text-green-600">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                5%
              </span>
              <span className="text-gray-500 ml-2">new customers</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Orders</CardTitle>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingBag className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No orders yet</h3>
              <p className="text-gray-500 mt-1">When customers place orders, they'll appear here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <th className="px-6 py-3">Order ID</th>
                    <th className="px-6 py-3">Customer</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Amount</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        #{order.id.slice(-6)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.address.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        ₹{order.total.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge
                          className={`
                          ${order.status === "pending" ? "bg-amber-100 text-amber-800" : ""}
                          ${order.status === "confirmed" ? "bg-blue-100 text-blue-800" : ""}
                          ${order.status === "shipped" ? "bg-purple-100 text-purple-800" : ""}
                          ${order.status === "delivered" ? "bg-green-100 text-green-800" : ""}
                          ${order.status === "cancelled" ? "bg-red-100 text-red-800" : ""}
                        `}
                        >
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {order.status === "pending" && (
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-blue-600 border-blue-200 hover:bg-blue-50"
                              onClick={() => handleUpdateOrderStatus(order.id, "confirmed")}
                            >
                              Confirm
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 border-red-200 hover:bg-red-50"
                              onClick={() => handleUpdateOrderStatus(order.id, "cancelled")}
                            >
                              Cancel
                            </Button>
                          </div>
                        )}
                        {order.status === "confirmed" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-purple-600 border-purple-200 hover:bg-purple-50"
                            onClick={() => handleUpdateOrderStatus(order.id, "shipped")}
                          >
                            Ship Order
                          </Button>
                        )}
                        {order.status === "shipped" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-green-600 border-green-200 hover:bg-green-50"
                            onClick={() => handleUpdateOrderStatus(order.id, "delivered")}
                          >
                            Mark Delivered
                          </Button>
                        )}
                        {(order.status === "delivered" || order.status === "cancelled") && (
                          <span className="text-gray-500">No actions</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-100 p-4 rounded-full mb-4">
                <Plus className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Add New Product</h3>
              <p className="text-gray-500 mt-1 mb-4">List a new product in your store</p>
              <Button className="w-full" onClick={() => setIsAddProductOpen(true)}>
                Add Product
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="bg-purple-100 p-4 rounded-full mb-4">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Pending Orders</h3>
              <p className="text-gray-500 mt-1 mb-4">You have {stats.pendingOrders} orders to process</p>
              <Button variant="outline" className="w-full">
                View Orders
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 p-4 rounded-full mb-4">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Sales Report</h3>
              <p className="text-gray-500 mt-1 mb-4">View detailed sales analytics</p>
              <Button variant="outline" className="w-full">
                Generate Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      {/* Add Product Dialog */}
      <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ✨ Add New Product
            </DialogTitle>
            <DialogDescription>Fill in the details to add a new product to your store</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  Product Name*
                </Label>
                <Input
                  id="name"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  placeholder="Enter product name"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="price" className="text-sm font-medium">
                  Price (₹)*
                </Label>
                <Input
                  id="price"
                  type="number"
                  value={newProduct.price || ""}
                  onChange={(e) => setNewProduct({ ...newProduct, price: Number.parseFloat(e.target.value) })}
                  placeholder="0.00"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="originalPrice" className="text-sm font-medium">
                  Original Price (₹)
                </Label>
                <Input
                  id="originalPrice"
                  type="number"
                  value={newProduct.originalPrice || ""}
                  onChange={(e) => setNewProduct({ ...newProduct, originalPrice: Number.parseFloat(e.target.value) })}
                  placeholder="0.00"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="category" className="text-sm font-medium">
                  Category*
                </Label>
                <Select
                  value={newProduct.category}
                  onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Electronics">📱 Electronics</SelectItem>
                    <SelectItem value="Clothing">👕 Clothing</SelectItem>
                    <SelectItem value="Accessories">👜 Accessories</SelectItem>
                    <SelectItem value="Home">🏠 Home</SelectItem>
                    <SelectItem value="Beauty">💄 Beauty</SelectItem>
                    <SelectItem value="Sports">⚽ Sports</SelectItem>
                    <SelectItem value="Books">📚 Books</SelectItem>
                    <SelectItem value="Toys">🧸 Toys</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="stock" className="text-sm font-medium">
                  Stock Quantity*
                </Label>
                <Input
                  id="stock"
                  type="number"
                  value={newProduct.stock || ""}
                  onChange={(e) => setNewProduct({ ...newProduct, stock: Number.parseInt(e.target.value) })}
                  placeholder="0"
                  className="mt-1"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="description" className="text-sm font-medium">
                  Description*
                </Label>
                <Textarea
                  id="description"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  placeholder="Enter product description"
                  rows={3}
                  className="mt-1"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="image" className="text-sm font-medium">
                  Image URL*
                </Label>
                <Input
                  id="image"
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  placeholder="https://example.com/image.jpg or /path/to/image.jpg"
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  💡 Tip: Use high-quality images from Unsplash or upload your own
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isNew"
                  checked={newProduct.isNew}
                  onChange={(e) => setNewProduct({ ...newProduct, isNew: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="isNew" className="text-sm">
                  🆕 Mark as New
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isSale"
                  checked={newProduct.isSale}
                  onChange={(e) => setNewProduct({ ...newProduct, isSale: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="isSale" className="text-sm">
                  🔥 Mark as Sale
                </Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddProductOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleAddProduct}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              ✨ Add Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
