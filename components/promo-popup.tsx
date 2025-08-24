"use client"

import { useState, useEffect } from "react"
import { X, MessageCircle } from "lucide-react"

export default function PromoPopup() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Verificar si el popup ya fue cerrado anteriormente
    const popupClosed = localStorage.getItem("promoPopupClosed")
    if (popupClosed !== "true") {
      setIsOpen(true)
    }
  }, [])

  const closePopup = () => {
    console.log("Cerrando popup")
    setIsOpen(false)
    localStorage.setItem("promoPopupClosed", "true")
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closePopup} />

      {/* Popup */}
      <div className="relative w-[90%] max-w-md bg-gradient-to-br from-blue-600 to-indigo-800 rounded-xl overflow-hidden shadow-2xl z-10">
        {/* Botón para cerrar */}
        <button
          onClick={closePopup}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer z-20"
          aria-label="Cerrar popup"
        >
          <X className="h-5 w-5 text-white" />
        </button>

        {/* Contenido */}
        <div className="p-6 md:p-8">
          {/* Título */}
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">¡Oferta Especial!</h3>

          {/* Mensaje principal */}
          <div className="mb-6">
            <p className="text-xl md:text-2xl font-bold text-white mb-1">Consigue tu página web desde</p>
            <p className="text-3xl md:text-4xl font-extrabold text-white flex items-center">
              <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent animate-pulse">
                69.90 soles
              </span>
              <span className="text-white ml-2 text-lg">/ mes</span>
            </p>
          </div>

          {/* Características actualizadas según lo solicitado */}
          <ul className="space-y-2 mb-6">
            <li className="flex items-center text-white/90">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-300 mr-2"></div>
              <span>Diseño profesional y responsive</span>
            </li>
            <li className="flex items-center text-white/90">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-300 mr-2"></div>
              <span>Planes para mantenimiento mensual</span>
            </li>
            <li className="flex items-center text-white/90">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-300 mr-2"></div>
              <span>Soporte técnico 24/7</span>
            </li>
          </ul>

          {/* Enlace directo a WhatsApp */}
          <a
            href="https://wa.me/51972728663"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-3 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-center font-medium transition-all duration-300 shadow-lg cursor-pointer z-20"
            style={{ cursor: "pointer" }}
          >
            <div className="flex items-center justify-center gap-2">
              <MessageCircle className="h-5 w-5" />
              <span>Contactar por WhatsApp</span>
            </div>
          </a>

          {/* Texto de tiempo limitado */}
          <p className="text-center text-white/70 text-sm mt-4">Oferta por tiempo limitado. Aprovecha ahora.</p>
        </div>
      </div>
    </div>
  )
}
