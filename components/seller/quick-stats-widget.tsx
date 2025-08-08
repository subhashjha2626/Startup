"use client"

import { TrendingUp, Package, ShoppingBag, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface QuickStatsProps {
  totalSales: number
  totalOrders: number
  totalProducts: number
  totalCustomers: number
}

export default function QuickStatsWidget({ totalSales, totalOrders, totalProducts, totalCustomers }: QuickStatsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-green-600">Total Sales</p>
              <h3 className="text-lg font-bold text-green-800">₹{totalSales.toLocaleString()}</h3>
            </div>
            <div className="bg-green-200 p-2 rounded-full">
              <TrendingUp className="h-4 w-4 text-green-700" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-blue-600">Orders</p>
              <h3 className="text-lg font-bold text-blue-800">{totalOrders}</h3>
            </div>
            <div className="bg-blue-200 p-2 rounded-full">
              <ShoppingBag className="h-4 w-4 text-blue-700" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-purple-600">Products</p>
              <h3 className="text-lg font-bold text-purple-800">{totalProducts}</h3>
            </div>
            <div className="bg-purple-200 p-2 rounded-full">
              <Package className="h-4 w-4 text-purple-700" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-pink-600">Customers</p>
              <h3 className="text-lg font-bold text-pink-800">{totalCustomers}</h3>
            </div>
            <div className="bg-pink-200 p-2 rounded-full">
              <Users className="h-4 w-4 text-pink-700" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
