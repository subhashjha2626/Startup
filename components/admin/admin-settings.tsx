"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { useState } from "react"

export default function AdminSettings() {
  const { toast } = useToast()
  const [adminEmail, setAdminEmail] = useState("admin@example.com")
  const [siteName, setSiteName] = useState("ShopFlow")

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved (Mock)",
      description: "Admin settings have been updated.",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Admin Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="admin-email">Admin Contact Email</Label>
          <Input
            id="admin-email"
            type="email"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
            placeholder="admin@yourcompany.com"
          />
          <p className="text-sm text-muted-foreground">This email will be used for critical notifications.</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="site-name">Website Name</Label>
          <Input
            id="site-name"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            placeholder="Your E-commerce Site"
          />
          <p className="text-sm text-muted-foreground">This name appears across the platform.</p>
        </div>
        <Button onClick={handleSaveSettings}>Save Settings</Button>
      </CardContent>
    </Card>
  )
}
