"use client"

import { motion } from "framer-motion"
import { ArrowRight, Check, DollarSign, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PricingPreviewSection() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="container relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left column - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Tú le pones el precio a tus solicitudes</h2>
              <p className="text-xl text-muted-foreground">
                En ArttenDesign tú decides cuánto quieres pagar. Nuestros profesionales revisarán tu solicitud y
                trabajarán en ella.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="bg-primary/20 p-2 rounded-full mt-0.5">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Establece tu presupuesto</h3>
                  <p className="text-muted-foreground">Define el valor que consideras justo para tu proyecto.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-primary/20 p-2 rounded-full mt-0.5">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Profesionales calificados</h3>
                  <p className="text-muted-foreground">
                    Nuestros diseñadores revisarán tu solicitud y comenzarán a trabajar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-primary/20 p-2 rounded-full mt-0.5">
                  <Check className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Recibe tu servicio</h3>
                  <p className="text-muted-foreground">
                    Solo espera y verás llegar tu diseño finalizado en poco tiempo.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button asChild size="lg" className="group">
                <Link href="/login">
                  Comenzar ahora
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right column - Browser preview */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="rounded-lg overflow-hidden border border-white/10 shadow-2xl">
              {/* Browser chrome */}
              <div className="bg-gray-900 p-3 flex items-center gap-2 border-b border-white/10">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-gray-800 rounded-md px-3 py-1 text-xs text-gray-400 flex items-center gap-2 w-[280px] sm:w-[320px]">
                    <span className="truncate">arttencorp.com/dashboard/cliente/nuevo-proyecto</span>
                  </div>
                </div>
              </div>

              {/* Browser content */}
              <div className="bg-[#0a1025] p-8 md:p-12 flex flex-col items-center justify-center min-h-[400px]">
                {/* Progress indicator */}
                <div className="w-full max-w-md flex justify-center mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <div className="w-12 h-1 bg-blue-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-gray-700"></div>
                    <div className="w-12 h-1 bg-gray-700/50"></div>
                    <div className="w-3 h-3 rounded-full bg-gray-700"></div>
                  </div>
                </div>

                <div className="w-full max-w-md space-y-6">
                  <div className="text-center space-y-2">
                    <h3 className="text-2xl font-bold">¿Cómo se llamará tu proyecto?</h3>
                    <p className="text-gray-400">
                      Dale un nombre descriptivo que ayude a los diseñadores a entender tu visión.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-gray-900/50 border border-gray-800 rounded-md p-3 text-gray-300">
                      Ej: Rediseño de sitio web para mi empresa
                    </div>

                    <button className="w-full bg-blue-600 hover:bg-blue-700 transition-colors py-3 rounded-md text-white font-medium flex items-center justify-center gap-2">
                      Continuar
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
