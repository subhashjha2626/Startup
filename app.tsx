"use client"

import { AuthProvider, useAuth } from "./context/auth-context"
import { StoreProvider } from "./context/store-context"
import AuthPages from "./components/auth/auth-pages"
import BuyerApp from "./components/buyer/buyer-app"
import SellerApp from "./components/seller/seller-app"
import SellerOnboarding from "./components/seller/seller-onboarding"
import AdminApp from "./components/admin/admin-app" // Import AdminApp
import { Toaster } from "@/components/ui/toaster"
import { useToast } from "@/components/ui/use-toast"

function AppContent() {
  const { isAuthenticated, currentUser } = useAuth()
  const { toast } = useToast()

  if (!isAuthenticated) {
    return <AuthPages />
  }

  // Check for admin role first
  if (currentUser?.role === "admin") {
    return <AdminApp />
  }

  // Then check for seller onboarding status
  if (currentUser?.role === "seller" && !currentUser?.shopDetails?.isSetup) {
    return <SellerOnboarding />
  }

  // Finally, render seller or buyer app based on role
  if (currentUser?.role === "seller") {
    return <SellerApp />
  }

  return <BuyerApp />
}

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <AppContent />
        <Toaster />
      </StoreProvider>
    </AuthProvider>
  )
}
