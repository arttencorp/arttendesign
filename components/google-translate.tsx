"use client"

import { useEffect } from "react"
import Script from "next/script"

declare global {
  interface Window {
    googleTranslateElementInit: () => void
  }
}

export default function GoogleTranslate() {
  useEffect(() => {
    // Definir la función de inicialización que Google Translate utilizará
    window.googleTranslateElementInit = () => {
      ;new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: "es", // Idioma original de tu sitio
          includedLanguages: "en,es", // Idiomas disponibles para traducción
          layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        "google_translate_element",
      )
    }
  }, [])

  return (
    <>
      {/* Contenedor donde se renderizará el widget */}
      <div id="google_translate_element" className="google-translate-container"></div>

      {/* Script de Google Translate */}
      <Script
        src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
      />

      {/* Estilos para mejorar la apariencia del widget */}
      <style jsx global>{`
        /* Ocultar el logo de Google y algunos elementos innecesarios */
        .goog-te-gadget-icon,
        .goog-te-menu-value span:nth-child(3),
        .goog-te-menu-value span:nth-child(4),
        .goog-te-menu-value span:nth-child(5) {
          display: none !important;
        }
        
        /* Estilizar el selector de idioma */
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
        
        .goog-te-menu-value {
          color: white !important;
          display: flex !important;
          align-items: center !important;
        }
        
        .goog-te-menu-value span:first-child {
          margin-right: 4px !important;
        }
        
        /* Estilizar el dropdown */
        .goog-te-menu-frame {
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2) !important;
          border-radius: 8px !important;
        }
        
        /* Ajustar la barra superior que aparece cuando el sitio está traducido */
        .goog-te-banner-frame {
          box-shadow: 0 1px 8px rgba(0, 0, 0, 0.2) !important;
        }
        
        /* Ajustar el cuerpo cuando la barra de traducción está visible */
        body {
          top: 0 !important;
        }
        
        /* Ocultar la barra superior de Google Translate */
        .skiptranslate iframe {
          visibility: hidden !important;
        }
      `}</style>
    </>
  )
}
