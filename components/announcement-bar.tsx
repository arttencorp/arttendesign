"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)
  const [hasBeenDismissed, setHasBeenDismissed] = useState(false)

  useEffect(() => {
    // Verificar si el usuario ya ha cerrado el anuncio anteriormente
    const dismissed = localStorage.getItem("announcementDismissed")
    if (dismissed === "true") {
      setIsVisible(false)
      setHasBeenDismissed(true)
    }
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    setHasBeenDismissed(true)
    // Guardar preferencia del usuario
    localStorage.setItem("announcementDismissed", "true")
  }

  if (!isVisible) return null

  return (
    <div className="announcement-bar bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 relative">
      <div className="container mx-auto flex justify-center items-center">
        <p className="text-center text-sm font-medium">
          Sitio web en desarrollo, algunas funciones pueden no estar disponibles. Contáctanos
        </p>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20"
          onClick={handleDismiss}
          aria-label="Cerrar anuncio"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
