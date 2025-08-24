"use client"

import { useState, useEffect } from "react"
import { Instagram, X, Facebook, Youtube } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import "../app/social-float.css"

export function SocialFloat() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Mostrar después de desplazarse 300px
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Botón de Instagram */}
          <a
            href="https://instagram.com/arttendesign"
            target="_blank"
            rel="noopener noreferrer"
            className="social-float-button bg-gradient-to-br from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600"
            aria-label="Síguenos en Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>

          {/* Botón de Twitter/X */}
          <a
            href="https://twitter.com/arttendesign"
            target="_blank"
            rel="noopener noreferrer"
            className="social-float-button bg-black hover:bg-gray-900 border border-gray-700"
            aria-label="Síguenos en Twitter/X"
          >
            <X className="h-5 w-5" />
          </a>

          {/* Botón de Facebook */}
          <a
            href="https://facebook.com/arttendesign"
            target="_blank"
            rel="noopener noreferrer"
            className="social-float-button bg-blue-600 hover:bg-blue-700"
            aria-label="Síguenos en Facebook"
          >
            <Facebook className="h-5 w-5" />
          </a>

          {/* Botón de YouTube */}
          <a
            href="https://youtube.com/channel/arttendesign"
            target="_blank"
            rel="noopener noreferrer"
            className="social-float-button bg-red-600 hover:bg-red-700"
            aria-label="Suscríbete a nuestro canal de YouTube"
          >
            <Youtube className="h-5 w-5" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
