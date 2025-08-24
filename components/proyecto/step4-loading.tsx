"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function Step4Loading() {
  const [loadingPhase, setLoadingPhase] = useState(1)
  const [progress, setProgress] = useState(0)

  const loadingMessages = [
    "Subiendo tu propuesta...",
    "Ya casi diseñamos tu futuro...",
    "Preparando todo para los diseñadores...",
  ]

  useEffect(() => {
    // Simulamos el progreso de carga
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 1
      })
    }, 30)

    // Cambiamos las fases de carga
    const phaseTimeout1 = setTimeout(() => {
      setLoadingPhase(2)
    }, 1000)

    const phaseTimeout2 = setTimeout(() => {
      setLoadingPhase(3)
    }, 2000)

    return () => {
      clearInterval(interval)
      clearTimeout(phaseTimeout1)
      clearTimeout(phaseTimeout2)
    }
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="w-full max-w-md text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl font-bold mb-8">{loadingMessages[loadingPhase - 1]}</h2>

          <div className="relative h-4 bg-background/50 backdrop-blur-sm rounded-full overflow-hidden border border-white/20">
            <motion.div
              className="absolute top-0 left-0 h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <p className="mt-4 text-muted-foreground">{progress}%</p>
        </motion.div>
      </div>
    </div>
  )
}
