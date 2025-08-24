"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"

// Simplificar la interfaz de props para eliminar la selección de país
interface PreloaderProps {
  onComplete: () => void
}

// Simplificar los mensajes de carga a uno solo
const loadingMessage = "Cargando ArttenDesign..."

// Reemplazar todo el componente Preloader with this versión simplificada
export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Acelerar la simulación de carga
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 5 // Incremento más rápido (5% en lugar de 1%)

        if (newProgress >= 100) {
          clearInterval(interval)
          // Completar automáticamente después de un breve retraso
          setTimeout(() => {
            onComplete()
          }, 300)
          return 100
        }

        return newProgress
      })
    }, 20) // Intervalo más corto (20ms en lugar de 40ms)

    return () => {
      clearInterval(interval)
    }
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        background: "linear-gradient(135deg, #000000 0%, #0f172a 50%, #1e293b 100%)",
      }}
    >
      <motion.div
        className="flex flex-col items-center justify-center gap-6 px-4 z-10"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ARTTENLOGOPNG-aKFKENDEI6HRNKJYsilR99a5pAu2Sv.png"
            alt="ArttenDesign Logo"
            width={50}
            height={50}
            className="w-12 h-12"
          />
          <span className="text-4xl">
            <span className="font-light">Artten</span>
            <span className="font-bold">Design</span>
          </span>
        </div>

        <div className="w-full max-w-md">
          <div className="h-2 w-full bg-gray-800/50 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gray-400"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeInOut" }}
            />
          </div>
          <div className="flex justify-center mt-4 text-gray-300">
            <span>{loadingMessage}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
