"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useAnimation, AnimatePresence } from "framer-motion"
import {
  Check,
  X,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Zap,
  Shield,
  Star,
  MessageCircle,
  Clock,
  DollarSign,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

// Componente para las características del plan con animación
const PlanFeature = ({ included, feature, delay }: { included: boolean; feature: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.4, delay }}
    viewport={{ once: true }}
    className="flex items-center gap-2 py-2"
  >
    {included ? (
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-1 rounded-full">
        <Check className="h-3.5 w-3.5 text-white flex-shrink-0" />
      </div>
    ) : (
      <div className="bg-gray-700/50 p-1 rounded-full">
        <X className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
      </div>
    )}
    <span className={`text-sm ${included ? "text-white" : "text-muted-foreground"}`}>{feature}</span>
  </motion.div>
)

// Componente para la etiqueta de popularidad con animación
const PopularBadge = () => (
  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg border border-blue-400/30 flex items-center gap-1">
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, repeatType: "loop" }}
    >
      <Sparkles className="h-3 w-3" />
    </motion.div>
    <span>MÁS POPULAR</span>
  </div>
)

// Planes disponibles actualizados
const plans = [
  {
    name: "Básico",
    price: {
      PEN: "S/. 69.90",
      USD: "$ 25",
    },
    description: "Ideal para pequeños negocios que buscan establecer presencia online",
    features: [
      { included: true, text: "Diseño responsive" },
      { included: true, text: "Hasta 5 páginas" },
      { included: true, text: "Formulario de contacto" },
      { included: true, text: "Optimización SEO básica" },
      { included: true, text: "Integración con redes sociales" },
      { included: false, text: "Tienda online" },
      { included: false, text: "Blog integrado" },
      { included: false, text: "Panel de administración" },
      { included: false, text: "Soporte premium" },
    ],
    popular: false,
    color: "from-blue-500/20 to-blue-600/20",
    hoverColor: "hover:from-blue-500/30 hover:to-blue-600/30",
    buttonVariant: "outline" as const,
    icon: <Zap className="h-5 w-5" />,
    deliveryTime: "7 días",
  },
  {
    name: "Profesional",
    price: {
      PEN: "S/. 149.90",
      USD: "$ 45",
    },
    description: "Perfecto para empresas que necesitan funcionalidades avanzadas",
    features: [
      { included: true, text: "Diseño responsive" },
      { included: true, text: "Hasta 10 páginas" },
      { included: true, text: "Formulario de contacto avanzado" },
      { included: true, text: "Optimización SEO completa" },
      { included: true, text: "Integración con redes sociales" },
      { included: true, text: "Blog integrado" },
      { included: true, text: "Panel de administración" },
      { included: false, text: "Tienda online" },
      { included: false, text: "Soporte premium 24/7" },
    ],
    popular: true,
    color: "from-blue-600/30 to-indigo-600/30",
    hoverColor: "hover:from-blue-600/40 hover:to-indigo-600/40",
    buttonVariant: "default" as const,
    icon: <Star className="h-5 w-5" />,
    deliveryTime: "14 días",
  },
  {
    name: "Empresarial",
    price: {
      PEN: "Personalizado",
      USD: "Custom",
    },
    description: "Solución completa para grandes empresas con necesidades específicas",
    features: [
      { included: true, text: "Diseño responsive personalizado" },
      { included: true, text: "Páginas ilimitadas" },
      { included: true, text: "Formularios avanzados" },
      { included: true, text: "Optimización SEO premium" },
      { included: true, text: "Integración completa con redes" },
      { included: true, text: "Blog con categorías avanzadas" },
      { included: true, text: "Panel de administración completo" },
      { included: true, text: "Tienda online con pasarela de pagos" },
      { included: true, text: "Soporte premium 24/7" },
    ],
    popular: false,
    color: "from-indigo-600/20 to-purple-600/20",
    hoverColor: "hover:from-indigo-600/30 hover:to-purple-600/30",
    buttonVariant: "outline" as const,
    icon: <Shield className="h-5 w-5" />,
    deliveryTime: "A definir",
  },
]

// Características adicionales
const additionalFeatures = [
  {
    title: "Diseño Personalizado",
    description: "Diseños únicos adaptados a tu marca e identidad visual",
    icon: "🎨",
  },
  {
    title: "Optimización SEO",
    description: "Mejora tu visibilidad en los motores de búsqueda",
    icon: "📈",
  },
  {
    title: "Soporte Técnico",
    description: "Asistencia técnica para resolver cualquier problema",
    icon: "🛠️",
  },
  {
    title: "Actualizaciones Regulares",
    description: "Mantén tu sitio actualizado con las últimas tecnologías",
    icon: "🔄",
  },
  {
    title: "Seguridad Avanzada",
    description: "Protección contra amenazas y vulnerabilidades",
    icon: "🔒",
  },
  {
    title: "Análisis de Tráfico",
    description: "Informes detallados sobre el comportamiento de los usuarios",
    icon: "📊",
  },
]

// Preguntas frecuentes
const faqs = [
  {
    question: "¿Cuánto tiempo toma desarrollar mi sitio web?",
    answer:
      "El tiempo de desarrollo varía según la complejidad del proyecto. Un sitio básico puede estar listo en 1-2 semanas, mientras que proyectos más complejos pueden tomar 4-8 semanas.",
  },
  {
    question: "¿Puedo actualizar mi plan más adelante?",
    answer:
      "Sí, puedes actualizar tu plan en cualquier momento. Te ayudaremos a migrar tu contenido y funcionalidades al nuevo plan sin problemas.",
  },
  {
    question: "¿Incluyen hosting y dominio?",
    answer:
      "El hosting está incluido en todos nuestros planes por el primer año. El dominio es un costo adicional, pero podemos ayudarte a adquirirlo y configurarlo.",
  },
  {
    question: "¿Ofrecen mantenimiento continuo?",
    answer:
      "Sí, ofrecemos planes de mantenimiento mensual que incluyen actualizaciones, copias de seguridad, y soporte técnico continuo.",
  },
  {
    question: "¿Puedo tener un diseño totalmente personalizado?",
    answer:
      "Absolutamente. Nuestros planes Profesional y Empresarial incluyen diseños personalizados. También ofrecemos servicios de diseño a medida como complemento para el plan Básico.",
  },
  {
    question: "¿Cómo funciona el proceso de desarrollo?",
    answer:
      "Nuestro proceso incluye: 1) Consulta inicial y planificación, 2) Diseño y aprobación, 3) Desarrollo, 4) Revisión y ajustes, 5) Lanzamiento y capacitación.",
  },
]

// Testimonios de clientes
const testimonials = [
  {
    name: "Carlos Mendoza",
    role: "CEO, Innovatech Solutions",
    text: "El servicio de diseño web superó todas mis expectativas. Mi negocio ha crecido un 40% desde que lanzamos el nuevo sitio. La inversión valió cada centavo.",
    image: "/placeholder.svg?height=96&width=96",
  },
  {
    name: "María Fernández",
    role: "Directora de Marketing, Grupo Impulso",
    text: "La atención al detalle y la rapidez con la que entregaron nuestro proyecto fue impresionante. El sitio web es exactamente lo que necesitábamos.",
    image: "/placeholder.svg?height=96&width=96",
  },
  {
    name: "Jorge Ramírez",
    role: "Propietario, Restaurante El Mirador",
    text: "Gracias al nuevo sitio web, nuestras reservas online aumentaron un 60%. La integración con nuestros sistemas existentes fue perfecta.",
    image: "/placeholder.svg?height=96&width=96",
  },
]

// Componente principal
export default function PlanesWeb() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null)
  const [scrollY, setScrollY] = useState(0)
  const testimonialsRef = useRef<HTMLDivElement>(null)
  const controls = useAnimation()
  const [currency, setCurrency] = useState<"PEN" | "USD">("PEN")

  // Efecto para el parallax al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Cambiar testimonios automáticamente
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Función para alternar FAQs
  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  // Efecto de animación para los elementos al hacer scroll
  useEffect(() => {
    controls.start({ opacity: 1, y: 0 })
  }, [controls])

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-blue-950/10 to-black text-white">
      {/* Elementos decorativos de fondo */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent"
          style={{ transform: `translateX(${scrollY * 0.05}px)` }}
        />
        <div
          className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-purple-500/20 to-transparent"
          style={{ transform: `translateX(${scrollY * -0.05}px)` }}
        />
        <div
          className="absolute -top-20 -right-20 h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-[120px]"
          style={{ transform: `translate(${scrollY * 0.02}px, ${scrollY * -0.02}px)` }}
        />
        <div
          className="absolute -bottom-20 -left-20 h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-[120px]"
          style={{ transform: `translate(${scrollY * -0.02}px, ${scrollY * 0.02}px)` }}
        />
      </div>

      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-4 px-4 py-1 rounded-full bg-primary/10 border border-primary/20"
            >
              <span className="text-sm font-medium text-primary">Planes Web 2025</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-blue-200"
            >
              Sitios Web{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
                Profesionales
              </span>{" "}
              a tu Alcance
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-300 mb-8"
            >
              Diseñamos y desarrollamos sitios web que destacan tu marca, atraen clientes y generan resultados. Elige el
              plan que mejor se adapte a tus necesidades.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 border-0"
              >
                <Link
                  href="https://wa.me/51972728663"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  <span>Consulta Personalizada</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                {/* Efecto de brillo */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Button>

              <Button variant="outline" size="lg" className="group border-white/20 hover:bg-white/10">
                <span>Ver Portafolio</span>
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Formas decorativas animadas */}
        <motion.div
          className="absolute top-20 right-[20%] w-16 h-16 rounded-full bg-blue-500/10 blur-sm"
          animate={{
            y: [0, 15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-[20%] w-20 h-20 rounded-full bg-indigo-500/10 blur-sm"
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
            delay: 1,
          }}
        />
      </section>

      {/* Pricing Section */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-indigo-300">
              Planes Diseñados para tu Éxito
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-6">
              Ofrecemos soluciones flexibles que se adaptan a tus necesidades y presupuesto, sin comprometer la calidad.
            </p>

            {/* Selector de moneda */}
            <div className="flex justify-center mb-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white/10 backdrop-blur-sm rounded-full p-1 flex items-center border border-white/20"
              >
                <Button
                  variant={currency === "PEN" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrency("PEN")}
                  className={`rounded-full px-4 ${currency === "PEN" ? "bg-primary text-primary-foreground" : "text-white/70 hover:text-white"}`}
                >
                  Soles (S/.)
                </Button>
                <Button
                  variant={currency === "USD" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrency("USD")}
                  className={`rounded-full px-4 flex items-center gap-1 ${currency === "USD" ? "bg-primary text-primary-foreground" : "text-white/70 hover:text-white"}`}
                >
                  <DollarSign className="h-3.5 w-3.5" /> Dólares
                </Button>
              </motion.div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                onHoverStart={() => setHoveredPlan(index)}
                onHoverEnd={() => setHoveredPlan(null)}
                className={`relative bg-gradient-to-br ${plan.color} ${plan.hoverColor} backdrop-blur-sm border border-white/10 rounded-xl p-6 shadow-xl transition-all duration-300 ${plan.popular ? "mt-4 md:mt-0 md:-mt-4" : ""}`}
              >
                {/* Efecto de brillo en el borde al hacer hover */}
                <div
                  className={`absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400/20 to-indigo-500/20 opacity-0 hover:opacity-20 transition-opacity duration-500`}
                />

                {plan.popular && <PopularBadge />}

                <div className="mb-6">
                  <div
                    className={`inline-flex items-center justify-center p-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 mb-4`}
                  >
                    {plan.icon}
                  </div>

                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-end gap-1 mb-4">
                    <motion.span
                      key={currency}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200"
                    >
                      {plan.price[currency]}
                    </motion.span>
                    <span className="text-gray-400 mb-1">/único pago</span>
                  </div>
                  <p className="text-sm text-gray-300 mb-6">{plan.description}</p>
                </div>

                <div className="space-y-1 mb-8">
                  {plan.features.map((feature, i) => (
                    <PlanFeature
                      key={i}
                      included={feature.included}
                      feature={feature.text}
                      delay={i * 0.1 + index * 0.2}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2 mb-6 text-white/70 text-sm">
                  <Clock className="h-4 w-4" />
                  <span>Tiempo de entrega: {plan.deliveryTime}</span>
                </div>

                <Button variant={plan.buttonVariant} className="w-full group relative overflow-hidden">
                  <Link
                    href="https://wa.me/51972728663"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full"
                  >
                    <span className="relative z-10">Seleccionar Plan</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 relative z-10" />
                  </Link>

                  {/* Efecto de brillo */}
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-gray-400 mb-4">¿Necesitas una solución personalizada?</p>
            <Button variant="outline" className="group relative overflow-hidden border-white/20 hover:bg-white/10">
              <Link
                href="https://wa.me/51972728663"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <span>Contacta con nuestro equipo</span>
                <MessageCircle className="ml-2 h-4 w-4 transition-transform group-hover:scale-110" />
              </Link>

              {/* Efecto de brillo */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 relative overflow-hidden" ref={testimonialsRef}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-indigo-300">
              Lo que Dicen Nuestros Clientes
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Historias de éxito de quienes confiaron en nosotros para su presencia digital.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {testimonials.map(
                (testimonial, index) =>
                  index === currentTestimonial && (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.5 }}
                      className="bg-gradient-to-r from-blue-900/20 via-indigo-900/20 to-blue-900/20 rounded-2xl p-8 border border-white/10"
                    >
                      <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-white/20">
                          <Image
                            src={testimonial.image || "/placeholder.svg"}
                            alt={testimonial.name}
                            width={96}
                            height={96}
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 text-center md:text-left">
                          <p className="text-lg md:text-xl italic text-white/90 mb-4">"{testimonial.text}"</p>
                          <div>
                            <p className="font-bold text-white">{testimonial.name}</p>
                            <p className="text-white/70 text-sm">{testimonial.role}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ),
              )}
            </AnimatePresence>

            <div className="flex justify-center mt-6 gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? "bg-primary scale-125" : "bg-gray-600/50 hover:bg-gray-500/50"
                  }`}
                  aria-label={`Ver testimonio ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-b from-transparent to-blue-950/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-indigo-300">
              Características Destacadas
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Todos nuestros sitios web incluyen estas características esenciales para garantizar el éxito de tu
              presencia online.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 transition-all duration-300"
              >
                <motion.div
                  className="text-3xl mb-4"
                  animate={{ rotate: [0, 5, 0, -5, 0] }}
                  transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, repeatType: "loop" }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-indigo-300">
              Nuestros Trabajos Recientes
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Explora algunos de los sitios web que hemos desarrollado para nuestros clientes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: item * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="group relative overflow-hidden rounded-xl"
              >
                <div className="aspect-[16/10] bg-gray-800 overflow-hidden">
                  <Image
                    src={`/placeholder.svg?height=300&width=500`}
                    alt={`Portfolio item ${item}`}
                    width={500}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-lg font-bold">Proyecto {item}</h3>
                  <p className="text-sm text-gray-300">Diseño web para empresa de tecnología</p>
                  <Button variant="link" className="p-0 h-auto text-primary mt-2 w-fit">
                    Ver detalles
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" className="group border-white/20 hover:bg-white/10">
              <span>Ver todos los proyectos</span>
              <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-b from-transparent to-blue-950/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-indigo-300">
              Preguntas Frecuentes
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Respuestas a las preguntas más comunes sobre nuestros servicios de desarrollo web.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="mb-4"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 rounded-lg p-4 transition-all duration-300"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-medium text-lg">{faq.question}</h3>
                    <motion.div animate={{ rotate: expandedFaq === index ? 90 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronRight className="h-5 w-5" />
                    </motion.div>
                  </div>
                  <AnimatePresence>
                    {expandedFaq === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="mt-3 text-gray-400 text-sm">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-sm border border-white/10 rounded-xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            {/* Elementos decorativos */}
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-blue-500/10 blur-[50px]"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-indigo-500/10 blur-[50px]"></div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-blue-200 relative z-10">
              ¿Listo para Impulsar tu Presencia Online?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">
              Nuestro equipo de expertos está listo para ayudarte a crear el sitio web perfecto para tu negocio.
              Contacta con nosotros hoy mismo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Button
                size="lg"
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 border-0"
              >
                <Link
                  href="https://wa.me/51972728663"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  <span>Comenzar Ahora</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                {/* Efecto de brillo */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Button>

              <Button variant="outline" size="lg" className="group border-white/20 hover:bg-white/10">
                <Link
                  href="https://wa.me/51972728663"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  <span>Agendar una Llamada</span>
                  <MessageCircle className="ml-2 h-4 w-4 transition-transform group-hover:scale-110" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
