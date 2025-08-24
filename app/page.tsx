"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, MessageSquare, ChevronRight } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Navbar } from "@/components/navbar"
import ServicesCarousel from "@/components/services-carousel"
import ScrollIndicator from "@/components/scroll-indicator"
import PricingPreviewSection from "@/components/pricing-preview-section"
import { BrowserPreview } from "@/components/browser-preview"
import { motion } from "framer-motion"
import { InstagramQR } from "@/components/instagram-qr"
// Importar el nuevo componente JoinProfessionalsSection:
import JoinProfessionalsSection from "@/components/join-professionals-section"
// Importar el nuevo componente MajorClientsSection
import MajorClientsSection from "@/components/major-clients-section"
// Importar el componente PromoPopup
import PromoPopup from "@/components/promo-popup"
// Importar el componente de datos estructurados
import HomeStructuredData from "@/components/home-structured-data"
import SEOHead from "@/components/seo-head"

// Define spheres for different sections
const headerSpheres = [
  {
    size: "600px",
    top: "50%",
    left: "50%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.8), rgba(30, 64, 175, 0.6))",
    delay: 0,
    opacity: 0.7,
    intensity: 1.5,
  },
]

const serviceSpheres = [
  {
    size: "300px",
    top: "10%",
    left: "5%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.5), rgba(30, 64, 175, 0.3))",
    delay: 0.1,
    opacity: 0.3,
    intensity: 0.8,
  },
  {
    size: "250px",
    top: "70%",
    left: "80%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.4), rgba(30, 64, 175, 0.2))",
    delay: 0.2,
    opacity: 0.25,
    intensity: 0.6,
  },
]

const clientsSpheres = [
  {
    size: "400px",
    top: "50%",
    left: "20%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.6), rgba(30, 64, 175, 0.4))",
    delay: 0.15,
    opacity: 0.2,
    intensity: 0.7,
  },
  {
    size: "350px",
    top: "30%",
    left: "70%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.5), rgba(30, 64, 175, 0.3))",
    delay: 0.25,
    opacity: 0.15,
    intensity: 0.5,
  },
]

const contactSpheres = [
  {
    size: "320px",
    top: "20%",
    left: "10%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.4), rgba(30, 64, 175, 0.2))",
    delay: 0.1,
    opacity: 0.2,
    intensity: 0.6,
  },
  {
    size: "280px",
    top: "70%",
    left: "85%",
    color: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.3), rgba(30, 64, 175, 0.1))",
    delay: 0.2,
    opacity: 0.15,
    intensity: 0.4,
  },
]

// BackgroundSpheres component
const BackgroundSpheres = ({ spheres }: { spheres: any[] }) => {
  return (
    <>
      {spheres.map((sphere, index) => (
        <div
          key={index}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: sphere.size,
            height: sphere.size,
            top: sphere.top,
            left: sphere.left,
            background: sphere.color,
            opacity: sphere.opacity,
            filter: `blur(50px)`,
            animationDelay: `${sphere.delay}s`,
          }}
        />
      ))}
    </>
  )
}

// Añadir los datos de presencia global
const globalPresence = [
  { country: "Perú", city: "Lima", flag: "🇵🇪", role: "Sede Principal", lat: -12.046374, lng: -77.042793 },
  { country: "Estados Unidos", city: "Miami", flag: "🇺🇸", role: "Oficina Regional", lat: 25.761681, lng: -80.191788 },
  { country: "Alemania", city: "Berlín", flag: "🇩🇪", role: "Centro Tecnológico", lat: 52.520008, lng: 13.404954 },
  { country: "México", city: "Ciudad de México", flag: "🇲🇽", role: "Desarrollo", lat: 19.432608, lng: -99.133209 },
  { country: "Colombia", city: "Bogotá", flag: "🇨🇴", role: "Diseño", lat: 4.710989, lng: -74.072092 },
  { country: "Chile", city: "Santiago", flag: "🇨🇱", role: "Marketing", lat: -33.447487, lng: -70.673676 },
  { country: "España", city: "Madrid", flag: "🇪🇸", role: "Ventas", lat: 40.416775, lng: -3.70379 },
]

// Añadir los componentes SEO dentro del componente principal, justo antes del return
export default function Home() {
  // Eliminamos los estados y efectos relacionados con el preloader
  const [selectedLocation, setSelectedLocation] = useState(globalPresence[0])

  return (
    <div className="flex min-h-screen flex-col bg-black relative overflow-hidden">
      {/* Componentes SEO */}
      <SEOHead
        title="ArttenDesign | Soluciones Digitales Profesionales | Tú eliges el precio"
        description="Empresa líder en diseño web, gráfico y desarrollo de aplicaciones con presencia en 7 países. Conectamos empresas con los mejores profesionales del diseño a precios flexibles."
        keywords="diseño web, desarrollo web, diseño UI/UX, desarrollo móvil, tecnología, diseño gráfico, servicios digitales, precios flexibles, ArttenCorp, diseño 3D"
      />
      <HomeStructuredData />

      {/* Popup promocional */}
      <PromoPopup />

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

      <Navbar />

      <main className="flex-1 relative z-10">
        <section className="container min-h-screen flex items-center justify-center relative px-4 sm:px-6 py-16 md:py-0">
          {/* Nuevo componente Spline con los bloques */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20pantalla%202025-03-08%20a%20la%28s%29%2011.55.54%E2%80%AFp.%C2%A0m.-tTI8kmUbam9dDZrDOEt7pV05TCMlbz.png"
              alt="Diseño digital profesional con formas geométricas abstractas - ArttenDesign"
              fill
              className="object-cover opacity-50 animate-float"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>

          {/* Interactive sphere behind the header text */}
          <div className="pointer-events-none"></div>

          {/* Modificar la sección del título principal en la primera sección */}
          <div className="flex flex-col items-center md:items-start justify-center relative z-10 w-full max-w-6xl mx-auto mt-16 md:mt-0">
            <div className="space-y-6 animate-slide-up text-center md:text-left max-w-full md:max-w-2xl px-4">
              <span className="inline-block px-3 py-1 text-xs font-medium bg-blue-500/20 text-blue-300 rounded-full mb-2">
                Nueva Apariencia
              </span>
              <h1 className="text-4xl tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
                <span
                  className="bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent block font-normal"
                  style={{
                    textShadow: "0px 4px 6px rgba(0,0,0,0.5)",
                    transform: "perspective(500px) rotateX(5deg)",
                    paddingBottom: "5px",
                    WebkitTextStroke: "1px rgba(255,255,255,0.8)",
                  }}
                >
                  Tu precio,
                </span>
                <span
                  className="bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent block font-normal"
                  style={{
                    textShadow: "0px 4px 6px rgba(0,0,0,0.5)",
                    transform: "perspective(500px) rotateX(5deg)",
                    paddingBottom: "5px",
                    WebkitTextStroke: "1px rgba(255,255,255,0.8)",
                  }}
                >
                  Tus Reglas
                </span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-[600px] mx-auto md:mx-0 font-light">
                Tu mejor aliado para integrar tecnologías en tu empresa o Startup.
              </p>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button
                asChild
                size="lg"
                className="transition-all duration-300 h-12 text-base font-medium rounded-md bg-blue-600 hover:bg-blue-700"
              >
                <a href="https://wa.me/51972728663" target="_blank" rel="noopener noreferrer">
                  Contáctanos
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="transition-all duration-300 h-12 text-base font-medium rounded-md border-white/30 text-white hover:bg-white/10"
              >
                <Link href="/nosotros">Sobre Nosotros</Link>
              </Button>
            </div>
          </div>
          <ScrollIndicator className="hidden md:block" />
        </section>

        {/* Eliminamos la sección de PriceCarouselWide */}

        {/* El resto del código se mantiene igual */}
        <section id="servicios" className="py-16 md:py-24">
          <ServicesCarousel />
        </section>

        <PricingPreviewSection />

        <section className="py-16 md:py-24 relative overflow-hidden">
          <div className="container relative z-10">
            <div className="space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">Panel Intuitivo</h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed text-white">
                Una interfaz moderna y fácil de usar para gestionar tus proyectos y comunicarte con los diseñadores.
              </p>
            </div>

            <div className="mt-12">
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, type: "spring" }}
              >
                <BrowserPreview url="arttendesign.vercel.app/dashboard">
                  {/* El contenido se maneja dentro del componente */}
                </BrowserPreview>
              </motion.div>
            </div>
          </div>

          {/* Background spheres */}
          <div className="absolute -top-20 -right-20 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[100px]" />
        </section>

        {/* Metrics Section */}
        <section className="py-16 md:py-24 relative">
          {/* Background spheres for clients section */}
          <BackgroundSpheres spheres={clientsSpheres} />

          <div className="container relative z-10 px-4 sm:px-6">
            <article className="rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-blue-950/40 via-blue-900/20 to-indigo-900/30 backdrop-blur-md shadow-xl">
              <div className="p-6 md:p-8 lg:p-12">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                  {/* 500+ Clients Metric */}
                  <div className="text-center space-y-4 animate-fade-in">
                    <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-extrabold tracking-tight animate-pulse-slow relative group">
                      <span className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent inline-block animate-float">
                        500+
                      </span>
                      <span className="absolute inset-0 bg-gradient-to-r from-blue-700/0 via-blue-500/30 to-blue-700/0 bg-clip-text text-transparent blur-sm opacity-75 animate-shimmer-slow"></span>
                    </h2>
                    <p className="text-lg sm:text-xl md:text-2xl font-medium text-white">
                      clientes en América Latina y <span className="text-blue-400">El mundo</span>
                    </p>
                  </div>

                  {/* 15+ Professionals Metric */}
                  <div className="text-center space-y-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
                    <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-extrabold tracking-tight animate-pulse-slow relative group">
                      <span
                        className="bg-gradient-to-r from-indigo-600 to-blue-400 bg-clip-text text-transparent inline-block animate-float"
                        style={{ animationDelay: "0.5s" }}
                      >
                        15+
                      </span>
                      <span
                        className="absolute inset-0 bg-gradient-to-r from-indigo-600/0 via-blue-400/30 to-indigo-600/0 bg-clip-text text-transparent blur-sm opacity-75 animate-shimmer-slow"
                        style={{ animationDelay: "0.5s" }}
                      ></span>
                    </h2>
                    <p className="text-lg sm:text-xl md:text-2xl font-medium text-white">
                      Profesionales calificados <span className="text-blue-400">a tu cargo</span>
                    </p>
                  </div>
                </div>

                {/* Línea divisoria sutil */}
                <div className="w-full max-w-4xl mx-auto my-8 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>

                {/* Texto descriptivo */}
                <p className="text-center text-muted-foreground max-w-2xl mx-auto text-white text-sm sm:text-base">
                  Nuestro equipo de profesionales altamente calificados ha ayudado a más de 500 clientes a nivel global
                  a transformar sus ideas en soluciones digitales excepcionales.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Añadir la sección de clientes destacados aquí */}
        <MajorClientsSection />

        {/* Reemplazar la sección de ubicaciones con la versión de la página "Sobre Nosotros" */}
        <section id="ubicaciones" className="py-16 md:py-24 relative">
          <div className="container space-y-12 px-4 sm:px-6">
            <div className="space-y-4 text-center animate-fade-in">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-white">Presencia Global</h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed text-white text-sm sm:text-base">
                Nuestro equipo trabaja desde diferentes partes del mundo, brindando soluciones con perspectiva global y
                conocimiento local.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden h-[300px] md:h-[400px] relative">
                {/* World map background */}
                <div className="absolute inset-0">
                  <div className="relative w-full h-full">
                    <Image
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20pantalla%202025-03-09%20a%20la%28s%29%2011.17.33%E2%80%AFa.%C2%A0m.-OgLkQH2hS0ANfUgFrKBJ5O6Yo1i6cz.png"
                      alt="Mapa mundial mostrando la presencia global de ArttenDesign en 7 países"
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
                    className={`absolute w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center cursor-pointer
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
                    <span className="text-[10px] md:text-xs">{location.flag}</span>
                    {selectedLocation.country === location.country && (
                      <motion.div
                        className="absolute w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-blue-500"
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 0] }}
                        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
                      ></motion.div>
                    )}
                  </motion.button>
                ))}

                {/* Selected location info */}
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-md p-3 md:p-4">
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="text-xl md:text-2xl">{selectedLocation.flag}</div>
                    <div>
                      <h3 className="font-bold text-white text-sm md:text-base">
                        {selectedLocation.country} - {selectedLocation.city}
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground">{selectedLocation.role}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg p-4 md:p-6 shadow-xl">
                <h3 className="text-lg md:text-xl font-bold mb-4 text-white">
                  Nuestras <span className="text-blue-400">Zonas de Servicio</span>
                </h3>
                <ul className="space-y-2 md:space-y-3">
                  {globalPresence.map((location, index) => (
                    <motion.li
                      key={index}
                      className={`flex items-center gap-2 md:gap-3 p-2 rounded-lg cursor-pointer transition-colors
                    ${selectedLocation.country === location.country ? "bg-blue-500/20 border border-blue-500/50" : "hover:bg-white/5"}`}
                      onClick={() => setSelectedLocation(location)}
                      whileHover={{ x: 5 }}
                    >
                      <span className="text-lg md:text-xl">{location.flag}</span>
                      <div>
                        <div className="font-medium text-white text-sm md:text-base">{location.country}</div>
                        <div className="text-xs md:text-sm text-muted-foreground">{location.city}</div>
                      </div>
                      <ChevronRight
                        className={`ml-auto w-3 h-3 md:w-4 md:h-4 ${selectedLocation.country === location.country ? "text-blue-400" : "text-muted-foreground"}`}
                      />
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Sección para contratar profesionales */}
        <JoinProfessionalsSection />

        <section id="contacto" className="py-16 md:py-24 bg-muted/10 relative">
          {/* Background spheres for contact section */}
          <BackgroundSpheres spheres={contactSpheres} />

          <div className="container relative z-10 px-4 sm:px-6">
            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
              <div className="flex flex-col justify-center space-y-4 animate-slide-up">
                <div className="space-y-2 text-center md:text-left">
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tighter sm:text-4xl text-white">
                    Contáctanos
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground md:text-xl/relaxed text-white">
                    ¿Listo para comenzar tu próximo proyecto? Contáctanos para discutir cómo podemos ayudarte.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 transition-transform duration-200 hover:translate-x-1">
                    <Mail className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                    <span className="text-white text-sm md:text-base">hola@arttendesign.com</span>
                  </div>
                  <div className="flex items-center gap-2 transition-transform duration-200 hover:translate-x-1">
                    <MessageSquare className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                    <span className="text-white text-sm md:text-base">+1 (555) 123-4567</span>
                  </div>
                </div>
              </div>
              <div className="animate-slide-up stagger-2">
                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-white"
                      >
                        Nombre
                      </label>
                      <Input
                        id="name"
                        placeholder="Ingresa tu nombre"
                        className="bg-background/50 backdrop-blur-sm transition-all duration-200 focus:border-white/30 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-white"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Ingresa tu email"
                        className="bg-background/50 backdrop-blur-sm transition-all duration-200 focus:border-white/30 text-white"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="subject"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-white"
                    >
                      Asunto
                    </label>
                    <Input
                      id="subject"
                      placeholder="Ingresa el asunto"
                      className="bg-background/50 backdrop-blur-sm transition-all duration-200 focus:border-white/30 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-white"
                    >
                      Mensaje
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Ingresa tu mensaje"
                      className="min-h-[120px] md:min-h-[150px] bg-background/50 backdrop-blur-sm transition-all duration-200 focus:border-white/30 text-white"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
                  >
                    Enviar Mensaje
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <InstagramQR />
    </div>
  )
}
