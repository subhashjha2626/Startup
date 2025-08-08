"use client"

import { DialogDescription } from "@/components/ui/dialog"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useStore, type Shop } from "../../context/store-context"
import { useToast } from "@/components/ui/use-toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Trash2, CheckCircle, XCircle, Eye } from "lucide-react"

export default function ShopManagement() {
  const { shops } = useStore() // Assuming shops can be updated/deleted via context
  const { toast } = useToast()

  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isViewDetailsDialogOpen, setIsViewDetailsDialogOpen] = useState(false)
  const [currentShopToManage, setCurrentShopToManage] = useState<Shop | null>(null)

  const filteredShops = shops.filter((shop) => {
    const matchesSearch =
      shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || (statusFilter === "verified" ? shop.isVerified : !shop.isVerified)
    return matchesSearch && matchesStatus
  })

  const handleVerifyShop = (shopId: string, isVerified: boolean) => {
    // In a real app, this would update the shop's `isVerified` status in StoreContext
    toast({
      title: "Shop Status Update (Mock)",
      description: `Shop ${shops.find((s) => s.id === shopId)?.name} set to ${isVerified ? "Verified" : "Unverified"}.`,
    })
    // For demo, manually update the state to reflect the change
    // This would typically be handled by the StoreContext's updateShop function
    const updatedShops = shops.map((shop) => (shop.id === shopId ? { ...shop, isVerified: isVerified } : shop))
    // setShops(updatedShops); // If setShops was exposed by useStore
  }

  const handleDeleteShop = (shopId: string) => {
    // In a real app, this would delete the shop from StoreContext
    toast({
      title: "Shop Deletion (Mock)",
      description: `Shop ${shops.find((s) => s.id === shopId)?.name} would be deleted.`,
      variant: "destructive",
    })
    // For demo, manually update the state to reflect the change
    // const updatedShops = shops.filter(shop => shop.id !== shopId);
    // setShops(updatedShops); // If setShops was exposed by useStore
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Shop Management</CardTitle>
        <div className="flex space-x-4 mt-4">
          <Input
            placeholder="Search shops..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-sm"
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="unverified">Unverified</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Shop Name</TableHead>
                <TableHead>Seller ID</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Orders</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredShops.map((shop) => (
                <TableRow key={shop.id}>
                  <TableCell className="font-medium">{shop.name}</TableCell>
                  <TableCell>{shop.sellerId}</TableCell>
                  <TableCell>
                    {shop.location.city}, {shop.location.state}
                  </TableCell>
                  <TableCell>{shop.totalProducts}</TableCell>
                  <TableCell>{shop.totalOrders}</TableCell>
                  <TableCell>{shop.rating}</TableCell>
                  <TableCell>
                    <Badge
                      className={`capitalize ${
                        shop.isVerified ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {shop.isVerified ? "Verified" : "Unverified"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setCurrentShopToManage(shop)
                          setIsViewDetailsDialogOpen(true)
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {shop.isVerified ? (
                        <Button variant="outline" size="sm" onClick={() => handleVerifyShop(shop.id, false)}>
                          <XCircle className="h-4 w-4 text-red-500" /> Unverify
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" onClick={() => handleVerifyShop(shop.id, true)}>
                          <CheckCircle className="h-4 w-4 text-green-500" /> Verify
                        </Button>
                      )}
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteShop(shop.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      {/* View Shop Details Dialog */}
      <Dialog open={isViewDetailsDialogOpen} onOpenChange={setIsViewDetailsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Shop Details: {currentShopToManage?.name}</DialogTitle>
            <DialogDescription>Comprehensive information about the shop.</DialogDescription>
          </DialogHeader>
          {currentShopToManage && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Shop Name</Label>
                  <p className="font-medium">{currentShopToManage.name}</p>
                </div>
                <div>
                  <Label>Seller ID</Label>
                  <p className="font-medium">{currentShopToManage.sellerId}</p>
                </div>
                <div>
                  <Label>Status</Label>
                  <Badge
                    className={`capitalize ${
                      currentShopToManage.isVerified ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {currentShopToManage.isVerified ? "Verified" : "Unverified"}
                  </Badge>
                </div>
                <div>
                  <Label>Joined Date</Label>
                  <p className="font-medium">{new Date(currentShopToManage.joinedDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div>
                <Label>Description</Label>
                <p>{currentShopToManage.description}</p>
              </div>
              <div>
                <Label>Location</Label>
                <p>
                  {currentShopToManage.location.address}, {currentShopToManage.location.city},{" "}
                  {currentShopToManage.location.state} {currentShopToManage.location.zipCode}
                </p>
                <p className="text-sm text-muted-foreground">
                  Lat: {currentShopToManage.location.coordinates.lat.toFixed(4)}, Lng:{" "}
                  {currentShopToManage.location.coordinates.lng.toFixed(4)}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Total Products</Label>
                  <p className="font-medium">{currentShopToManage.totalProducts}</p>
                </div>
                <div>
                  <Label>Total Orders</Label>
                  <p className="font-medium">{currentShopToManage.totalOrders}</p>
                </div>
                <div>
                  <Label>Rating</Label>
                  <p className="font-medium">{currentShopToManage.rating}</p>
                </div>
              </div>
              <div>
                <Label>Categories</Label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {currentShopToManage.categories.map((cat) => (
                    <Badge key={cat} variant="secondary">
                      {cat}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDetailsDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
