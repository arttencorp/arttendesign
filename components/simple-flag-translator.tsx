"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Definir la interfaz para la ventana global
declare global {
  interface Window {
    googleTranslateElementInit: () => void
    google: any
  }
}

export default function SimpleFlagTranslator() {
  const [currentLanguage, setCurrentLanguage] = useState("es")

  useEffect(() => {
    // Función para cargar el script de Google Translate
    const loadGoogleTranslate = () => {
      // Verificar si el script ya está cargado
      if (document.querySelector('script[src*="translate.google.com/translate_a"]')) {
        return
      }

      // Crear el elemento div para Google Translate
      const translateElement = document.createElement("div")
      translateElement.id = "google_translate_element"
      translateElement.style.display = "none"
      document.body.appendChild(translateElement)

      // Definir la función de inicialización
      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "es",
            includedLanguages: "en,es",
            autoDisplay: false,
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          },
          "google_translate_element",
        )
      }

      // Cargar el script de Google Translate
      const script = document.createElement("script")
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
      script.async = true
      document.body.appendChild(script)
    }

    loadGoogleTranslate()

    // Limpiar al desmontar
    return () => {
      delete window.googleTranslateElementInit
    }
  }, [])

  // Función para cambiar el idioma usando URL directa
  const changeLanguage = (lang: string) => {
    setCurrentLanguage(lang)

    // Método 1: Intentar usar el selector de Google Translate
    try {
      const selectElement = document.querySelector(".goog-te-combo") as HTMLSelectElement
      if (selectElement) {
        selectElement.value = lang
        selectElement.dispatchEvent(new Event("change"))
        return
      }
    } catch (error) {
      console.error("Error al cambiar idioma con método 1:", error)
    }

    // Método 2: Usar la URL directa de Google Translate
    try {
      if (lang === "es") {
        // Si es español (idioma original), recargar la página
        window.location.reload()
        return
      }

      // Para otros idiomas, usar la URL de traducción
      const currentUrl = window.location.href
      const translateUrl = `https://translate.google.com/translate?sl=es&tl=${lang}&u=${encodeURIComponent(currentUrl)}`
      window.location.href = translateUrl
    } catch (error) {
      console.error("Error al cambiar idioma con método 2:", error)
    }
  }

  return (
    <div className="relative">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
            {currentLanguage === "es" ? (
              <Image
                src="https://flagcdn.com/pe.svg"
                alt="Español"
                width={24}
                height={24}
                className="rounded-sm w-6 h-4 object-cover"
              />
            ) : (
              <Image
                src="https://flagcdn.com/us.svg"
                alt="English"
                width={24}
                height={24}
                className="rounded-sm w-6 h-4 object-cover"
              />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-black/70 backdrop-blur-sm border border-white/10 w-40">
          <DropdownMenuItem
            className="flex items-center gap-2 focus:bg-white/10 hover:bg-white/10"
            onClick={() => changeLanguage("es")}
          >
            <Image
              src="https://flagcdn.com/pe.svg"
              alt="Español"
              width={24}
              height={24}
              className="rounded-sm w-6 h-4 object-cover"
            />
            <span>Español</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="flex items-center gap-2 focus:bg-white/10 hover:bg-white/10"
            onClick={() => changeLanguage("en")}
          >
            <Image
              src="https://flagcdn.com/us.svg"
              alt="English"
              width={24}
              height={24}
              className="rounded-sm w-6 h-4 object-cover"
            />
            <span>English</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
