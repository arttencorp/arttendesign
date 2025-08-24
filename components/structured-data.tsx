"use client"

import { useEffect } from "react"

interface StructuredDataProps {
  data: Record<string, any>
}

export default function StructuredData({ data }: StructuredDataProps) {
  useEffect(() => {
    // Crear o actualizar el script de datos estructurados
    let scriptElement = document.querySelector('script[type="application/ld+json"]')
    if (scriptElement) {
      scriptElement.textContent = JSON.stringify(data)
    } else {
      scriptElement = document.createElement("script")
      scriptElement.setAttribute("type", "application/ld+json")
      scriptElement.textContent = JSON.stringify(data)
      document.head.appendChild(scriptElement)
    }

    // Limpiar al desmontar
    return () => {
      const script = document.querySelector('script[type="application/ld+json"]')
      if (script) {
        script.remove()
      }
    }
  }, [data])

  return null
}
