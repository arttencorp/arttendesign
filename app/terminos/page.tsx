"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useScroll, AnimatePresence, useTransform } from "framer-motion"
import Link from "next/link"
import { ChevronUp, CreditCard, Users, AlertTriangle, Lock, FileText, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import NavBar from "@/components/navbar"

export default function TerminosPage() {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [visibleSection, setVisibleSection] = useState<string | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const sectionRefs = {
    general: useRef<HTMLDivElement>(null),
    pagos: useRef<HTMLDivElement>(null),
    profesionales: useRef<HTMLDivElement>(null),
    disputas: useRef<HTMLDivElement>(null),
    privacidad: useRef<HTMLDivElement>(null),
  }

  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0.2])

  // Detectar qué sección está en vista
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 },
    )

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current)
      }
    })

    return () => {
      Object.values(sectionRefs).forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current)
        }
      })
    }
  }, [])

  const scrollToSection = (section: string) => {
    sectionRefs[section as keyof typeof sectionRefs]?.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })

    // En móvil, cerrar el sidebar después de hacer clic
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.7,
      },
    },
  }

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
    hover: {
      y: -10,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15,
      },
    },
  }

  const sidebarVariants = {
    closed: {
      x: "-100%",
      opacity: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const sidebarItemVariants = {
    closed: { x: -20, opacity: 0 },
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
  }

  const navItems = [
    { id: "general", icon: <FileText size={18} />, label: "General" },
    { id: "pagos", icon: <CreditCard size={18} />, label: "Pagos" },
    { id: "profesionales", icon: <Users size={18} />, label: "Profesionales" },
    { id: "disputas", icon: <AlertTriangle size={18} />, label: "Disputas" },
    { id: "privacidad", icon: <Lock size={18} />, label: "Privacidad" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Barra de progreso */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-blue-500 z-50" style={{ scaleX: scrollYProgress }} />

      {/* NavBar */}
      <NavBar />

      {/* Botón para abrir sidebar en móvil */}
      <motion.button
        className="fixed bottom-8 left-8 p-3 rounded-full bg-blue-600 text-white shadow-lg z-40 md:hidden"
        onClick={() => setIsSidebarOpen(true)}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Menu className="w-6 h-6" />
      </motion.button>

      {/* Sidebar de navegación */}
      <AnimatePresence>
        {/* Overlay para móvil */}
        {isSidebarOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <motion.div
          className={`fixed top-0 bottom-0 left-0 w-64 bg-gray-900/90 backdrop-blur-md border-r border-gray-800 z-40 pt-24 px-4 overflow-y-auto md:translate-x-0 ${isSidebarOpen ? "" : "translate-x-[-100%]"} md:block`}
          variants={sidebarVariants}
          initial="closed"
          animate={isSidebarOpen ? "open" : "closed"}
          exit="closed"
        >
          {/* Botón para cerrar sidebar en móvil */}
          <motion.button
            className="absolute top-6 right-4 p-1 text-gray-400 hover:text-white md:hidden"
            onClick={() => setIsSidebarOpen(false)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X className="w-5 h-5" />
          </motion.button>

          <h3 className="text-lg font-semibold mb-4 text-blue-300">Secciones</h3>
          <div className="space-y-2">
            {navItems.map((item) => (
              <motion.div key={item.id} variants={sidebarItemVariants} whileHover={{ x: 5 }} whileTap={{ scale: 0.98 }}>
                <button
                  className={`flex items-center gap-3 w-full p-2 rounded-md transition-colors ${
                    visibleSection === item.id ? "bg-blue-900/50 text-blue-300" : "hover:bg-gray-800/50 text-gray-300"
                  }`}
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Contenido principal */}
      <div className="md:pl-64">
        {/* Encabezado con Parallax */}
        <motion.div
          className="pt-32 pb-16 px-4 md:px-8 lg:px-16 text-center relative overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Elementos de fondo con efecto parallax */}
          <motion.div className="absolute inset-0 z-0" style={{ opacity: 0.1 }}>
            <motion.div
              className="absolute top-20 left-[20%] w-64 h-64 rounded-full bg-blue-500 filter blur-[100px]"
              style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
            />
            <motion.div
              className="absolute bottom-20 right-[20%] w-64 h-64 rounded-full bg-purple-500 filter blur-[100px]"
              style={{ y: useTransform(scrollYProgress, [0, 1], [0, -150]) }}
            />
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 mb-4 relative z-10"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
              delay: 0.2,
            }}
          >
            Términos y Condiciones
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto relative z-10"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
              delay: 0.4,
            }}
          >
            Información importante sobre nuestros servicios, políticas y acuerdos legales
          </motion.p>
        </motion.div>

        {/* Contenido principal */}
        <motion.div
          className="max-w-4xl mx-auto px-4 md:px-8 py-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Sección: Términos Generales */}
          <motion.section id="general" ref={sectionRefs.general} className="mb-16" variants={itemVariants}>
            <motion.div
              className="flex items-center gap-3 mb-6"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="p-3 rounded-full bg-blue-900/30">
                <FileText className="w-6 h-6 text-blue-400" />
              </div>
              <h2 className="text-3xl font-bold">Términos Generales</h2>
            </motion.div>

            <motion.div
              className="space-y-6 text-gray-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                Bienvenido a ArttenDesign. Al utilizar nuestros servicios, usted acepta cumplir con estos términos y
                condiciones. Por favor, léalos detenidamente antes de utilizar nuestra plataforma.
              </motion.p>

              <motion.div
                className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 space-y-4"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
              >
                <h3 className="text-xl font-semibold text-blue-300">Definiciones</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <strong>Plataforma:</strong> Se refiere al sitio web y servicios de ArttenDesign.
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <strong>Usuario:</strong> Cualquier persona que acceda o utilice la plataforma.
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <strong>Cliente:</strong> Usuario que contrata servicios a través de la plataforma.
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <strong>Profesional:</strong> Usuario que ofrece servicios a través de la plataforma.
                  </motion.li>
                </ul>
              </motion.div>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
                Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios entrarán en
                vigor inmediatamente después de su publicación en la plataforma. El uso continuado de nuestros servicios
                después de dichos cambios constituye su aceptación de los nuevos términos.
              </motion.p>
            </motion.div>
          </motion.section>

          {/* Resto de secciones... */}
          {/* ... */}

          {/* Sección final con CTA */}
          <motion.section className="text-center py-8 mt-12" variants={itemVariants}>
            <motion.div
              className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-800/30 rounded-lg p-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">¿Tienes alguna pregunta?</h3>
              <p className="text-gray-300 mb-6">
                Estamos aquí para ayudarte a entender nuestros términos y condiciones.
              </p>
              <Link href="/contacto">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md">Contáctanos</Button>
              </Link>
            </motion.div>
          </motion.section>
        </motion.div>
      </div>

      {/* Botón de volver arriba */}
      <AnimatePresence>
        {scrollYProgress.get() > 0.2 && (
          <motion.button
            className="fixed bottom-8 right-8 p-3 rounded-full bg-blue-600 text-white shadow-lg z-50"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
