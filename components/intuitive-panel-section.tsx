"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import ParticlesAnimation from "./particles-animation"
import { BrowserPreview } from "./browser-preview"

export default function IntuitivePanelSection() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-[#0A0A0A] to-[#111827]">
      {/* Particles animation */}
      <div className="absolute inset-0 z-0 opacity-20">
        <ParticlesAnimation
          particleCount={60}
          particleColors={["#3b82f6", "#60a5fa", "#93c5fd"]}
          connectParticles={true}
          interactive={true}
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <Badge className="mb-4 bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors">
            Experiencia intuitiva
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
            Panel de Control <span className="text-blue-400">Intuitivo y Potente</span>
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Gestiona tus proyectos de diseño con facilidad gracias a nuestro panel intuitivo. Visualiza el progreso,
            comunícate con diseñadores y mantén el control de tus proyectos en un solo lugar.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Glow effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-20 blur-xl"></div>

          {/* Browser preview */}
          <div className="relative">
            <BrowserPreview />
          </div>
        </motion.div>

        <div className="mt-16 text-center">
          <Button size="lg" className="group bg-blue-600 hover:bg-blue-700">
            Explorar Panel
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
