"use client"

import { useEffect } from "react"
import { Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DirectTranslate() {
  useEffect(() => {
    // Crear el elemento script para Google Translate
    const addScript = () => {
      const script = document.createElement("script")
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
      script.async = true
      document.body.appendChild(script)

      // Definir la función de inicialización global
      window.googleTranslateElementInit = () => {
        ;new (window as any).google.translate.TranslateElement(
          {
            pageLanguage: "es",
            includedLanguages: "en,es",
            layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          "google_translate_element",
        )
      }
    }

    // Verificar si el script ya existe para evitar duplicados
    if (!document.querySelector('script[src*="translate.google.com/translate_a"]')) {
      addScript()
    } else {
      // Si el script ya existe, solo reinicializar el elemento
      if (window.googleTranslateElementInit) {
        window.googleTranslateElementInit()
      }
    }

    return () => {
      // Limpiar la función global al desmontar el componente
      delete window.googleTranslateElementInit
    }
  }, [])

  return (
    <div className="flex items-center">
      <Button variant="ghost" size="icon" className="mr-1 text-white hover:bg-white/10">
        <Globe className="h-5 w-5" />
      </Button>
      <div id="google_translate_element"></div>
    </div>
  )
}
