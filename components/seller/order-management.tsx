"use client"

import { useState } from "react"
import { Search, ShoppingBag, CheckCircle, Clock, Truck, XCircle, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "../../context/auth-context"
import { useStore, type Order, type OrderStatus } from "../../context/store-context"
import { useToast } from "@/components/ui/use-toast"

export default function OrderManagement() {
  const { currentUser } = useAuth()
  const { getSellerOrders, updateOrderStatus } = useStore()
  const { toast } = useToast()

  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all")
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const orders = getSellerOrders(currentUser?.id || "")

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.address.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const pendingOrders = orders.filter((order) => order.status === "pending")
  const confirmedOrders = orders.filter((order) => order.status === "confirmed")
  const shippedOrders = orders.filter((order) => order.status === "shipped")
  const deliveredOrders = orders.filter((order) => order.status === "delivered")
  const cancelledOrders = orders.filter((order) => order.status === "cancelled")

  const handleUpdateStatus = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status)

    toast({
      title: "Order Updated",
      description: `Order status changed to ${status}`,
    })

    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({
        ...selectedOrder,
        status,
        updatedAt: new Date(),
      })
    }
  }

  const viewOrderDetails = (order: Order) => {
    setSelectedOrder(order)
    setIsOrderDetailsOpen(true)
  }

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-amber-100 text-amber-800">Pending</Badge>
      case "confirmed":
        return <Badge className="bg-blue-100 text-blue-800">Confirmed</Badge>
      case "shipped":
        return <Badge className="bg-purple-100 text-purple-800">Shipped</Badge>
      case "delivered":
        return <Badge className="bg-green-100 text-green-800">Delivered</Badge>
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800">Cancelled</Badge>
    }
  }

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return <Clock className="h-5 w-5 text-amber-500" />
      case "confirmed":
        return <CheckCircle className="h-5 w-5 text-blue-500" />
      case "shipped":
        return <Truck className="h-5 w-5 text-purple-500" />
      case "delivered":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "cancelled":
        return <XCircle className="h-5 w-5 text-red-500" />
    }
  }

  const renderOrderCard = (order: Order) => (
    <Card key={order.id} className="overflow-hidden">
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-medium text-gray-900">Order #{order.id.slice(-6)}</h3>
              {getStatusBadge(order.status)}
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(order.createdAt).toLocaleDateString()} • {order.items.length} items
            </p>
            <div className="mt-2">
              <p className="text-sm font-medium text-gray-700">{order.address.name}</p>
              <p className="text-sm text-gray-500">
                {order.address.city}, {order.address.state}
              </p>
            </div>
            <div className="mt-2 flex items-center">
              <span className="text-lg font-bold text-gray-900">₹{order.total.toLocaleString()}</span>
              <span className="ml-2 text-sm text-gray-500">
                {order.paymentMethod === "COD" ? "Cash on Delivery" : order.paymentMethod.toUpperCase()}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <Button variant="outline" size="sm" onClick={() => viewOrderDetails(order)}>
              <Eye className="mr-1 h-4 w-4" /> View Details
            </Button>
            {order.status === "pending" && (
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="text-blue-600 border-blue-200 hover:bg-blue-50"
                  onClick={() => handleUpdateStatus(order.id, "confirmed")}
                >
                  Confirm
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-red-600 border-red-200 hover:bg-red-50"
                  onClick={() => handleUpdateStatus(order.id, "cancelled")}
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
                onClick={() => handleUpdateStatus(order.id, "shipped")}
              >
                Ship Order
              </Button>
            )}
            {order.status === "shipped" && (
              <Button
                size="sm"
                variant="outline"
                className="text-green-600 border-green-200 hover:bg-green-50"
                onClick={() => handleUpdateStatus(order.id, "delivered")}
              >
                Mark Delivered
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 w-full sm:w-64 md:w-80"
            />
          </div>
          <Select value={statusFilter} onValueChange={(value: any) => setStatusFilter(value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Orders Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">
            All Orders <Badge className="ml-2 bg-gray-100 text-gray-800">{orders.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="pending">
            Pending <Badge className="ml-2 bg-amber-100 text-amber-800">{pendingOrders.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="confirmed">
            Confirmed <Badge className="ml-2 bg-blue-100 text-blue-800">{confirmedOrders.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="shipped">
            Shipped <Badge className="ml-2 bg-purple-100 text-purple-800">{shippedOrders.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="delivered">
            Delivered <Badge className="ml-2 bg-green-100 text-green-800">{deliveredOrders.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="cancelled">
            Cancelled <Badge className="ml-2 bg-red-100 text-red-800">{cancelledOrders.length}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No orders found</h3>
              <p className="text-gray-500 mt-1">
                {orders.length === 0
                  ? "When customers place orders, they'll appear here"
                  : "Try adjusting your search or filter"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">{filteredOrders.map(renderOrderCard)}</div>
          )}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {pendingOrders.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No pending orders</h3>
              <p className="text-gray-500 mt-1">You're all caught up!</p>
            </div>
          ) : (
            <div className="space-y-4">{pendingOrders.map(renderOrderCard)}</div>
          )}
        </TabsContent>

        <TabsContent value="confirmed" className="space-y-4">
          {confirmedOrders.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No confirmed orders</h3>
              <p className="text-gray-500 mt-1">Orders that are confirmed will appear here</p>
            </div>
          ) : (
            <div className="space-y-4">{confirmedOrders.map(renderOrderCard)}</div>
          )}
        </TabsContent>

        <TabsContent value="shipped" className="space-y-4">
          {shippedOrders.length === 0 ? (
            <div className="text-center py-12">
              <Truck className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No shipped orders</h3>
              <p className="text-gray-500 mt-1">Orders that are shipped will appear here</p>
            </div>
          ) : (
            <div className="space-y-4">{shippedOrders.map(renderOrderCard)}</div>
          )}
        </TabsContent>

        <TabsContent value="delivered" className="space-y-4">
          {deliveredOrders.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No delivered orders</h3>
              <p className="text-gray-500 mt-1">Orders that are delivered will appear here</p>
            </div>
          ) : (
            <div className="space-y-4">{deliveredOrders.map(renderOrderCard)}</div>
          )}
        </TabsContent>

        <TabsContent value="cancelled" className="space-y-4">
          {cancelledOrders.length === 0 ? (
            <div className="text-center py-12">
              <XCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No cancelled orders</h3>
              <p className="text-gray-500 mt-1">Orders that are cancelled will appear here</p>
            </div>
          ) : (
            <div className="space-y-4">{cancelledOrders.map(renderOrderCard)}</div>
          )}
        </TabsContent>
      </Tabs>

      {/* Order Details Dialog */}
      <Dialog open={isOrderDetailsOpen} onOpenChange={setIsOrderDetailsOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Order #{selectedOrder.id.slice(-6)}</h3>
                  <p className="text-sm text-gray-500">
                    Placed on {new Date(selectedOrder.createdAt).toLocaleDateString()} at{" "}
                    {new Date(selectedOrder.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(selectedOrder.status)}
                  {getStatusBadge(selectedOrder.status)}
                </div>
              </div>

              <div className="border-t border-b py-4">
                <h4 className="font-medium text-gray-900 mb-2">Items</h4>
                <div className="space-y-4">
                  {selectedOrder.items.map((item) => (
                    <div key={item.product.id} className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.image || "/placeholder.svg"}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h5 className="font-medium text-gray-900">{item.product.name}</h5>
                        <p className="text-sm text-gray-500">
                          ₹{item.price} x {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Shipping Address</h4>
                  <div className="text-sm text-gray-600">
                    <p className="font-medium">{selectedOrder.address.name}</p>
                    <p>{selectedOrder.address.street}</p>
                    <p>
                      {selectedOrder.address.city}, {selectedOrder.address.state} {selectedOrder.address.zip}
                    </p>
                    <p>Phone: {selectedOrder.address.phone}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Payment Information</h4>
                  <div className="text-sm text-gray-600">
                    <p>
                      Method:{" "}
                      {selectedOrder.paymentMethod === "COD"
                        ? "Cash on Delivery"
                        : selectedOrder.paymentMethod.toUpperCase()}
                    </p>
                    <p>
                      Status:{" "}
                      {selectedOrder.paymentStatus.charAt(0).toUpperCase() + selectedOrder.paymentStatus.slice(1)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">₹{selectedOrder.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm mt-2">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900">₹0.00</span>
                </div>
                <div className="flex justify-between items-center text-lg font-bold mt-4">
                  <span>Total</span>
                  <span>₹{selectedOrder.total.toLocaleString()}</span>
                </div>
              </div>

              {selectedOrder.status === "pending" && (
                <div className="flex space-x-2">
                  <Button className="flex-1" onClick={() => handleUpdateStatus(selectedOrder.id, "confirmed")}>
                    <CheckCircle className="mr-2 h-4 w-4" /> Confirm Order
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                    onClick={() => handleUpdateStatus(selectedOrder.id, "cancelled")}
                  >
                    <XCircle className="mr-2 h-4 w-4" /> Cancel Order
                  </Button>
                </div>
              )}

              {selectedOrder.status === "confirmed" && (
                <Button className="w-full" onClick={() => handleUpdateStatus(selectedOrder.id, "shipped")}>
                  <Truck className="mr-2 h-4 w-4" /> Mark as Shipped
                </Button>
              )}

              {selectedOrder.status === "shipped" && (
                <Button className="w-full" onClick={() => handleUpdateStatus(selectedOrder.id, "delivered")}>
                  <CheckCircle className="mr-2 h-4 w-4" /> Mark as Delivered
                </Button>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOrderDetailsOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
