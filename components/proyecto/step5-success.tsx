"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"

import { Button } from "@/components/ui/button"

interface Step5Props {
  goToDashboard: () => void
}

export function Step5Success({ goToDashboard }: Step5Props) {
  useEffect(() => {
    // Redirigir automáticamente después de 5 segundos
    const timeout = setTimeout(() => {
      goToDashboard()
    }, 5000)

    return () => clearTimeout(timeout)
  }, [goToDashboard])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 15,
          duration: 0.8,
        }}
        className="w-full max-w-md text-center"
      >
        <div className="flex justify-center mb-6">
          <CheckCircle className="h-24 w-24 text-green-500" />
        </div>

        <h1 className="text-5xl font-bold mb-6">¡Tu proyecto fue publicado!</h1>

        <p className="text-xl text-muted-foreground mb-8">
          Los diseñadores ya pueden ver tu propuesta y pronto recibirás respuestas.
        </p>

        <Button size="lg" onClick={goToDashboard} className="w-full py-6 text-lg">
          Ir al Dashboard
        </Button>

        <p className="mt-4 text-sm text-muted-foreground">Serás redirigido automáticamente en unos segundos...</p>
      </motion.div>
    </div>
  )
}
