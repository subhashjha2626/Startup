"use client"

import { useState } from "react"
import { User, MapPin, Phone, Edit, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "../../context/auth-context"
import { useToast } from "@/components/ui/use-toast"

interface Address {
  name: string
  street: string
  city: string
  state: string
  zip: string
  phone: string
  isDefault: boolean
}

export default function UserProfile() {
  const { currentUser } = useAuth()
  const { toast } = useToast()

  const [isEditing, setIsEditing] = useState(false)
  const [addresses, setAddresses] = useState<Address[]>([
    {
      name: currentUser?.name || "",
      street: "",
      city: "",
      state: "",
      zip: "",
      phone: "",
      isDefault: true,
    },
  ])

  const [newAddress, setNewAddress] = useState<Address>({
    name: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
    isDefault: false,
  })

  const [isAddingAddress, setIsAddingAddress] = useState(false)

  const handleSaveAddress = (index: number, address: Address) => {
    setAddresses((prev) => prev.map((addr, i) => (i === index ? address : addr)))
    setIsEditing(false)
    toast({
      title: "Address updated",
      description: "Your address has been saved successfully",
    })
  }

  const handleAddAddress = () => {
    if (!newAddress.name || !newAddress.street || !newAddress.city || !newAddress.state || !newAddress.zip) {
      toast({
        title: "Missing information",
        description: "Please fill all required fields",
        variant: "destructive",
      })
      return
    }

    setAddresses((prev) => [...prev, newAddress])
    setNewAddress({
      name: "",
      street: "",
      city: "",
      state: "",
      zip: "",
      phone: "",
      isDefault: false,
    })
    setIsAddingAddress(false)
    toast({
      title: "Address added",
      description: "New address has been added successfully",
    })
  }

  const setDefaultAddress = (index: number) => {
    setAddresses((prev) =>
      prev.map((addr, i) => ({
        ...addr,
        isDefault: i === index,
      })),
    )
    toast({
      title: "Default address updated",
      description: "This address will be used for future orders",
    })
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Profile Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Profile Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Name</Label>
              <p className="text-lg font-medium">{currentUser?.name}</p>
            </div>
            <div>
              <Label>Email</Label>
              <p className="text-lg font-medium">{currentUser?.email}</p>
            </div>
            <div>
              <Label>Account Type</Label>
              <p className="text-lg font-medium capitalize">{currentUser?.role}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Addresses */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Saved Addresses
            </CardTitle>
            <Button onClick={() => setIsAddingAddress(true)} className="bg-blue-600 hover:bg-blue-700">
              Add New Address
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {addresses.map((address, index) => (
            <AddressCard
              key={index}
              address={address}
              index={index}
              isEditing={isEditing}
              onSave={handleSaveAddress}
              onSetDefault={setDefaultAddress}
              onEdit={() => setIsEditing(true)}
            />
          ))}

          {/* Add New Address Form */}
          {isAddingAddress && (
            <Card className="border-2 border-blue-200">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-4">Add New Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Full Name*</Label>
                    <Input
                      value={newAddress.name}
                      onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                      placeholder="Enter full name"
                    />
                  </div>
                  <div>
                    <Label>Phone Number</Label>
                    <Input
                      value={newAddress.phone}
                      onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Street Address*</Label>
                    <Input
                      value={newAddress.street}
                      onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                      placeholder="Enter street address"
                    />
                  </div>
                  <div>
                    <Label>City*</Label>
                    <Input
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      placeholder="Enter city"
                    />
                  </div>
                  <div>
                    <Label>State*</Label>
                    <Input
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      placeholder="Enter state"
                    />
                  </div>
                  <div>
                    <Label>ZIP Code*</Label>
                    <Input
                      value={newAddress.zip}
                      onChange={(e) => setNewAddress({ ...newAddress, zip: e.target.value })}
                      placeholder="Enter ZIP code"
                    />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button onClick={handleAddAddress}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Address
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddingAddress(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

interface AddressCardProps {
  address: Address
  index: number
  isEditing: boolean
  onSave: (index: number, address: Address) => void
  onSetDefault: (index: number) => void
  onEdit: () => void
}

function AddressCard({ address, index, isEditing, onSave, onSetDefault, onEdit }: AddressCardProps) {
  const [editingAddress, setEditingAddress] = useState(address)

  const handleSave = () => {
    onSave(index, editingAddress)
  }

  if (isEditing) {
    return (
      <Card className="border-2 border-blue-200">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Full Name*</Label>
              <Input
                value={editingAddress.name}
                onChange={(e) => setEditingAddress({ ...editingAddress, name: e.target.value })}
              />
            </div>
            <div>
              <Label>Phone Number</Label>
              <Input
                value={editingAddress.phone}
                onChange={(e) => setEditingAddress({ ...editingAddress, phone: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <Label>Street Address*</Label>
              <Input
                value={editingAddress.street}
                onChange={(e) => setEditingAddress({ ...editingAddress, street: e.target.value })}
              />
            </div>
            <div>
              <Label>City*</Label>
              <Input
                value={editingAddress.city}
                onChange={(e) => setEditingAddress({ ...editingAddress, city: e.target.value })}
              />
            </div>
            <div>
              <Label>State*</Label>
              <Input
                value={editingAddress.state}
                onChange={(e) => setEditingAddress({ ...editingAddress, state: e.target.value })}
              />
            </div>
            <div>
              <Label>ZIP Code*</Label>
              <Input
                value={editingAddress.zip}
                onChange={(e) => setEditingAddress({ ...editingAddress, zip: e.target.value })}
              />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button variant="outline" onClick={() => setEditingAddress(address)}>
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={`${address.isDefault ? "border-blue-500 bg-blue-50" : ""}`}>
      <CardContent className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold">{address.name}</h3>
              {address.isDefault && <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded">Default</span>}
            </div>
            <p className="text-gray-700">
              {address.street}
              <br />
              {address.city}, {address.state} {address.zip}
            </p>
            {address.phone && (
              <p className="text-gray-600 mt-1 flex items-center gap-1">
                <Phone className="w-4 h-4" />
                {address.phone}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onEdit}>
              <Edit className="w-4 h-4" />
            </Button>
            {!address.isDefault && (
              <Button variant="outline" size="sm" onClick={() => onSetDefault(index)}>
                Set as Default
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
