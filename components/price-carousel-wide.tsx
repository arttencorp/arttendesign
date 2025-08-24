"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Check, ArrowRight, Star, Zap, Shield, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

// Definir los planes
const plans = [
  {
    id: 1,
    name: "Básico",
    price: "S/. 69.90",
    description: "Ideal para emprendimientos pequeños",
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
    icon: <Zap className="h-5 w-5" />,
    deliveryTime: "7 días",
  },
  {
    id: 2,
    name: "Profesional",
    price: "S/. 149.90",
    description: "Para empresas como hoteles y restaurantes",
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
    icon: <Star className="h-5 w-5" />,
    deliveryTime: "14 días",
  },
  {
    id: 3,
    name: "Empresarial",
    price: "Cotizable",
    description: "Ideal para empresas de otros rubros que desean sistemas personalizados",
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
    icon: <Shield className="h-5 w-5" />,
    deliveryTime: "21 días",
  },
]

export default function PriceCarouselWide() {
  const [currentIndex, setCurrentIndex] = useState(1) // Comenzar con el plan profesional
  const [autoplay, setAutoplay] = useState(true)
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null)
  const autoplayRef = useRef<NodeJS.Timeout | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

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

  // Efecto parallax al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const scrollPosition = window.scrollY
        const containerPosition = containerRef.current.offsetTop
        const offset = scrollPosition - containerPosition

        if (offset > -500 && offset < 500) {
          const elements = containerRef.current.querySelectorAll(".parallax-element")
          elements.forEach((el, index) => {
            const speed = index % 2 === 0 ? 0.05 : -0.05
            const yPos = offset * speed
            ;(el as HTMLElement).style.transform = `translateY(${yPos}px)`
          })
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      className="py-16 md:py-24 relative overflow-hidden w-full bg-gradient-to-b from-black via-blue-950/20 to-black"
      ref={containerRef}
    >
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent parallax-element" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-purple-500/20 to-transparent parallax-element" />

        <div className="absolute -top-20 -right-20 h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-[120px] parallax-element" />
        <div className="absolute -bottom-20 -left-20 h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-[120px] parallax-element" />

        {/* Patrones de código en el fondo */}
        <div className="absolute top-10 left-10 text-blue-500/10 text-xs font-mono parallax-element">
          {'<div class="pricing">'}
          <br />
          {"  <section>"}
          <br />
          {"    <h2>Planes</h2>"}
          <br />
          {"  </section>"}
          <br />
          {"</div>"}
        </div>

        <div className="absolute bottom-10 right-10 text-purple-500/10 text-xs font-mono parallax-element">
          {".pricing-card {"}
          <br />
          {"  display: flex;"}
          <br />
          {"  background: gradient;"}
          <br />
          {"  border-radius: 12px;"}
          <br />
          {"}"}
        </div>

        {/* Líneas decorativas */}
        <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent parallax-element" />
        <div className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent parallax-element" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Planes de Diseño Web a medida para tu empresa
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Selecciona el plan que mejor se adapte a tus necesidades y comienza a destacar en el mundo digital.
          </p>
        </motion.div>

        <div className="flex justify-center items-center gap-4 mb-8">
          {plans.map((plan, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index)
                handleInteraction()
              }}
              className="group relative"
              aria-label={`Ver plan ${plan.name}`}
            >
              <div
                className={`w-12 h-1 rounded-full transition-all duration-500 ${
                  index === currentIndex
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 scale-125"
                    : "bg-gray-700 group-hover:bg-gray-500"
                }`}
              />

              <div
                className={`absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-medium transition-all duration-300 ${
                  index === currentIndex ? "opacity-100" : "opacity-0 group-hover:opacity-70"
                }`}
              >
                {plan.name}
              </div>
            </button>
          ))}
        </div>

        <div className="relative mt-16">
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
                const isHovered = hoveredPlan === index

                return (
                  <motion.div
                    key={plan.id}
                    className={`relative ${isActive ? "md:scale-105 z-10" : "scale-95 opacity-70"} transition-all duration-500`}
                    onHoverStart={() => setHoveredPlan(index)}
                    onHoverEnd={() => setHoveredPlan(null)}
                    whileHover={{ y: -10 }}
                  >
                    <div
                      className={`group h-full rounded-2xl overflow-hidden border border-white/10 bg-black/30 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/20 ${
                        isActive ? "shadow-lg shadow-primary/5" : ""
                      }`}
                    >
                      {/* Efecto de brillo en el borde al hacer hover */}
                      <div
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${plan.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                      />

                      {plan.popular && (
                        <div className="absolute top-0 right-0">
                          <div className="bg-gradient-to-r from-primary to-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg rounded-tr-lg shadow-lg">
                            Más Popular
                          </div>
                        </div>
                      )}

                      <div className="p-6 md:p-8 relative">
                        <div className="mb-6">
                          <div
                            className={`inline-flex items-center justify-center p-2 rounded-full bg-gradient-to-r ${plan.color} mb-4`}
                          >
                            {plan.icon}
                          </div>

                          <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                          <div className="flex items-end gap-1 mb-2">
                            <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
                              {plan.price}
                            </span>
                            <span className="text-white/70 mb-1">/proyecto</span>
                          </div>
                          <p className="text-white/70">{plan.description}</p>
                        </div>

                        <div className="space-y-3 mb-8">
                          {plan.features.map((feature, i) => (
                            <motion.div
                              key={i}
                              className="flex items-start gap-2"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{
                                opacity: isActive || isHovered ? 1 : 0.7,
                                x: 0,
                                transition: { delay: i * 0.1 },
                              }}
                            >
                              <div className={`bg-gradient-to-r ${plan.color} p-1 rounded-full mt-0.5 shrink-0`}>
                                <Check className="h-3 w-3 text-white" />
                              </div>
                              <span className="text-sm text-white/90">{feature}</span>
                            </motion.div>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 mb-6 text-white/70 text-sm">
                          <Clock className="h-4 w-4" />
                          <span>Tiempo de entrega: {plan.deliveryTime}</span>
                        </div>

                        <Button
                          asChild
                          className={`w-full bg-gradient-to-r ${plan.color} ${plan.hoverColor} transition-all duration-300 hover:shadow-lg hover:scale-[1.02] border-0 relative overflow-hidden group`}
                        >
                          <a
                            href="https://wa.me/51972728663"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2"
                          >
                            <span className="relative z-10">Seleccionar plan</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 relative z-10" />

                            {/* Efecto de brillo al hacer hover */}
                            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>

          <button
            onClick={() => {
              prevPlan()
              handleInteraction()
            }}
            className="absolute -left-5 md:left-0 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-110 z-20"
            aria-label="Plan anterior"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={() => {
              nextPlan()
              handleInteraction()
            }}
            className="absolute -right-5 md:right-0 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-sm border border-white/10 transition-all duration-300 hover:scale-110 z-20"
            aria-label="Siguiente plan"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Sección de testimonios */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-20 bg-gradient-to-r from-blue-900/20 via-indigo-900/20 to-blue-900/20 rounded-2xl p-8 border border-white/10"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-white/20">
              <Image
                src="/placeholder.svg?height=96&width=96"
                alt="Cliente satisfecho"
                width={96}
                height={96}
                className="object-cover"
              />
            </div>

            <div className="flex-1">
              <p className="text-lg md:text-xl italic text-white/90 mb-4">
                "El servicio de diseño web superó todas mis expectativas. Mi negocio ha crecido un 40% desde que
                lanzamos el nuevo sitio. La inversión valió cada centavo."
              </p>
              <div>
                <p className="font-bold text-white">Carlos Mendoza</p>
                <p className="text-white/70 text-sm">CEO, Innovatech Solutions</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA final */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-xl text-white/80 mb-6">
            ¿No encuentras lo que buscas? Podemos crear un plan personalizado para ti.
          </p>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="bg-transparent border border-white/20 hover:bg-white/10 hover:border-white/30 transition-all duration-300"
          >
            <a href="https://wa.me/51972728663" target="_blank" rel="noopener noreferrer">
              Contactar para plan personalizado
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
