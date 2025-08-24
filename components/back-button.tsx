"use client"

import { useRouter } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BackButtonProps {
  href?: string
  label?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
}

export function BackButton({
  href = "/dashboard/admin",
  label = "Volver al Dashboard",
  variant = "outline",
}: BackButtonProps) {
  const router = useRouter()

  const handleClick = () => {
    if (href) {
      router.push(href)
    } else {
      router.back()
    }
  }

  return (
    <Button variant={variant} size="sm" className="flex items-center gap-1 mb-4" onClick={handleClick}>
      <ChevronLeft className="h-4 w-4" />
      <span>{label}</span>
    </Button>
  )
}
