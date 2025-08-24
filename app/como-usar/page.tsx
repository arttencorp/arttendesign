"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle, Layers, PenLine, Search, Send, DollarSign, Clock, ThumbsUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import BackgroundSpheres from "@/components/background-spheres"

// Define spheres for how-to-use page
const howToUseSpheres = [
  {
    size: "380px",
    top: "20%",
    left: "5%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.35), rgba(30, 64, 175, 0.15))",
    delay: 0.1,
    opacity: 0.2,
    intensity: 0.6,
  },
  {
    size: "320px",
    top: "70%",
    left: "90%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.3), rgba(30, 64, 175, 0.1))",
    delay: 0.2,
    opacity: 0.15,
    intensity: 0.5,
  },
  {
    size: "280px",
    top: "90%",
    left: "30%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.25), rgba(30, 64, 175, 0.1))",
    delay: 0.15,
    opacity: 0.1,
    intensity: 0.4,
  },
]

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
}

export default function HowToUsePage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-background via-background/95 to-background/90 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-blue-800/10 animate-pulse-light"></div>
      <div
        className="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-blue-800/10 animate-pulse-light"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/3 w-40 h-40 rounded-full bg-blue-800/10 animate-pulse-light"
        style={{ animationDelay: "1s" }}
      ></div>

      {/* Background spheres */}
      <BackgroundSpheres spheres={howToUseSpheres} />

      <Navbar />

      <main className="flex-1 pt-24 relative z-10">
        <section className="container py-24 md:py-32">
          <motion.div
            className="mx-auto max-w-5xl space-y-16"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div className="space-y-4 text-center" variants={itemVariants}>
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600">
                  Cómo Usar
                </span>
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                Sigue estos sencillos pasos para encontrar el servicio de diseño perfecto para tu proyecto.
              </p>
            </motion.div>

            {/* Timeline with steps */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full hidden md:block"></div>

              {/* Step 1 */}
              <motion.div className="flex flex-col md:flex-row items-center mb-24 relative" variants={itemVariants}>
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 text-center md:text-right">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 animate-float">
                    <PenLine className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">1. Publica tu propuesta</h3>
                  <p className="text-muted-foreground">
                    Describe detalladamente lo que necesitas, incluyendo objetivos, referencias visuales y cualquier
                    requisito específico. Establece un presupuesto realista para atraer a los mejores profesionales.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-end">
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Detallado</span>
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Presupuesto</span>
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Referencias</span>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center z-10 hidden md:flex">
                  <span className="text-white font-bold">1</span>
                </div>

                <div className="md:w-1/2 md:pl-12">
                  <div className="rounded-xl overflow-hidden border border-white/20 shadow-xl">
                    <div className="bg-slate-900 p-2 flex items-center gap-2">
                      <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="text-xs text-gray-400">arttendesign.com/nuevo-proyecto</div>
                    </div>
                    <Image
                      src="/placeholder.svg?height=300&width=500"
                      alt="Publicar propuesta"
                      width={500}
                      height={300}
                      className="w-full h-auto bg-slate-800 object-cover"
                    />
                    <div className="p-4 bg-slate-800/80 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="h-5 w-5 text-green-400" />
                        <span className="text-sm font-medium">Define tu presupuesto</span>
                      </div>
                      <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Step 2 */}
              <motion.div
                className="flex flex-col md:flex-row-reverse items-center mb-24 relative"
                variants={itemVariants}
              >
                <div className="md:w-1/2 md:pl-12 mb-8 md:mb-0 text-center md:text-left">
                  <div
                    className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 animate-float"
                    style={{ animationDelay: "1s" }}
                  >
                    <Search className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">2. Espera las ofertas</h3>
                  <p className="text-muted-foreground">
                    Nuestros diseñadores cualificados revisarán tu proyecto y enviarán sus propuestas. Podrás comparar
                    perfiles, portafolios y enfoques para seleccionar al profesional que mejor se adapte a tus
                    necesidades.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Propuestas</span>
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Portafolios</span>
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Selección</span>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center z-10 hidden md:flex">
                  <span className="text-white font-bold">2</span>
                </div>

                <div className="md:w-1/2 md:pr-12">
                  <div className="rounded-xl overflow-hidden border border-white/20 shadow-xl">
                    <div className="bg-slate-900 p-2 flex items-center gap-2">
                      <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="text-xs text-gray-400">arttendesign.com/propuestas</div>
                    </div>
                    <div className="p-6 bg-slate-800 flex flex-col gap-4">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="flex items-center gap-4 p-3 bg-slate-700/50 rounded-lg border border-white/10 hover:border-blue-500/50 transition-all duration-300"
                        >
                          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                            <span className="text-blue-400 font-medium">{i}</span>
                          </div>
                          <div className="flex-1">
                            <div className="h-2 w-3/4 bg-slate-600 rounded-full mb-2"></div>
                            <div className="h-2 w-1/2 bg-slate-600 rounded-full"></div>
                          </div>
                          <div className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs">Ver oferta</div>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-slate-800/80 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-5 w-5 text-yellow-400" />
                        <span className="text-sm font-medium">Ofertas en espera: 3</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Step 3 */}
              <motion.div className="flex flex-col md:flex-row items-center relative" variants={itemVariants}>
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 text-center md:text-right">
                  <div
                    className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 animate-float"
                    style={{ animationDelay: "2s" }}
                  >
                    <Send className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">3. Recibe tu diseño</h3>
                  <p className="text-muted-foreground">
                    Una vez que el diseñador complete el trabajo, recibirás los archivos en el formato acordado. Nuestro
                    sistema de pagos garantiza que tu inversión esté protegida, liberando el pago solo cuando estés
                    completamente satisfecho con el resultado final.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-end">
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Entrega</span>
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Pago seguro</span>
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Satisfacción</span>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center z-10 hidden md:flex">
                  <span className="text-white font-bold">3</span>
                </div>

                <div className="md:w-1/2 md:pl-12">
                  <div className="rounded-xl overflow-hidden border border-white/20 shadow-xl">
                    <div className="bg-slate-900 p-2 flex items-center gap-2">
                      <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="text-xs text-gray-400">arttendesign.com/entrega</div>
                    </div>
                    <div className="p-8 bg-slate-800 flex flex-col items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mb-4 animate-pulse">
                        <ThumbsUp className="h-12 w-12 text-green-400" />
                      </div>
                      <div className="h-4 w-3/4 bg-slate-700 rounded-full mb-3"></div>
                      <div className="h-3 w-1/2 bg-slate-700 rounded-full mb-6"></div>
                      <div className="flex gap-3">
                        <div className="px-4 py-2 bg-blue-500 rounded-md text-white text-sm">Descargar</div>
                        <div className="px-4 py-2 bg-green-500 rounded-md text-white text-sm">Aprobar</div>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-800/80 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-5 w-5 text-green-400" />
                        <span className="text-sm font-medium">Proyecto completado</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Satisfaction guarantee */}
            <motion.div
              className="rounded-lg border border-white/20 bg-muted/10 p-6 transition-all duration-300 hover:border-white/30 backdrop-blur-sm"
              variants={itemVariants}
            >
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0 w-24 h-24 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <CheckCircle className="h-12 w-12 text-primary animate-pulse" />
                </div>
                <div className="space-y-3 text-center md:text-left">
                  <h3 className="text-xl font-bold">Garantía de Satisfacción</h3>
                  <p className="text-muted-foreground">
                    Todos nuestros servicios incluyen revisiones ilimitadas hasta que estés completamente satisfecho con
                    el resultado. Si no estás conforme, te devolvemos tu dinero.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm">
                      Revisiones ilimitadas
                    </span>
                    <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm">
                      Devolución garantizada
                    </span>
                    <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm">Soporte 24/7</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div className="flex justify-center pt-8" variants={itemVariants}>
              <Button
                asChild
                size="lg"
                className="transition-all duration-300 hover:shadow-lg hover:scale-105 bg-gradient-to-r from-blue-500 to-blue-700 border-none"
              >
                <Link href="/#servicios">
                  Explorar Servicios
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-border/40 py-6 md:py-8 relative z-10">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            <span className="text-lg font-semibold">ArttenDesign</span>
          </div>
          <p className="text-center text-sm text-muted-foreground md:text-left">
            © {new Date().getFullYear()} ArttenDesign. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <Link
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Privacidad
            </Link>
            <Link
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Términos
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
