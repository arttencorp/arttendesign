"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

declare global {
  interface Window {
    googleTranslateElementInit: () => void
    google: any
  }
}

export default function FlagLanguageSelector() {
  const [currentLanguage, setCurrentLanguage] = useState("es")
  const [isLoaded, setIsLoaded] = useState(false)
  const translateElementRef = useRef<HTMLDivElement>(null)

  // Función para cambiar el idioma directamente
  const changeLanguage = (langCode: string) => {
    if (!isLoaded || !window.google || !window.google.translate) return

    // Método 1: Intentar usar la API directamente
    try {
      const translateElement = document.querySelector(".goog-te-combo") as HTMLSelectElement
      if (translateElement) {
        translateElement.value = langCode
        translateElement.dispatchEvent(new Event("change"))
        setCurrentLanguage(langCode)
        return
      }
    } catch (error) {
      console.error("Error changing language with method 1:", error)
    }

    // Método 2: Usar la función doGoogleLanguageTranslator
    try {
      if (window.doGoogleLanguageTranslator) {
        window.doGoogleLanguageTranslator(langCode)
        setCurrentLanguage(langCode)
        return
      }
    } catch (error) {
      console.error("Error changing language with method 2:", error)
    }

    // Método 3: Crear un nuevo elemento y hacer clic en él
    try {
      // Reinicializar el elemento de traducción
      if (translateElementRef.current) {
        translateElementRef.current.innerHTML = ""
        window.googleTranslateElementInit()

        // Esperar un momento para que se inicialice
        setTimeout(() => {
          const translateElement = document.querySelector(".goog-te-combo") as HTMLSelectElement
          if (translateElement) {
            translateElement.value = langCode
            translateElement.dispatchEvent(new Event("change"))
            setCurrentLanguage(langCode)
          }
        }, 300)
      }
    } catch (error) {
      console.error("Error changing language with method 3:", error)
    }
  }

  useEffect(() => {
    // Definir la función doGoogleLanguageTranslator
    window.doGoogleLanguageTranslator = (lang: string) => {
      const teCombo = document.querySelector(".goog-te-combo") as HTMLSelectElement
      if (teCombo) {
        teCombo.value = lang
        // Disparar eventos para asegurar que Google Translate responda
        teCombo.dispatchEvent(new Event("change"))
        teCombo.dispatchEvent(new MouseEvent("change"))
        teCombo.dispatchEvent(new KeyboardEvent("change"))
      }
    }

    // Definir la función de inicialización que Google Translate utilizará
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
      setIsLoaded(true)
    }

    // Cargar el script de Google Translate si no está ya cargado
    if (!document.querySelector('script[src*="translate.google.com/translate_a"]')) {
      const script = document.createElement("script")
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
      script.async = true
      script.defer = true
      document.body.appendChild(script)

      script.onload = () => {
        // El script se ha cargado, pero esperamos a que Google Translate se inicialice
        const checkInterval = setInterval(() => {
          if (window.google && window.google.translate) {
            clearInterval(checkInterval)
            setIsLoaded(true)
          }
        }, 100)

        // Limpiar el intervalo después de 10 segundos para evitar bucles infinitos
        setTimeout(() => clearInterval(checkInterval), 10000)
      }
    } else if (window.google && window.google.translate) {
      // El script ya está cargado
      window.googleTranslateElementInit()
    }

    return () => {
      // Limpiar
      delete window.googleTranslateElementInit
      delete window.doGoogleLanguageTranslator
    }
  }, [])

  // Función para manejar el cambio de idioma desde la UI
  const handleLanguageChange = (langCode: string) => {
    changeLanguage(langCode)
  }

  return (
    <div className="relative">
      {/* Elemento para Google Translate (oculto pero funcional) */}
      <div id="google_translate_element" ref={translateElementRef} className="hidden"></div>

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
            onClick={() => handleLanguageChange("es")}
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
            onClick={() => handleLanguageChange("en")}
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

// Declarar las funciones globales para TypeScript
declare global {
  interface Window {
    doGoogleLanguageTranslator: (lang: string) => void
  }
}
