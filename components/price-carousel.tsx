"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

// Definir los planes
const plans = [
  {
    id: 1,
    name: "Básico",
    price: "S/. 499",
    description: "Ideal para pequeños negocios que buscan establecer presencia online",
    features: [
      "Diseño web responsive",
      "Hasta 5 páginas",
      "Formulario de contacto",
      "Integración con redes sociales",
      "Optimización SEO básica",
    ],
    popular: false,
    color: "from-blue-500 to-indigo-600",
    hoverColor: "group-hover:from-blue-600 group-hover:to-indigo-700",
  },
  {
    id: 2,
    name: "Profesional",
    price: "S/. 999",
    description: "Perfecto para empresas en crecimiento que necesitan funcionalidades avanzadas",
    features: [
      "Todo lo del plan Básico",
      "Hasta 10 páginas",
      "Panel de administración",
      "Blog integrado",
      "Optimización SEO avanzada",
      "Análisis de tráfico",
    ],
    popular: true,
    color: "from-indigo-600 to-purple-700",
    hoverColor: "group-hover:from-indigo-700 group-hover:to-purple-800",
  },
  {
    id: 3,
    name: "Empresarial",
    price: "S/. 1,999",
    description: "Solución completa para empresas que requieren máximo rendimiento",
    features: [
      "Todo lo del plan Profesional",
      "Páginas ilimitadas",
      "E-commerce integrado",
      "Sistema de reservas/citas",
      "Integraciones API personalizadas",
      "Soporte prioritario",
      "Mantenimiento mensual",
    ],
    popular: false,
    color: "from-purple-600 to-pink-600",
    hoverColor: "group-hover:from-purple-700 group-hover:to-pink-700",
  },
]

export default function PriceCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const autoplayRef = useRef<NodeJS.Timeout | null>(null)

  // Función para avanzar al siguiente plan
  const nextPlan = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % plans.length)
  }

  // Función para retroceder al plan anterior
  const prevPlan = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + plans.length) % plans.length)
  }

  // Configurar autoplay
  useEffect(() => {
    if (autoplay) {
      autoplayRef.current = setInterval(() => {
        nextPlan()
      }, 5000)
    }

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current)
      }
    }
  }, [autoplay, currentIndex])

  // Pausar autoplay al interactuar
  const handleInteraction = () => {
    setAutoplay(false)
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current)
    }

    // Reanudar después de 10 segundos de inactividad
    setTimeout(() => {
      setAutoplay(true)
    }, 10000)
  }

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Planes de Diseño Web a medida para tu empresa
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Selecciona el plan que mejor se adapte a tus necesidades y comienza a destacar en el mundo digital.
          </p>
        </div>

        <div className="flex justify-center items-center gap-4 mb-8">
          {plans.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index)
                handleInteraction()
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-primary scale-125" : "bg-gray-400/30"
              }`}
              aria-label={`Ver plan ${index + 1}`}
            />
          ))}
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-3 gap-8"
            >
              {plans.map((plan, index) => {
                const isActive = index === currentIndex
                return (
                  <div
                    key={plan.id}
                    className={`relative ${isActive ? "md:scale-105 z-10" : "scale-95 opacity-70"} transition-all duration-500`}
                  >
                    <div
                      className={`group h-full rounded-2xl overflow-hidden border border-white/10 bg-black/30 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/20 ${
                        isActive ? "shadow-lg shadow-primary/5" : ""
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute top-0 right-0">
                          <div className="bg-gradient-to-r from-primary to-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg rounded-tr-lg shadow-lg">
                            Más Popular
                          </div>
                        </div>
                      )}

                      <div className="p-6 md:p-8">
                        <div className="mb-6">
                          <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                          <div className="flex items-end gap-1 mb-2">
                            <span className="text-4xl font-bold">{plan.price}</span>
                            <span className="text-muted-foreground mb-1">/proyecto</span>
                          </div>
                          <p className="text-muted-foreground">{plan.description}</p>
                        </div>

                        <div className="space-y-3 mb-8">
                          {plan.features.map((feature, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <div className={`bg-gradient-to-r ${plan.color} p-1 rounded-full mt-0.5 shrink-0`}>
                                <Check className="h-3 w-3 text-white" />
                              </div>
                              <span className="text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>

                        <Button
                          asChild
                          className={`w-full bg-gradient-to-r ${plan.color} ${plan.hoverColor} transition-all duration-300 hover:shadow-lg hover:scale-[1.02] border-0`}
                        >
                          <Link href="/login" className="flex items-center justify-center gap-2">
                            Seleccionar plan
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          </AnimatePresence>

          <button
            onClick={() => {
              prevPlan()
              handleInteraction()
            }}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-110 z-20"
            aria-label="Plan anterior"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={() => {
              nextPlan()
              handleInteraction()
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-110 z-20"
            aria-label="Siguiente plan"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Elementos decorativos */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-[120px]" />

        {/* Líneas decorativas */}
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>
    </section>
  )
}
