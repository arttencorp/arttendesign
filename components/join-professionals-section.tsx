"use client"

import { motion } from "framer-motion"
import { ArrowRight, CheckCircle, MapPin, Star, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function JoinProfessionalsSection() {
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
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const floatVariants = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  }

  const pulseVariants = {
    initial: { scale: 1 },
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 3,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  }

  const benefits = [
    {
      icon: <Star className="h-6 w-6 text-yellow-400" />,
      title: "Proyectos Exclusivos",
      description: "Accede a proyectos de alta calidad con clientes verificados",
    },
    {
      icon: <Users className="h-6 w-6 text-blue-400" />,
      title: "Comunidad de Profesionales",
      description: "Forma parte de una red de diseñadores y desarrolladores talentosos",
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-green-400" />,
      title: "Pagos Garantizados",
      description: "Sistema de pagos seguro y transparente para cada proyecto",
    },
  ]

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-blue-950/30 to-black/50">
      {/* Elementos decorativos animados */}
      <motion.div
        className="absolute top-20 right-40 w-64 h-64 rounded-full bg-blue-500/5"
        variants={floatVariants}
        initial="initial"
        animate="animate"
      />
      <motion.div
        className="absolute bottom-40 left-20 w-80 h-80 rounded-full bg-blue-500/5"
        variants={floatVariants}
        initial="initial"
        animate="animate"
        style={{ animationDelay: "1s" }}
      />

      <div className="container relative z-10">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Columna izquierda - Texto */}
          <div className="space-y-6">
            <motion.div variants={itemVariants} className="space-y-2">
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Solo residentes en Perú</span>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Únete a Nuestro Equipo de{" "}
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Profesionales
                </span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Estamos buscando talento peruano para formar parte de nuestra red de diseñadores y desarrolladores.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex gap-4 items-start p-4 rounded-lg bg-blue-950/20 border border-blue-900/30 backdrop-blur-sm"
                  whileHover={{ x: 5, backgroundColor: "rgba(30, 64, 175, 0.25)" }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mt-1 bg-blue-950/50 p-2 rounded-full">{benefit.icon}</div>
                  <div>
                    <h3 className="font-medium text-white">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants}>
              <Button asChild size="lg" className="group">
                <Link href="/register?role=designer">
                  <span>Postula Ahora</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Columna derecha - Ilustración animada */}
          <motion.div variants={itemVariants} className="relative flex justify-center">
            <motion.div
              className="relative z-10 bg-gradient-to-br from-blue-950 to-indigo-950 p-1 rounded-2xl shadow-xl border border-white/10 overflow-hidden"
              variants={pulseVariants}
              initial="initial"
              animate="animate"
            >
              <div className="bg-gradient-to-br from-blue-900/50 to-indigo-900/50 rounded-xl overflow-hidden p-6 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  {/* Tarjetas de profesionales */}
                  <motion.div
                    className="bg-blue-950/70 rounded-lg p-4 border border-white/10"
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-indigo-400 flex items-center justify-center text-white font-bold">
                        LP
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">Luis Pérez</h4>
                        <p className="text-xs text-blue-300">UI/UX Designer</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400 text-xs">
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <span className="text-white ml-1">5.0</span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="bg-blue-950/70 rounded-lg p-4 border border-white/10"
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold">
                        MR
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">María Rodríguez</h4>
                        <p className="text-xs text-purple-300">Frontend Dev</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400 text-xs">
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3" />
                      <span className="text-white ml-1">4.0</span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="bg-blue-950/70 rounded-lg p-4 border border-white/10"
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-teal-400 flex items-center justify-center text-white font-bold">
                        JT
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">Juan Torres</h4>
                        <p className="text-xs text-green-300">Backend Dev</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400 text-xs">
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <span className="text-white ml-1">5.0</span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="bg-blue-950/70 rounded-lg p-4 border border-white/10"
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 flex items-center justify-center text-white font-bold">
                        CS
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">Carla Sánchez</h4>
                        <p className="text-xs text-amber-300">Graphic Designer</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400 text-xs">
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <span className="text-white ml-1">4.9</span>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  className="mt-4 bg-blue-800/30 rounded-lg p-4 border border-blue-700/30 text-center"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-sm font-medium text-blue-100">¡Únete a +15 profesionales peruanos!</p>
                  <div className="flex justify-center mt-2">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-indigo-400 border border-blue-900"></div>
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 border border-blue-900"></div>
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-green-400 to-teal-400 border border-blue-900"></div>
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 border border-blue-900"></div>
                      <div className="w-6 h-6 rounded-full bg-blue-800 border border-blue-900 flex items-center justify-center text-xs text-white">
                        +11
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Elementos decorativos detrás de la ilustración */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-[90%] h-[90%] rounded-full bg-blue-500/10 blur-3xl"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Bandera peruana animada */}
        <motion.div
          className="absolute -bottom-10 right-10 md:right-20 w-20 h-20 md:w-32 md:h-32"
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <Image
            src="/placeholder.svg?height=120&width=120"
            alt="Bandera de Perú"
            width={120}
            height={120}
            className="object-contain"
          />
        </motion.div>
      </div>
    </section>
  )
}
