"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Palette,
  Figma,
  Code,
  CuboidIcon as Cube,
  Layers,
  Gamepad2,
  Music,
  BarChart3,
  PenTool,
  Video,
  Image,
  Smartphone,
  BookOpen,
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Service {
  icon: React.ReactNode
  name: string
  description: string
  color: string
  link?: string
}

const services: Service[] = [
  {
    icon: <Figma className="h-6 w-6" />,
    name: "Diseño UX/UI",
    description: "Interfaces intuitivas y experiencias de usuario excepcionales",
    color: "from-blue-500 to-indigo-600",
    link: "/servicios/diseno-web-apps",
  },
  {
    icon: <PenTool className="h-6 w-6" />,
    name: "Diseño de Logos",
    description: "Identidades visuales memorables y con significado",
    color: "from-purple-500 to-pink-600",
    link: "/servicios/diseno-grafico",
  },
  {
    icon: <Code className="h-6 w-6" />,
    name: "Desarrollo Web",
    description: "Sitios web modernos, rápidos y responsivos",
    color: "from-cyan-500 to-blue-600",
    link: "/servicios/diseno-web-apps",
  },
  {
    icon: <Cube className="h-6 w-6" />,
    name: "Diseño 3D",
    description: "Modelado y visualización tridimensional de alta calidad",
    color: "from-amber-500 to-orange-600",
    link: "/servicios/diseno-y-modelado-3d",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    name: "Modelado",
    description: "Creación de modelos 3D detallados y realistas",
    color: "from-emerald-500 to-green-600",
    link: "/servicios/diseno-y-modelado-3d",
  },
  {
    icon: <Gamepad2 className="h-6 w-6" />,
    name: "Diseño de Juegos",
    description: "Experiencias interactivas y mecánicas de juego innovadoras",
    color: "from-red-500 to-rose-600",
  },
  {
    icon: <Music className="h-6 w-6" />,
    name: "Diseño de Sonido",
    description: "Paisajes sonoros inmersivos y efectos de audio",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    name: "Marketing Digital",
    description: "Estrategias efectivas para aumentar tu presencia online",
    color: "from-blue-500 to-sky-600",
    link: "/servicios/anuncios-marketing",
  },
  {
    icon: <Palette className="h-6 w-6" />,
    name: "Diseño de Anuncios",
    description: "Publicidad visual impactante que genera conversiones",
    color: "from-teal-500 to-emerald-600",
    link: "/servicios/anuncios-marketing",
  },
  {
    icon: <Video className="h-6 w-6" />,
    name: "Producción de Video",
    description: "Contenido audiovisual profesional y atractivo",
    color: "from-indigo-500 to-blue-600",
  },
  {
    icon: <Image className="h-6 w-6" />,
    name: "Fotografía",
    description: "Imágenes de alta calidad para cualquier necesidad",
    color: "from-pink-500 to-rose-600",
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    name: "Desarrollo Móvil",
    description: "Aplicaciones nativas y multiplataforma",
    color: "from-blue-500 to-indigo-600",
    link: "/servicios/diseno-web-apps",
  },
  {
    icon: <BookOpen className="h-6 w-6" />,
    name: "Copywriting",
    description: "Textos persuasivos que conectan con tu audiencia",
    color: "from-amber-500 to-yellow-600",
  },
  {
    icon: <Camera className="h-6 w-6" />,
    name: "Animación",
    description: "Movimiento y vida para tus ideas y conceptos",
    color: "from-purple-500 to-violet-600",
  },
]

export default function ServicesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [visibleCount, setVisibleCount] = useState(4)
  const [autoScrollEnabled, setAutoScrollEnabled] = useState(true)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  // Determine visible count based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1)
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2)
      } else if (window.innerWidth < 1280) {
        setVisibleCount(3)
      } else {
        setVisibleCount(4)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Auto-scroll functionality
  useEffect(() => {
    if (isHovering || !autoScrollEnabled) return

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % (services.length - visibleCount + 1))
    }, 3000)

    return () => clearInterval(interval)
  }, [isHovering, visibleCount, autoScrollEnabled])

  // Scroll to active index
  useEffect(() => {
    if (scrollRef.current) {
      const scrollAmount = activeIndex * (scrollRef.current.scrollWidth / services.length)
      scrollRef.current.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      })
    }
  }, [activeIndex])

  // Track mouse position for parallax effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const handlePrev = () => {
    setAutoScrollEnabled(false)
    setActiveIndex((current) => Math.max(current - 1, 0))
  }

  const handleNext = () => {
    setAutoScrollEnabled(false)
    setActiveIndex((current) => Math.min(current + 1, services.length - visibleCount))
  }

  const handleDotClick = (index: number) => {
    setAutoScrollEnabled(false)
    setActiveIndex(index)
  }

  const handleServiceClick = (service: Service) => {
    setSelectedService(service)
    setIsModalOpen(true)
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  }

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2,
      },
    },
  }

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.2,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.2,
      },
    },
  }

  // Parallax effect for background elements
  const getParallaxStyle = (depth: number) => {
    const x = (mousePosition.x - 0.5) * depth * -30
    const y = (mousePosition.y - 0.5) * depth * -30
    return {
      transform: `translate(${x}px, ${y}px)`,
    }
  }

  return (
    <section className="w-full py-16 overflow-hidden bg-gradient-to-b from-background/30 to-background/50 backdrop-blur-sm border-y border-white/10 relative">
      {/* Animated background elements */}
      <div
        className="absolute top-20 right-20 w-64 h-64 rounded-full bg-blue-800/10 blur-[80px] transition-all duration-1000 ease-out"
        style={getParallaxStyle(2)}
      />
      <div
        className="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-indigo-800/10 blur-[100px] transition-all duration-1000 ease-out"
        style={getParallaxStyle(1.5)}
      />
      <div
        className="absolute top-1/3 left-1/3 w-40 h-40 rounded-full bg-purple-800/10 blur-[60px] transition-all duration-1000 ease-out"
        style={getParallaxStyle(3)}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block mb-2 px-4 py-1 rounded-full bg-primary/10 border border-primary/20"
          >
            <span className="text-sm font-medium text-primary">+14 Servicios Profesionales</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos soluciones digitales completas para transformar tu visión en realidad con nuestro equipo de
            expertos.
          </p>
        </motion.div>

        <div className="relative">
          {/* Navigation buttons */}
          <motion.div
            className="absolute top-1/2 left-0 -translate-y-1/2 z-10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-background/50 backdrop-blur-md border border-white/20 shadow-lg hover:bg-primary/20 transition-all duration-300 hover:scale-110"
              onClick={handlePrev}
              disabled={activeIndex === 0}
            >
              <ChevronLeft className="h-6 w-6" />
              <span className="sr-only">Previous</span>
            </Button>
          </motion.div>

          <motion.div
            className="absolute top-1/2 right-0 -translate-y-1/2 z-10"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-background/50 backdrop-blur-md border border-white/20 shadow-lg hover:bg-primary/20 transition-all duration-300 hover:scale-110"
              onClick={handleNext}
              disabled={activeIndex >= services.length - visibleCount}
            >
              <ChevronRight className="h-6 w-6" />
              <span className="sr-only">Next</span>
            </Button>
          </motion.div>

          {/* Services carousel */}
          <div
            className="overflow-hidden px-8"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <motion.div
              ref={scrollRef}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex gap-6 overflow-x-hidden py-8"
            >
              {services.map((service, index) => (
                <motion.div
                  key={`service-${index}`}
                  variants={itemVariants}
                  custom={index}
                  whileHover={{
                    y: -15,
                    scale: 1.05,
                    transition: { type: "spring", stiffness: 400, damping: 10 },
                  }}
                  className={`flex-shrink-0 w-[280px] h-[220px] relative group cursor-pointer`}
                  onClick={() => (service.link ? null : handleServiceClick(service))}
                >
                  {/* Animated background gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-xl -z-10`}
                    animate={{
                      scale: [1, 1.05, 1],
                      opacity: [0, 0.1, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "reverse",
                    }}
                  />

                  <div
                    className="h-full flex flex-col bg-background/30 backdrop-blur-md rounded-xl border border-white/20 p-6 transition-all duration-500 
                    hover:border-primary/50 hover:bg-background/40 hover:shadow-lg hover:shadow-primary/10
                    group-hover:border-white/30 group-hover:shadow-xl relative overflow-hidden"
                  >
                    {/* Animated particle effects */}
                    <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 rounded-full bg-white/60"
                          initial={{
                            x: Math.random() * 280,
                            y: Math.random() * 220,
                            scale: 0,
                            opacity: 0,
                          }}
                          animate={{
                            y: [null, -20 - Math.random() * 50],
                            scale: [0, 1 + Math.random()],
                            opacity: [0, 0.8, 0],
                          }}
                          transition={{
                            duration: 1 + Math.random() * 2,
                            repeat: Number.POSITIVE_INFINITY,
                            repeatType: "loop",
                            delay: Math.random() * 2,
                            ease: "easeOut",
                          }}
                        />
                      ))}
                    </div>

                    {/* Glowing orb background for icon */}
                    <div
                      className={`absolute -top-3 -left-3 w-16 h-16 rounded-full bg-gradient-to-br ${service.color} opacity-0 blur-xl
                      group-hover:opacity-30 transition-all duration-700 transform group-hover:scale-150`}
                    />

                    <div className="flex items-center gap-3 mb-3 relative">
                      <motion.div
                        className={`p-3 rounded-lg bg-gradient-to-br ${service.color} text-white
                        shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}
                        whileHover={{ rotate: 8 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {service.icon}
                      </motion.div>
                      <h3 className="font-bold text-lg group-hover:text-primary transition-colors duration-300">
                        {service.name}
                      </h3>
                    </div>

                    <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {service.description}
                    </p>

                    <div className="mt-auto pt-4 flex justify-between items-center">
                      <div
                        className="h-0.5 w-0 bg-gradient-to-r from-primary/80 to-primary/20 
                        group-hover:w-full transition-all duration-700 rounded-full"
                      />

                      {service.link && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 }}
                          className="ml-auto"
                        >
                          <Button
                            variant="ghost"
                            size="sm"
                            className="p-0 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            asChild
                          >
                            <Link href={service.link}>
                              <ExternalLink className="h-4 w-4" />
                              <span className="sr-only">Ver más</span>
                            </Link>
                          </Button>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: services.length - visibleCount + 1 }).map((_, index) => (
            <motion.button
              key={`dot-${index}`}
              onClick={() => handleDotClick(index)}
              className={`transition-all duration-300 focus:outline-none ${
                index === activeIndex
                  ? "w-8 h-2 bg-primary rounded-full"
                  : "w-2 h-2 bg-primary/30 rounded-full hover:bg-primary/50"
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* View all services button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            className="border-white/20 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
          >
            <span>Ver todos los servicios</span>
            <motion.span
              className="inline-block ml-2"
              animate={{ x: [0, 4, 0] }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "loop",
                ease: "easeInOut",
                repeatDelay: 1,
              }}
            >
              <ChevronRight className="h-4 w-4" />
            </motion.span>
          </Button>
        </motion.div>
      </div>

      {/* Service detail modal */}
      <AnimatePresence>
        {isModalOpen && selectedService && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-background/90 backdrop-blur-xl border border-white/20 rounded-xl p-6 z-50 shadow-2xl"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-4 rounded-lg bg-gradient-to-br ${selectedService.color} text-white`}>
                  {selectedService.icon}
                </div>
                <h3 className="text-xl font-bold">{selectedService.name}</h3>
              </div>
              <p className="text-muted-foreground mb-6">{selectedService.description}</p>
              <div className="space-y-4">
                <h4 className="font-medium">Lo que ofrecemos:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <div className="mt-1 h-4 w-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                    </div>
                    <span className="text-sm">Diseño personalizado según tus necesidades</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="mt-1 h-4 w-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                    </div>
                    <span className="text-sm">Revisiones ilimitadas hasta tu satisfacción</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="mt-1 h-4 w-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                    </div>
                    <span className="text-sm">Entrega rápida y profesional</span>
                  </li>
                </ul>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cerrar
                </Button>
                <Button>Solicitar servicio</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
