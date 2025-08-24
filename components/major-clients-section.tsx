"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Star, Award, Shield, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

// Datos de los clientes principales con información mejorada para SEO
const majorClients = [
  {
    name: "SparkedHost",
    logo: "https://sparkedhost.com/src/img/branding/Logos/SVG/Logo-TransparentBG.svg",
    description:
      "Proveedor líder de servicios de hosting para servidores de juegos, con soluciones personalizadas y soporte 24/7.",
    longDescription:
      "SparkedHost ofrece servicios de hosting de alta calidad para servidores de juegos, con un enfoque en rendimiento, estabilidad y soporte técnico especializado. Sus soluciones personalizadas permiten a los usuarios configurar y gestionar servidores de juegos con facilidad.",
    website: "https://sparkedhost.com/",
    color: "from-blue-600/20 to-blue-400/10",
    icon: Star,
    partnership: "Partner Tecnológico",
    year: "Desde 2021",
    testimonial:
      "ArttenDesign ha transformado nuestra presencia digital con un diseño web que refleja perfectamente nuestra marca.",
  },
  {
    name: "Modern Hosting",
    logo: "https://modernhosting.com/logo.webp",
    description:
      "Plataforma de hosting innovadora que ofrece soluciones de alojamiento web de alto rendimiento y escalables.",
    longDescription:
      "Modern Hosting proporciona soluciones de alojamiento web innovadoras con tecnología de vanguardia, garantizando velocidad, seguridad y escalabilidad para sitios web y aplicaciones. Su infraestructura de última generación asegura un rendimiento óptimo para proyectos de cualquier tamaño.",
    website: "https://modernhosting.com/",
    color: "from-purple-600/20 to-purple-400/10",
    icon: Shield,
    partnership: "Partner Estratégico",
    year: "Desde 2022",
    testimonial:
      "La colaboración con ArttenDesign nos ha permitido ofrecer una experiencia de usuario excepcional en nuestra plataforma.",
  },
  {
    name: "Easy Minecraft Hosting",
    logo: "https://easyminecrafthosting.com/_ipx/w_420&f_webp/img/logos/logo_text.png",
    description:
      "Servicio especializado en hosting para Minecraft, con configuración instantánea y planes adaptados a cada necesidad.",
    longDescription:
      "Easy Minecraft Hosting se especializa en proporcionar servidores Minecraft optimizados con configuración instantánea, panel de control intuitivo y soporte técnico especializado. Sus planes están diseñados específicamente para ofrecer la mejor experiencia de juego con mínima latencia y máxima estabilidad.",
    website: "https://easyminecrafthosting.com/",
    color: "from-green-600/20 to-green-400/10",
    icon: Users,
    partnership: "Partner de Servicios",
    year: "Desde 2020",
    testimonial:
      "El rediseño de nuestra interfaz por ArttenDesign ha mejorado significativamente la experiencia de nuestros usuarios.",
  },
  {
    name: "Altivox",
    logo: "/altivox-banner.png",
    description:
      "Proveedor de servicios de hosting con soluciones avanzadas y una comunidad activa de usuarios en Discord.",
    longDescription:
      "Altivox ofrece servicios de hosting de alta calidad con un enfoque en la comunidad y el soporte personalizado. Su plataforma integra tecnologías avanzadas para garantizar rendimiento y seguridad, mientras mantiene una comunidad activa de usuarios a través de su servidor de Discord.",
    website: "https://discord.gg/altivox",
    color: "from-cyan-600/20 to-cyan-400/10",
    icon: Award,
    partnership: "Partner Premium",
    year: "Desde 2023",
    testimonial: "ArttenDesign ha sido fundamental en la creación de nuestra identidad visual y presencia digital.",
  },
  {
    name: "AS Laboratorios",
    logo: "/as-laboratorios-logo.png",
    description:
      "Empresa especializada en biotecnología y clonación de plantas, con soluciones innovadoras para el control biológico y la agricultura sostenible.",
    longDescription:
      "AS Laboratorios es una empresa líder en biotecnología vegetal y control biológico, dedicada a desarrollar soluciones sostenibles para la agricultura. Su trabajo en clonación de plantas y técnicas de cultivo in vitro contribuye significativamente a la producción agrícola sostenible y la conservación de especies vegetales.",
    website: "https://aslaboratorios.com/",
    color: "from-green-600/20 to-lime-500/10",
    icon: Shield,
    partnership: "Partner Científico",
    year: "Desde 2022",
    testimonial:
      "La plataforma digital desarrollada por ArttenDesign ha revolucionado nuestra forma de gestionar los procesos de laboratorio.",
  },
]

// Componente para el carrusel de testimonios
const TestimonialCarousel = ({ testimonials }: { testimonials: string[] }) => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <div className="relative h-24 overflow-hidden rounded-lg bg-black/20 backdrop-blur-sm p-4 border border-white/10">
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: current === index ? 1 : 0,
            y: current === index ? 0 : 20,
          }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex items-center justify-center p-4 text-center"
        >
          <p className="text-sm md:text-base italic text-white/80">"{testimonial}"</p>
        </motion.div>
      ))}

      <div className="absolute bottom-2 left-0 right-0 flex justify-center space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full ${current === index ? "bg-primary" : "bg-white/30"}`}
            onClick={() => setCurrent(index)}
            aria-label={`Ver testimonio ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default function MajorClientsSection() {
  // Referencia para la sección para animaciones de scroll
  const sectionRef = useRef<HTMLElement>(null)

  // Extraer testimonios para el carrusel
  const testimonials = majorClients.map((client) => client.testimonial)

  // Datos estructurados para SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ArttenDesign",
    url: "https://arttendesign.com",
    logo: "https://arttendesign.com/logo.png",
    partner: majorClients.map((client) => ({
      "@type": "Organization",
      name: client.name,
      url: client.website,
      logo: client.logo.startsWith("http") ? client.logo : `https://arttendesign.com${client.logo}`,
    })),
  }

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 relative overflow-hidden"
      id="clientes-destacados"
      aria-labelledby="clients-heading"
    >
      {/* Fondo con efecto de partículas */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-blue-950/20 to-black/50">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent"></div>
        </div>
      </div>

      {/* Datos estructurados para SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <div className="container relative z-10">
        <motion.div
          className="space-y-4 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2
            id="clients-heading"
            className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300"
          >
            Clientes Destacados
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed text-white/80">
            Empresas líderes en sus sectores que confían en nosotros para sus soluciones digitales.
          </p>
        </motion.div>

        {/* Carrusel de testimonios */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <TestimonialCarousel testimonials={testimonials} />
        </motion.div>

        {/* Grid de clientes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {majorClients.map((client, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Background glow effect */}
              <motion.div
                className={`absolute -inset-0.5 rounded-xl bg-gradient-to-r ${client.color} opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300`}
                whileHover={{ opacity: 0.7 }}
              ></motion.div>

              <div className="relative bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden h-full flex flex-col">
                {/* Badge de partnership */}
                <div className="absolute top-3 right-3 z-10">
                  <div className="px-2 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs font-medium border border-white/10 flex items-center gap-1">
                    <client.icon className="h-3 w-3 text-primary" />
                    <span>{client.partnership}</span>
                  </div>
                </div>

                {/* Logo container */}
                <div className="relative h-32 flex items-center justify-center p-6 bg-gradient-to-b from-white/5 to-transparent">
                  <div className="relative h-full w-full flex items-center justify-center">
                    <Image
                      src={client.logo || "/placeholder.svg"}
                      alt={`Logo de ${client.name} - Cliente destacado de ArttenDesign`}
                      width={200}
                      height={80}
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold">{client.name}</h3>
                      <span className="text-xs text-white/60">{client.year}</span>
                    </div>
                    <p className="text-muted-foreground mb-4">{client.description}</p>
                  </div>

                  {/* Visit website button */}
                  <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-primary/20 transition-colors duration-300 mt-auto"
                  >
                    <Link
                      href={client.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visitar el sitio web de ${client.name}`}
                    >
                      <span>Visitar sitio web</span>
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA para convertirse en cliente */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="inline-block p-0.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">
            <Button
              asChild
              variant="outline"
              className="bg-black hover:bg-black/80 text-white border-0 rounded-[0.3rem]"
              size="lg"
            >
              <Link href="/contacto">
                <span>Conviértete en cliente destacado</span>
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-white/60">
            Únete a nuestra lista de clientes satisfechos y lleva tu negocio al siguiente nivel
          </p>
        </motion.div>
      </div>
    </section>
  )
}
