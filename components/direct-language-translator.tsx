"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function DirectLanguageTranslator() {
  const [currentLanguage, setCurrentLanguage] = useState<"es" | "en">("es")

  // Detectar si estamos en una página traducida por Google Translate
  useEffect(() => {
    // Verificar si estamos en una página de Google Translate
    const isInGoogleTranslate = () => {
      return (
        window.location.hostname.includes("translate.goog") ||
        window.location.href.includes("translate.google") ||
        document.documentElement.lang === "en" ||
        document.querySelector('html[lang="en"]') !== null
      )
    }

    // Verificar si hay una preferencia guardada en localStorage
    const savedLanguage = localStorage.getItem("preferredLanguage")

    if (isInGoogleTranslate() || savedLanguage === "en") {
      setCurrentLanguage("en")
      // Añadir clase al body para aplicar estilos específicos
      document.body.classList.add("translated-page")
    } else {
      setCurrentLanguage("es")
      document.body.classList.remove("translated-page")
    }
  }, [])

  const handleLanguageChange = (lang: "es" | "en") => {
    // Guardar la preferencia en localStorage
    localStorage.setItem("preferredLanguage", lang)

    if (lang === "en") {
      // Añadir clase al body para aplicar estilos específicos
      document.body.classList.add("translated-page")

      // Obtener la URL actual
      const currentUrl = window.location.href

      // Si ya estamos en Google Translate, extraer la URL original
      let originalUrl = currentUrl
      if (currentUrl.includes("translate.google")) {
        // Extraer la URL original de la URL de Google Translate
        const urlParams = new URLSearchParams(new URL(currentUrl).search)
        const encodedUrl = urlParams.get("u")
        if (encodedUrl) {
          originalUrl = decodeURIComponent(encodedUrl)
        }
      }

      // Crear la URL de Google Translate
      const translateUrl = `https://translate.google.com/translate?sl=es&tl=en&u=${encodeURIComponent(originalUrl)}`

      // Redirigir a la URL traducida
      window.location.href = translateUrl
    } else {
      // Remover clase del body
      document.body.classList.remove("translated-page")

      // Si estamos en Google Translate, extraer la URL original
      if (window.location.href.includes("translate.google")) {
        const urlParams = new URLSearchParams(new URL(window.location.href).search)
        const encodedUrl = urlParams.get("u")
        if (encodedUrl) {
          window.location.href = decodeURIComponent(encodedUrl)
          return
        }
      }

      // Si no estamos en Google Translate, simplemente recarga la página
      window.location.reload()
    }

    setCurrentLanguage(lang)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="w-8 h-8 rounded-full overflow-hidden p-0">
          {currentLanguage === "es" ? (
            <Image
              src="https://flagcdn.com/pe.svg"
              alt="Bandera de Perú"
              width={24}
              height={24}
              className="w-full h-full object-cover"
            />
          ) : (
            <Image
              src="https://flagcdn.com/us.svg"
              alt="USA Flag"
              width={24}
              height={24}
              className="w-full h-full object-cover"
            />
          )}
          <span className="sr-only">Cambiar idioma</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-black/70 backdrop-blur-sm border border-white/10 w-40">
        <DropdownMenuItem
          className={`flex items-center gap-2 ${currentLanguage === "es" ? "bg-white/10" : ""}`}
          onClick={() => handleLanguageChange("es")}
        >
          <div className="w-6 h-4 flex-shrink-0">
            <Image
              src="https://flagcdn.com/pe.svg"
              alt="Bandera de Perú"
              width={24}
              height={16}
              className="w-full h-full object-cover"
            />
          </div>
          <span>Español</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          className={`flex items-center gap-2 ${currentLanguage === "en" ? "bg-white/10" : ""}`}
          onClick={() => handleLanguageChange("en")}
        >
          <div className="w-6 h-4 flex-shrink-0">
            <Image
              src="https://flagcdn.com/us.svg"
              alt="USA Flag"
              width={24}
              height={16}
              className="w-full h-full object-cover"
            />
          </div>
          <span>English</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
