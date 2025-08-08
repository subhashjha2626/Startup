"use client"

import { useState } from "react"
import LoginPage from "./login-page"
import SignupPage from "./signup-page"

export default function AuthPages() {
  const [showLogin, setShowLogin] = useState(false)

  return showLogin ? (
    <LoginPage onSwitchToSignup={() => setShowLogin(false)} />
  ) : (
    <SignupPage onSwitchToLogin={() => setShowLogin(true)} />
  )
}
