"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Award,
  Globe,
  Users,
  MapPin,
  Building,
  Briefcase,
  ChevronRight,
  Star,
  Check,
  Linkedin,
  Mail,
  ExternalLink,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import BackgroundSpheres from "@/components/background-spheres"
import { Badge } from "@/components/ui/badge"

// Define spheres for about page
const aboutSpheres = [
  {
    size: "400px",
    top: "15%",
    left: "10%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.4), rgba(30, 64, 175, 0.2))",
    delay: 0.1,
    opacity: 0.2,
    intensity: 0.7,
  },
  {
    size: "350px",
    top: "60%",
    left: "85%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.3), rgba(30, 64, 175, 0.1))",
    delay: 0.2,
    opacity: 0.15,
    intensity: 0.5,
  },
  {
    size: "300px",
    top: "80%",
    left: "20%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.35), rgba(30, 64, 175, 0.15))",
    delay: 0.15,
    opacity: 0.18,
    intensity: 0.6,
  },
]

// Company timeline data
const timelineEvents = [
  {
    year: 2023,
    title: "Fundación",
    description:
      "Artten Corporation Management S.A.C. se funda en Perú con la visión de crear soluciones digitales innovadoras.",
    icon: Building,
  },
  {
    year: 2023,
    title: "Expansión Inicial",
    description: "Primeros proyectos internacionales y establecimiento de alianzas estratégicas en Latinoamérica.",
    icon: Briefcase,
  },
  {
    year: 2024,
    title: "Crecimiento Global",
    description: "Expansión a mercados de Norteamérica y Europa, estableciendo presencia en Estados Unidos y Alemania.",
    icon: Globe,
  },
  {
    year: 2025,
    title: "Innovación Continua",
    description: "Desarrollo de nuevas tecnologías y metodologías que revolucionan nuestros servicios de diseño.",
    icon: Star,
  },
]

// Global presence data
const globalPresence = [
  { country: "Perú", city: "Lima", flag: "🇵🇪", role: "Sede Principal", lat: -12.046374, lng: -77.042793 },
  { country: "Estados Unidos", city: "Miami", flag: "🇺🇸", role: "Oficina Regional", lat: 25.761681, lng: -80.191788 },
  { country: "Alemania", city: "Berlín", flag: "🇩🇪", role: "Centro Tecnológico", lat: 52.520008, lng: 13.404954 },
  { country: "México", city: "Ciudad de México", flag: "🇲🇽", role: "Desarrollo", lat: 19.432608, lng: -99.133209 },
  { country: "Colombia", city: "Bogotá", flag: "🇨🇴", role: "Diseño", lat: 4.710989, lng: -74.072092 },
  { country: "Chile", city: "Santiago", flag: "🇨🇱", role: "Marketing", lat: -33.447487, lng: -70.673676 },
  { country: "España", city: "Madrid", flag: "🇪🇸", role: "Ventas", lat: 40.416775, lng: -3.70379 },
]

// Team values data
const companyValues = [
  {
    title: "Innovación",
    description: "Buscamos constantemente nuevas formas de resolver problemas y mejorar nuestros servicios.",
    icon: <Star className="h-10 w-10 text-blue-400" />,
    color: "from-blue-500/20 to-blue-600/20",
  },
  {
    title: "Excelencia",
    description: "Nos comprometemos a ofrecer la más alta calidad en cada proyecto que emprendemos.",
    icon: <Award className="h-10 w-10 text-amber-400" />,
    color: "from-amber-500/20 to-amber-600/20",
  },
  {
    title: "Colaboración",
    description: "Creemos en el poder del trabajo en equipo y las alianzas estratégicas.",
    icon: <Users className="h-10 w-10 text-green-400" />,
    color: "from-green-500/20 to-green-600/20",
  },
  {
    title: "Integridad",
    description: "Actuamos con honestidad y transparencia en todas nuestras interacciones.",
    icon: <Check className="h-10 w-10 text-purple-400" />,
    color: "from-purple-500/20 to-purple-600/20",
  },
]

// Team members data
const teamMembers = [
  {
    name: "Antonio Guevara",
    position: "Gerente de Finanzas",
    description:
      "Lidera la estrategia financiera de la empresa, asegurando la solidez económica y el crecimiento sostenible.",
    image: "/placeholder.svg?height=400&width=400",
    socialLinks: {
      linkedin: "#",
      email: "aguevara@arttencorp.com",
    },
    color: "from-blue-600/20 to-blue-400/10",
  },
  {
    name: "Sebastian Carranza",
    position: "Gerente de Operaciones",
    description:
      "Supervisa todos los procesos operativos, optimizando recursos y garantizando la excelencia en cada proyecto.",
    image: "/placeholder.svg?height=400&width=400",
    socialLinks: {
      linkedin: "#",
      email: "scarranza@arttencorp.com",
    },
    color: "from-purple-600/20 to-purple-400/10",
  },
  {
    name: "Jaime Palomino",
    position: "Gerente TI",
    description:
      "Responsable de la infraestructura tecnológica y el desarrollo de soluciones innovadoras para nuestros clientes.",
    image: "/placeholder.svg?height=400&width=400",
    socialLinks: {
      linkedin: "#",
      email: "jpalomino@arttencorp.com",
    },
    color: "from-green-600/20 to-green-400/10",
  },
  {
    name: "Ariel Alcalde",
    position: "Jefe de Departamento | Diseño",
    description:
      "Dirige el equipo creativo, estableciendo estándares de calidad y asegurando la excelencia visual en cada proyecto.",
    image: "/placeholder.svg?height=400&width=400",
    socialLinks: {
      linkedin: "#",
      email: "aalcalde@arttencorp.com",
    },
    color: "from-amber-600/20 to-amber-400/10",
  },
]

export default function AboutPage() {
  const [selectedLocation, setSelectedLocation] = useState(globalPresence[0])
  const [hoveredMember, setHoveredMember] = useState<number | null>(null)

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
      <BackgroundSpheres spheres={aboutSpheres} />

      <Navbar />

      <main className="flex-1 pt-24 relative z-10">
        <section className="container py-12 md:py-20">
          <div className="mx-auto max-w-5xl space-y-16">
            {/* Hero Section */}
            <motion.div
              className="space-y-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="outline" className="px-3 py-1 border-blue-500/50 bg-blue-500/10 text-blue-400">
                Desde 2023
              </Badge>
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-400">
                Sobre Nosotros
              </h1>
              <p className="mx-auto max-w-[800px] text-muted-foreground md:text-xl/relaxed">
                Artten Corporation Management S.A.C. es una empresa peruana fundada en 2023 con presencia en 7 países
                del mundo, incluyendo Estados Unidos y Alemania.
              </p>
              <div className="flex justify-center gap-2 flex-wrap">
                <Badge variant="secondary" className="bg-white/10">
                  Diseño Digital
                </Badge>
                <Badge variant="secondary" className="bg-white/10">
                  Desarrollo Web
                </Badge>
                <Badge variant="secondary" className="bg-white/10">
                  Tecnología
                </Badge>
                <Badge variant="secondary" className="bg-white/10">
                  Innovación
                </Badge>
                <Badge variant="secondary" className="bg-white/10">
                  Global
                </Badge>
              </div>
            </motion.div>

            {/* Company Overview */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="space-y-4">
                <h2 className="text-3xl font-bold">Nuestra Historia</h2>
                <p className="text-muted-foreground">
                  Fundada en 2023, ArttenDesign nació como la división creativa de Artten Corporation Management S.A.C.,
                  con la visión de crear soluciones digitales que combinen diseño excepcional con tecnología de
                  vanguardia.
                </p>
                <p className="text-muted-foreground">
                  Lo que comenzó como un pequeño equipo en Lima, Perú, ha crecido rápidamente hasta convertirse en un
                  estudio de diseño y desarrollo con presencia internacional, trabajando con clientes de todo el mundo.
                </p>
                <p className="text-muted-foreground">
                  Nuestra filosofía se basa en la simplicidad, la funcionalidad y la atención al detalle. Creemos que el
                  mejor diseño es aquel que resuelve problemas reales de manera elegante y efectiva.
                </p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg blur-xl"></div>
                <div className="relative bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg p-6 shadow-xl">
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                      <Building className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold">Artten Corporation Management S.A.C.</h3>
                      <p className="text-sm text-muted-foreground">RUC 20612194743</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-blue-400" />
                      <span>Sede principal en Lima, Perú</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Globe className="w-5 h-5 text-blue-400" />
                      <span>Presencia en 7 países</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-400" />
                      <span>Equipo internacional de profesionales</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-blue-400" />
                      <span>Proyectos en múltiples industrias</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Timeline Section */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Nuestra Trayectoria</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Desde nuestra fundación, hemos crecido rápidamente expandiendo nuestra presencia global y
                  desarrollando soluciones innovadoras para nuestros clientes.
                </p>
              </div>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-blue-500/50 rounded-full"></div>

                <div className="space-y-12">
                  {timelineEvents.map((event, index) => (
                    <motion.div
                      key={index}
                      className={`flex items-center gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                        <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg p-6 shadow-xl">
                          <div className="text-blue-400 font-bold text-xl mb-2">{event.year}</div>
                          <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                          <p className="text-muted-foreground">{event.description}</p>
                        </div>
                      </div>

                      <div className="relative z-10 hidden md:block">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                          <event.icon className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      <div className="flex-1 hidden md:block"></div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Global Presence Section */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Presencia Global</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Operamos en 7 países alrededor del mundo, brindando servicios especializados y soluciones adaptadas a
                  diferentes mercados y culturas.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden h-[400px] relative">
                  {/* World map background */}
                  <div className="absolute inset-0">
                    <div className="relative w-full h-full">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20pantalla%202025-03-09%20a%20la%28s%29%2011.17.33%E2%80%AFa.%C2%A0m.-OgLkQH2hS0ANfUgFrKBJ5O6Yo1i6cz.png"
                        alt="World Map"
                        width={1200}
                        height={800}
                        className="w-full h-full object-cover"
                      />
                      {/* Overlay para mejorar visibilidad */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10"></div>
                      {/* Efecto de brillo en los bordes del mapa */}
                      <div className="absolute inset-0 box-border border-[1px] border-blue-400/30 rounded-lg"></div>
                    </div>
                  </div>

                  {/* Location markers */}
                  {globalPresence.map((location, index) => (
                    <motion.button
                      key={index}
                      className={`absolute w-6 h-6 rounded-full flex items-center justify-center cursor-pointer
                        ${selectedLocation.country === location.country ? "bg-blue-500 z-20" : "bg-white/20 hover:bg-white/40 z-10"}`}
                      style={{
                        left: `${((location.lng + 180) / 360) * 100}%`,
                        top: `${((90 - location.lat) / 180) * 100}%`,
                      }}
                      onClick={() => setSelectedLocation(location)}
                      whileHover={{ scale: 1.2 }}
                      animate={{
                        scale: selectedLocation.country === location.country ? [1, 1.2, 1] : 1,
                        transition: {
                          repeat: selectedLocation.country === location.country ? Number.POSITIVE_INFINITY : 0,
                          duration: 1.5,
                        },
                      }}
                    >
                      <span className="text-xs">{location.flag}</span>
                      {selectedLocation.country === location.country && (
                        <motion.div
                          className="absolute w-12 h-12 rounded-full border-2 border-blue-500"
                          animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 0] }}
                          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
                        ></motion.div>
                      )}
                    </motion.button>
                  ))}

                  {/* Selected location info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-md p-4">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{selectedLocation.flag}</div>
                      <div>
                        <h3 className="font-bold">
                          {selectedLocation.country} - {selectedLocation.city}
                        </h3>
                        <p className="text-sm text-muted-foreground">{selectedLocation.role}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg p-6 shadow-xl">
                  <h3 className="text-xl font-bold mb-4">
                    Nuestras <span className="text-blue-400">Zonas de Servicio</span>
                  </h3>
                  <ul className="space-y-3">
                    {globalPresence.map((location, index) => (
                      <motion.li
                        key={index}
                        className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors
                          ${selectedLocation.country === location.country ? "bg-blue-500/20 border border-blue-500/50" : "hover:bg-white/5"}`}
                        onClick={() => setSelectedLocation(location)}
                        whileHover={{ x: 5 }}
                      >
                        <span className="text-xl">{location.flag}</span>
                        <div>
                          <div className="font-medium">{location.country}</div>
                          <div className="text-sm text-muted-foreground">{location.city}</div>
                        </div>
                        <ChevronRight
                          className={`ml-auto w-4 h-4 ${selectedLocation.country === location.country ? "text-blue-400" : "text-muted-foreground"}`}
                        />
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Values Section */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Nuestros Valores</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Estos principios fundamentales guían nuestras decisiones y definen nuestra cultura empresarial.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {companyValues.map((value, index) => (
                  <motion.div
                    key={index}
                    className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg p-6 shadow-xl relative overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-20`}></div>
                    <div className="relative z-10">
                      <div className="mb-4">{value.icon}</div>
                      <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Team Section */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Nuestro Equipo</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Conoce a las personas detrás de ArttenDesign, profesionales apasionados que lideran nuestra visión y
                  hacen posible nuestro éxito.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={index}
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onHoverStart={() => setHoveredMember(index)}
                    onHoverEnd={() => setHoveredMember(null)}
                  >
                    {/* Background glow effect */}
                    <motion.div
                      className={`absolute -inset-0.5 rounded-xl bg-gradient-to-r ${member.color} opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300`}
                      animate={{
                        opacity: hoveredMember === index ? 0.7 : 0,
                      }}
                    ></motion.div>

                    <div className="relative bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden h-full">
                      {/* Image container with gradient overlay */}
                      <div className="relative h-64 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10"></div>
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={member.name}
                          width={400}
                          height={400}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        {/* Position badge */}
                        <div className="absolute top-4 right-4 z-20">
                          <Badge className="bg-blue-500/80 backdrop-blur-sm text-white border-none">
                            {member.position}
                          </Badge>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                        <p className="text-muted-foreground mb-4">{member.description}</p>

                        {/* Social links */}
                        <div className="flex items-center gap-3">
                          <motion.a
                            href={member.socialLinks.linkedin}
                            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500/20 transition-colors"
                            whileHover={{ scale: 1.1 }}
                          >
                            <Linkedin className="w-4 h-4" />
                          </motion.a>
                          <motion.a
                            href={`mailto:${member.socialLinks.email}`}
                            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500/20 transition-colors"
                            whileHover={{ scale: 1.1 }}
                          >
                            <Mail className="w-4 h-4" />
                          </motion.a>
                          <span className="text-sm text-muted-foreground ml-auto flex items-center">
                            <ExternalLink className="w-3 h-3 mr-1" /> Perfil
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Mission & Vision */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg p-6 shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-blue-600/20 opacity-20"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">Nuestra Misión</h3>
                  <p className="text-muted-foreground">
                    Nuestra misión es transformar ideas en experiencias digitales excepcionales que impulsen el
                    crecimiento de nuestros clientes y generen un impacto positivo en sus usuarios, combinando diseño
                    innovador con tecnología de vanguardia.
                  </p>
                </div>
              </div>

              <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg p-6 shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-purple-600/20 opacity-20"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">Nuestra Visión</h3>
                  <p className="text-muted-foreground">
                    Aspiramos a ser reconocidos globalmente como un referente en diseño y desarrollo digital, creando
                    soluciones innovadoras que establezcan nuevos estándares en la industria y contribuyan al éxito de
                    nuestros clientes en todo el mundo.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              className="flex justify-center pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-500 hover:to-blue-300 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:scale-105"
              >
                <Link href="/#contacto">
                  Trabaja con Nosotros
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}
