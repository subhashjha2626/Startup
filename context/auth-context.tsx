"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

// Types
export type UserRole = "buyer" | "seller" | "admin" // Added 'admin' role

export interface UserType {
  id: string
  name: string
  email: string
  role: UserRole
  shopDetails?: {
    shopName: string
    ownerName: string
    location: string
    phone: string
    isSetup: boolean
  }
}

interface AuthContextType {
  currentUser: UserType | null
  users: UserType[]
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>
  signup: (userData: {
    name: string
    email: string
    password: string
    role: UserRole
  }) => Promise<{ success: boolean; message: string }>
  logout: () => void
  updateShopDetails: (shopDetails: {
    shopName: string
    ownerName: string
    location: string
    phone: string
  }) => void
  getCurrentUser: () => UserType | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user data
const initialUsers: UserType[] = [
  {
    id: "demo-buyer",
    name: "Demo Buyer",
    email: "buyer@example.com",
    role: "buyer",
  },
  {
    id: "demo-seller",
    name: "Demo Seller",
    email: "seller@example.com",
    role: "seller",
    shopDetails: {
      shopName: "Demo Electronics",
      ownerName: "John Seller",
      location: "Mumbai, India",
      phone: "+91 9876543210",
      isSetup: true,
    },
  },
  {
    id: "demo-admin", // Added mock admin user
    name: "Admin User",
    email: "admin@example.com",
    role: "admin",
  },
]

// Mock passwords (in real app, these would be hashed and stored in a secure database)
const passwords = {
  "buyer@example.com": "password123",
  "seller@example.com": "password123",
  "admin@example.com": "admin123", // Password for admin
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null)
  const [users, setUsers] = useState<UserType[]>(initialUsers)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const login = async (email: string, password: string) => {
    // Simulate API call with 500ms delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (!user) {
      return { success: false, message: "User not found. Please sign up." }
    }

    if (passwords[email.toLowerCase()] !== password) {
      return { success: false, message: "Invalid password" }
    }

    setCurrentUser(user)
    setIsAuthenticated(true)
    return { success: true, message: "Login successful" }
  }

  const signup = async (userData: { name: string; email: string; password: string; role: UserRole }) => {
    // Simulate API call with 500ms delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const existingUser = users.find((u) => u.email.toLowerCase() === userData.email.toLowerCase())
    if (existingUser) {
      return { success: false, message: "Email already registered" }
    }

    const newUser: UserType = {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      shopDetails:
        userData.role === "seller"
          ? { shopName: "", ownerName: "", location: "", phone: "", isSetup: false }
          : undefined,
    }

    // Add user to users array
    setUsers((prev) => [...prev, newUser])

    // Add password
    passwords[userData.email.toLowerCase()] = userData.password

    // Set the current user and authenticate
    setCurrentUser(newUser)
    setIsAuthenticated(true)

    return { success: true, message: "Signup successful" }
  }

  const logout = () => {
    setCurrentUser(null)
    setIsAuthenticated(false)
  }

  const updateShopDetails = (shopDetails: { shopName: string; ownerName: string; location: string; phone: string }) => {
    if (currentUser && currentUser.role === "seller") {
      const updatedUser = {
        ...currentUser,
        shopDetails: {
          ...shopDetails,
          isSetup: true,
        },
      }

      setCurrentUser(updatedUser)

      // Also update in the users array
      setUsers((prev) => prev.map((user) => (user.id === currentUser.id ? updatedUser : user)))
    }
  }

  const getCurrentUser = () => currentUser

  const value = {
    currentUser,
    users,
    isAuthenticated,
    login,
    signup,
    logout,
    updateShopDetails,
    getCurrentUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
