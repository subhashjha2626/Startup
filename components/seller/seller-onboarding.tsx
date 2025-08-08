"use client"

import type React from "react"

import { useState } from "react"
import { Store, Phone, MapPin, User, CheckCircle, Building, Hash, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "../../context/auth-context"
import { useStore } from "../../context/store-context"
import { useToast } from "@/components/ui/use-toast"

export default function SellerOnboarding() {
  const { updateShopDetails, logout, currentUser } = useAuth()
  const { addShop } = useStore()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [isGettingLocation, setIsGettingLocation] = useState(false)
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null)

  const [formData, setFormData] = useState({
    shopName: "",
    ownerName: currentUser?.name || "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    phone: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Get user's actual current location with better error handling
  const getCurrentLocation = (): Promise<{ lat: number; lng: number }> => {
    return new Promise((resolve, reject) => {
      setIsGettingLocation(true)

      if (!navigator.geolocation) {
        setIsGettingLocation(false)
        reject(new Error("Geolocation is not supported by this browser"))
        return
      }

      const options = {
        enableHighAccuracy: true,
        timeout: 15000, // 15 seconds timeout
        maximumAge: 0, // Don't use cached location
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }
          setCurrentLocation(location)
          setIsGettingLocation(false)

          toast({
            title: "Location detected",
            description: `Lat: ${location.lat.toFixed(6)}, Lng: ${location.lng.toFixed(6)}`,
          })

          resolve(location)
        },
        (error) => {
          setIsGettingLocation(false)
          console.error("Geolocation error:", error)

          let errorMessage = "Unable to get your location"
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = "Location access denied. Please enable location permissions."
              break
            case error.POSITION_UNAVAILABLE:
              errorMessage = "Location information unavailable."
              break
            case error.TIMEOUT:
              errorMessage = "Location request timed out."
              break
          }

          toast({
            title: "Location Error",
            description: errorMessage,
            variant: "destructive",
          })

          reject(error)
        },
        options,
      )
    })
  }

  const handleGetLocation = async () => {
    try {
      await getCurrentLocation()
    } catch (error) {
      console.error("Failed to get location:", error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !formData.shopName ||
      !formData.ownerName ||
      !formData.address ||
      !formData.city ||
      !formData.state ||
      !formData.zipCode ||
      !formData.phone
    ) {
      toast({
        title: "Error",
        description: "Please fill all required fields including complete address",
        variant: "destructive",
      })
      return
    }

    if (!currentLocation) {
      toast({
        title: "Location Required",
        description: "Please get your current location before submitting",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      // Update AuthContext user details
      updateShopDetails({
        shopName: formData.shopName,
        ownerName: formData.ownerName,
        location: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
        phone: formData.phone,
      })

      // Add shop to StoreContext with actual user location
      if (currentUser?.id) {
        const newShop = addShop({
          sellerId: currentUser.id,
          name: formData.shopName,
          description: "A new shop on ShopFlow!",
          logo: "/placeholder.svg?height=100&width=100",
          banner: "/placeholder.svg?height=800&width=300",
          isVerified: true,
          categories: ["Electronics", "Clothing", "Home"],
          location: {
            address: formData.address,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode,
            coordinates: currentLocation, // Use the actual detected location
          },
        })

        console.log("Shop created successfully:", {
          shopId: newShop.id,
          sellerId: currentUser.id,
          shopName: formData.shopName,
          coordinates: currentLocation,
          address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
        })
      }

      toast({
        title: "Success",
        description: "Your shop has been set up successfully with your current location!",
      })
    } catch (error) {
      console.error("Error creating shop:", error)
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="hidden lg:block">
          <div className="text-center space-y-8">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                ShopFlow Seller Hub
              </h1>
              <p className="text-xl text-gray-600 mb-8">Complete your shop registration to start selling</p>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=500&h=400&fit=crop"
                alt="Seller Dashboard"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>

            <div className="grid grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="text-3xl font-bold text-blue-600 mb-2">10K+</div>
                <div className="text-sm text-gray-600">Active Sellers</div>
              </div>
              <div className="p-4">
                <div className="text-3xl font-bold text-purple-600 mb-2">₹50L+</div>
                <div className="text-sm text-gray-600">Monthly Sales</div>
              </div>
              <div className="p-4">
                <div className="text-3xl font-bold text-pink-600 mb-2">5M+</div>
                <div className="text-sm text-gray-600">Customer Reach</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Auth Form */}
        <div className="w-full max-w-md mx-auto">
          <Card className="rounded-3xl border-0 shadow-2xl bg-white/80 backdrop-blur-md">
            <CardHeader className="text-center pb-4">
              <div className="lg:hidden mb-4">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ShopFlow Seller Hub
                </h1>
              </div>
              <CardTitle className="text-2xl font-bold text-gray-800">Set Up Your Shop</CardTitle>
              <p className="text-gray-600 mt-2">Complete your seller profile to start selling on ShopFlow</p>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Location Detection Section */}
              <div className="bg-blue-50 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-blue-800">Shop Location</span>
                </div>

                {currentLocation ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-green-700">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm">Location detected successfully</span>
                    </div>
                    <div className="text-xs text-gray-600 bg-white rounded p-2">
                      <div>Latitude: {currentLocation.lat.toFixed(6)}</div>
                      <div>Longitude: {currentLocation.lng.toFixed(6)}</div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-sm text-blue-700">
                      We need your current location to help nearby customers find your shop.
                    </p>
                    <Button
                      type="button"
                      onClick={handleGetLocation}
                      disabled={isGettingLocation}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      {isGettingLocation ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Getting Location...</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Navigation className="w-4 h-4" />
                          <span>Get Current Location</span>
                        </div>
                      )}
                    </Button>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Store className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    name="shopName"
                    placeholder="Shop Name"
                    value={formData.shopName}
                    onChange={handleInputChange}
                    className="pl-10 h-12 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    name="ownerName"
                    placeholder="Owner Name"
                    value={formData.ownerName}
                    onChange={handleInputChange}
                    className="pl-10 h-12 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    name="address"
                    placeholder="Shop Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="pl-10 h-12 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="pl-10 h-12 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="pl-10 h-12 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP Code"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className="pl-10 h-12 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="pl-10 h-12 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                <div className="pt-4 space-y-4">
                  <Button
                    type="submit"
                    disabled={isLoading || !currentLocation}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Setting Up Shop...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5" />
                        <span>Complete Registration</span>
                      </div>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={logout}
                    className="w-full h-12 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-colors bg-transparent"
                  >
                    Go Back and Change Account Type
                  </Button>
                </div>
              </form>

              <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-800">
                <div className="flex items-start gap-2">
                  <Building className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Why we need this information:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1 text-blue-700">
                      <li>Your shop name will be visible to all customers</li>
                      <li>Location helps customers know where their products ship from</li>
                      <li>Phone number is for verification and customer support</li>
                      <li>GPS coordinates help nearby customers find your shop</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
