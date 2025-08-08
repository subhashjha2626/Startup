"use client"

import { CheckCircle, Clock, Truck, Package } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { OrderStatus } from "../../context/store-context"

interface OrderStatusTrackerProps {
  status: OrderStatus
  createdAt: Date
  updatedAt: Date
}

export default function OrderStatusTracker({ status, createdAt, updatedAt }: OrderStatusTrackerProps) {
  const steps = [
    { id: "pending", label: "Order Placed", icon: Clock, color: "amber" },
    { id: "confirmed", label: "Confirmed", icon: CheckCircle, color: "blue" },
    { id: "shipped", label: "Shipped", icon: Truck, color: "purple" },
    { id: "delivered", label: "Delivered", icon: Package, color: "green" },
  ]

  const getStepIndex = (stepId: string) => {
    const statusOrder = ["pending", "confirmed", "shipped", "delivered"]
    return statusOrder.indexOf(stepId)
  }

  const currentStepIndex = getStepIndex(status)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium">Order Status</h4>
        <Badge
          className={`
            ${status === "pending" ? "bg-amber-100 text-amber-800" : ""}
            ${status === "confirmed" ? "bg-blue-100 text-blue-800" : ""}
            ${status === "shipped" ? "bg-purple-100 text-purple-800" : ""}
            ${status === "delivered" ? "bg-green-100 text-green-800" : ""}
            ${status === "cancelled" ? "bg-red-100 text-red-800" : ""}
          `}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Badge>
      </div>

      <div className="relative">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const StepIcon = step.icon
            const isCompleted = index <= currentStepIndex
            const isCurrent = index === currentStepIndex

            return (
              <div key={step.id} className="flex flex-col items-center relative">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                    ${
                      isCompleted
                        ? `bg-${step.color}-100 border-${step.color}-500 text-${step.color}-700`
                        : "bg-gray-100 border-gray-300 text-gray-400"
                    }
                    ${isCurrent ? "ring-4 ring-blue-100 scale-110" : ""}
                  `}
                >
                  <StepIcon className="w-5 h-5" />
                </div>
                <span
                  className={`
                    text-xs mt-2 text-center font-medium
                    ${isCompleted ? "text-gray-900" : "text-gray-400"}
                  `}
                >
                  {step.label}
                </span>
                {index < steps.length - 1 && (
                  <div
                    className={`
                      absolute top-5 left-10 w-full h-0.5 transition-all duration-300
                      ${index < currentStepIndex ? "bg-green-500" : "bg-gray-300"}
                    `}
                    style={{ width: "calc(100% - 2.5rem)" }}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="text-xs text-gray-500 space-y-1">
        <p>
          📅 Order placed: {createdAt.toLocaleDateString()} at {createdAt.toLocaleTimeString()}
        </p>
        <p>
          🔄 Last updated: {updatedAt.toLocaleDateString()} at {updatedAt.toLocaleTimeString()}
        </p>
      </div>
    </div>
  )
}
