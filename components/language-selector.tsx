"use client"

import { useEffect } from "react"
import { Globe } from "lucide-react"
import Script from "next/script"

declare global {
  interface Window {
    googleTranslateElementInit: () => void
  }
}

export default function LanguageSelector() {
  useEffect(() => {
    // Definir la función de inicialización que Google Translate utilizará
    window.googleTranslateElementInit = () => {
      ;new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: "es",
          includedLanguages: "en,es", // Solo incluimos inglés y español
          layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        "google_translate_element",
      )
    }
  }, [])

  return (
    <div className="relative flex items-center">
      <Globe className="h-5 w-5 mr-2 text-white" />
      <div id="google_translate_element" className="google-translate-container"></div>

      {/* Script de Google Translate */}
      <Script
        src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
      />

      {/* Estilos para mejorar la apariencia del widget */}
      <style jsx global>{`
        /* Estilos para el contenedor del widget */
        .google-translate-container {
          display: inline-block;
        }
        
        /* Ocultar el logo de Google */
        .goog-te-gadget-icon {
          display: none !important;
        }
        
        /* Estilos para el selector de idioma */
        .goog-te-gadget-simple {
          background-color: transparent !important;
          border: none !important;
          padding: 0 !important;
          font-size: 14px !important;
          line-height: 1.5 !important;
          color: white !important;
          display: flex !important;
          align-items: center !important;
        }
        
        /* Estilos para el texto del selector */
        .goog-te-menu-value {
          color: white !important;
          display: flex !important;
          align-items: center !important;
        }
        
        /* Ocultar elementos innecesarios del selector */
        .goog-te-menu-value span:nth-child(3),
        .goog-te-menu-value span:nth-child(4),
        .goog-te-menu-value span:nth-child(5) {
          display: none !important;
        }
        
        /* Estilos para el dropdown */
        .goog-te-menu-frame {
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2) !important;
          border-radius: 8px !important;
        }
        
        /* Ocultar la barra superior de Google Translate */
        .goog-te-banner-frame {
          display: none !important;
        }
        
        /* Ajustar el cuerpo cuando la barra de traducción está visible */
        body {
          top: 0 !important;
        }
        
        /* Ocultar la barra superior de Google Translate */
        .skiptranslate {
          display: none !important;
        }
      `}</style>
    </div>
  )
}
