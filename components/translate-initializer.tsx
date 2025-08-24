"use client"

import { useEffect } from "react"

export default function TranslateInitializer() {
  useEffect(() => {
    // Función para verificar si la traducción está activa
    const checkTranslation = () => {
      const body = document.body
      if (body.classList.contains("translated-ltr") || body.classList.contains("translated-rtl")) {
        // La traducción está activa, asegurarse de que el texto siga siendo legible
        const elements = document.querySelectorAll("p, h1, h2, h3, h4, h5, h6, span, a, button, label")
        elements.forEach((el) => {
          if (el instanceof HTMLElement) {
            el.classList.add("translated-content")
          }
        })
      }
    }

    // Verificar periódicamente
    const interval = setInterval(checkTranslation, 1000)

    // Limpiar el intervalo cuando el componente se desmonte
    return () => clearInterval(interval)
  }, [])

  return null
}
