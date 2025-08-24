"use client"

import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, useInView, useAnimation } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CuboidIcon as Cube,
  Box,
  Layers,
  Monitor,
  ArrowRight,
  ChevronRight,
  Users,
  Zap,
  Clock,
  Building,
  Gamepad2,
  ShoppingBag,
} from "lucide-react"

// Componente para animación de contador
const Counter = ({ from, to, duration = 2 }) => {
  const [count, setCount] = useState(from)
  const nodeRef = useRef(null)
  const inView = useInView(nodeRef, { once: true, margin: "-100px" })

  useEffect(() => {
    let startTime
    let animationFrame

    if (inView) {
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
        setCount(Math.floor(from + progress * (to - from)))

        if (progress < 1) {
          animationFrame = requestAnimationFrame(step)
        }
      }

      animationFrame = requestAnimationFrame(step)
    }

    return () => cancelAnimationFrame(animationFrame)
  }, [inView, from, to, duration])

  return <span ref={nodeRef}>{count}</span>
}

// Componente para animación de texto por letra
const AnimatedText = ({ text, className }) => {
  const words = text.split(" ")

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
  }

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  }

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="inline-block mr-1">
          {word}
        </motion.span>
      ))}
    </motion.div>
  )
}

// Componente para tarjeta de servicio con animación
const ServiceCard = ({ icon: Icon, title, description, features, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      className="group rounded-xl border border-white/10 bg-gradient-to-br from-black/60 to-black/40 p-6 backdrop-blur-sm transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 text-primary">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mb-3 text-xl font-bold">{title}</h3>
      <p className="mb-5 text-muted-foreground">{description}</p>
      <ul className="space-y-3 text-sm text-muted-foreground">
        {features.map((feature, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 * index }}
            viewport={{ once: true }}
            className="flex items-center"
          >
            <ArrowRight className="mr-2 h-4 w-4 text-primary" />
            {feature}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}

// Componente para proceso con animación
const ProcessStep = ({ number, title, description, isLast = false }) => {
  const controls = useAnimation()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (inView) {
      controls.start("visible")
    }
  }, [controls, inView])

  return (
    <div className="relative" ref={ref}>
      {!isLast && (
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/50 to-transparent lg:hidden"
          initial={{ scaleY: 0, originY: 0 }}
          animate={controls}
          variants={{
            visible: { scaleY: 1, transition: { duration: 1, ease: "easeOut" } },
          }}
        ></motion.div>
      )}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground mb-4 shadow-lg shadow-primary/20"
          initial={{ scale: 0 }}
          animate={controls}
          variants={{
            visible: { scale: 1, transition: { type: "spring", stiffness: 200, damping: 10 } },
          }}
        >
          <span className="text-xl font-bold">{number}</span>
        </motion.div>
        <motion.h3
          className="text-xl font-bold mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          variants={{
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } },
          }}
        >
          {title}
        </motion.h3>
        <motion.p
          className="text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={controls}
          variants={{
            visible: { opacity: 1, transition: { duration: 0.5, delay: 0.3 } },
          }}
        >
          {description}
        </motion.p>
      </div>
    </div>
  )
}

// Componente para beneficio con animación
const Benefit = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      className="flex gap-4"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </motion.div>
  )
}

// Componente para testimonios
const Testimonial = ({ quote, author, position, company, image, active }) => {
  return (
    <motion.div
      className={`absolute inset-0 flex flex-col justify-center p-8 transition-opacity duration-500 ${active ? "opacity-100 z-10" : "opacity-0 z-0"}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.9 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative mb-8 text-xl italic text-muted-foreground">
        <span className="absolute -top-8 -left-2 text-6xl text-primary/20">"</span>
        {quote}
        <span className="absolute -bottom-8 -right-2 text-6xl text-primary/20">"</span>
      </div>
      <div className="flex items-center">
        <div className="mr-4 h-14 w-14 overflow-hidden rounded-full border-2 border-primary/20">
          <Image
            src={image || "/placeholder.svg"}
            alt={author}
            width={56}
            height={56}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="font-bold">{author}</p>
          <p className="text-sm text-muted-foreground">
            {position}, {company}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

// Componente para modelo 3D con animación
const Model3DCard = ({ title, category, image, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative aspect-square overflow-hidden rounded-lg"
    >
      <Image
        src={image || "/placeholder.svg?height=600&width=600"}
        alt={title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-6">
        <div>
          <h3 className="text-lg font-bold">{title}</h3>
          <p className="text-sm text-muted-foreground">{category}</p>
          <Button variant="link" className="p-0 mt-2 text-primary">
            <span className="flex items-center">
              Ver detalles
              <ChevronRight className="ml-1 h-4 w-4" />
            </span>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

// Componente para tecnología con animación
const TechnologyCard = ({ name, icon: Icon, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flex flex-col items-center text-center p-4"
    >
      <div className="mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary">
        <Icon className="h-8 w-8" />
      </div>
      <h3 className="text-lg font-bold mb-2">{name}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </motion.div>
  )
}

export default function DisenoModelado3DPage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [tab, setTab] = useState("modelado")

  const testimonials = [
    {
      quote:
        "El equipo de ArttenDesign creó modelos 3D impresionantes para nuestro proyecto arquitectónico. La atención al detalle y el realismo superaron nuestras expectativas.",
      author: "Carlos Rodríguez",
      position: "Director de Proyectos",
      company: "Arquitectos Asociados",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      quote:
        "Gracias a los modelos 3D de ArttenDesign, pudimos visualizar nuestros productos antes de la fabricación, ahorrando tiempo y recursos en el proceso de desarrollo.",
      author: "Laura Martínez",
      position: "Gerente de Producto",
      company: "Innovación Industrial",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      quote:
        "Los personajes y entornos 3D que crearon para nuestro videojuego son excepcionales. El nivel de detalle y la optimización son perfectos para nuestras necesidades.",
      author: "Miguel Sánchez",
      position: "Director Creativo",
      company: "GameDev Studios",
      image: "/placeholder.svg?height=100&width=100",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  // Referencias y animaciones para efectos de parallax
  const targetRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  // Modelos 3D para el portafolio
  const models3D = [
    {
      title: "Edificio Corporativo",
      category: "Arquitectura",
      image: "/placeholder.svg?height=600&width=600&text=Edificio+3D",
    },
    {
      title: "Personaje de Videojuego",
      category: "Entretenimiento",
      image: "/placeholder.svg?height=600&width=600&text=Personaje+3D",
    },
    {
      title: "Producto Electrónico",
      category: "Diseño Industrial",
      image: "/placeholder.svg?height=600&width=600&text=Producto+3D",
    },
    {
      title: "Interior Residencial",
      category: "Arquitectura",
      image: "/placeholder.svg?height=600&width=600&text=Interior+3D",
    },
    {
      title: "Vehículo Conceptual",
      category: "Automotriz",
      image: "/placeholder.svg?height=600&width=600&text=Vehículo+3D",
    },
    {
      title: "Escena para Animación",
      category: "Entretenimiento",
      image: "/placeholder.svg?height=600&width=600&text=Escena+3D",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section con Parallax */}
      <motion.section ref={targetRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black" />
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Diseño y Modelado 3D"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        <div className="container relative z-10 mx-auto px-4 md:px-6 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block mb-6 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
            >
              Servicios Profesionales
            </motion.div>

            <AnimatedText
              text="Diseño y Modelado 3D de Alta Calidad"
              className="mb-6 text-4xl font-bold tracking-tight md:text-6xl"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mb-8 text-xl text-muted-foreground md:text-2xl"
            >
              Creamos modelos 3D realistas y detallados para arquitectura, productos, videojuegos y más.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary"
                asChild
              >
                <Link href="/dashboard/cliente/nuevo-proyecto">
                  <span className="flex items-center">
                    Solicitar Proyecto
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </span>
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5" asChild>
                <Link href="#servicios">
                  <span className="flex items-center">
                    Ver Servicios
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </span>
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <Link href="#servicios" className="flex flex-col items-center text-sm text-muted-foreground">
            <span className="mb-2">Descubre más</span>
            <div className="h-10 w-6 rounded-full border-2 border-muted-foreground flex justify-center">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="h-2 w-2 rounded-full bg-primary mt-1"
              />
            </div>
          </Link>
        </motion.div>
      </motion.section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-black to-black/90">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="text-4xl font-bold text-primary mb-2">
                +<Counter from={0} to={350} />
              </p>
              <p className="text-muted-foreground">Modelos 3D Creados</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="text-4xl font-bold text-primary mb-2">
                +<Counter from={0} to={120} />
              </p>
              <p className="text-muted-foreground">Clientes Satisfechos</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="text-4xl font-bold text-primary mb-2">
                <Counter from={0} to={7} />+
              </p>
              <p className="text-muted-foreground">Años de Experiencia</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="text-4xl font-bold text-primary mb-2">
                <Counter from={0} to={15} />
              </p>
              <p className="text-muted-foreground">Premios Recibidos</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section with Tabs */}
      <section id="servicios" className="py-20 bg-gradient-to-b from-black/90 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-block mb-4 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
            >
              Nuestros Servicios
            </motion.div>

            <AnimatedText
              text="Soluciones de Modelado 3D Profesional"
              className="text-3xl font-bold tracking-tight mb-6 md:text-4xl"
            />

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto text-muted-foreground"
            >
              Ofrecemos servicios de modelado 3D de alta calidad para diversas industrias y aplicaciones.
            </motion.p>
          </div>

          <Tabs defaultValue="modelado" value={tab} onValueChange={setTab} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="bg-black/40 border border-white/10 p-1">
                <TabsTrigger
                  value="modelado"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Modelado 3D
                </TabsTrigger>
                <TabsTrigger
                  value="arquitectura"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Arquitectura
                </TabsTrigger>
                <TabsTrigger
                  value="animacion"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Animación 3D
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="modelado" className="mt-0">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <ServiceCard
                  icon={Cube}
                  title="Modelado de Personajes"
                  description="Creamos personajes 3D detallados y expresivos para videojuegos, animaciones y realidad virtual."
                  features={[
                    "Modelado de alta y baja poligonización",
                    "Rigging y preparación para animación",
                    "Texturas y materiales realistas",
                  ]}
                  delay={0.1}
                />
                <ServiceCard
                  icon={Box}
                  title="Modelado de Productos"
                  description="Desarrollamos modelos 3D precisos de productos para visualización, marketing y fabricación."
                  features={[
                    "Modelado basado en planos técnicos",
                    "Visualización fotorrealista",
                    "Preparación para impresión 3D",
                  ]}
                  delay={0.2}
                />
                <ServiceCard
                  icon={Layers}
                  title="Modelado de Entornos"
                  description="Creamos entornos y escenarios 3D inmersivos para videojuegos, realidad virtual y visualizaciones."
                  features={[
                    "Paisajes y exteriores detallados",
                    "Interiores y ambientación",
                    "Optimización para tiempo real",
                  ]}
                  delay={0.3}
                />
              </div>
            </TabsContent>

            <TabsContent value="arquitectura" className="mt-0">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <ServiceCard
                  icon={Building}
                  title="Visualización Arquitectónica"
                  description="Transformamos planos en visualizaciones 3D fotorrealistas de edificios y espacios."
                  features={[
                    "Exteriores e interiores detallados",
                    "Iluminación y materiales realistas",
                    "Vistas aéreas y perspectivas",
                  ]}
                  delay={0.1}
                />
                <ServiceCard
                  icon={Monitor}
                  title="Recorridos Virtuales"
                  description="Creamos recorridos interactivos en 3D que permiten explorar espacios antes de su construcción."
                  features={["Navegación interactiva", "Compatibilidad con VR", "Personalización en tiempo real"]}
                  delay={0.2}
                />
                <ServiceCard
                  icon={Layers}
                  title="BIM (Building Information Modeling)"
                  description="Desarrollamos modelos BIM precisos para planificación, construcción y gestión de edificios."
                  features={["Modelado paramétrico", "Coordinación multidisciplinar", "Detección de interferencias"]}
                  delay={0.3}
                />
              </div>
            </TabsContent>

            <TabsContent value="animacion" className="mt-0">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <ServiceCard
                  icon={Gamepad2}
                  title="Animación de Personajes"
                  description="Damos vida a personajes 3D con animaciones fluidas y expresivas para diversos medios."
                  features={["Ciclos de movimiento y acciones", "Expresiones faciales", "Captura de movimiento"]}
                  delay={0.1}
                />
                <ServiceCard
                  icon={ShoppingBag}
                  title="Animación de Productos"
                  description="Creamos animaciones que muestran el funcionamiento y características de productos."
                  features={[
                    "Desmontaje y ensamblaje",
                    "Demostración de funcionalidades",
                    "Transiciones y efectos visuales",
                  ]}
                  delay={0.2}
                />
                <ServiceCard
                  icon={Monitor}
                  title="Motion Graphics 3D"
                  description="Desarrollamos gráficos animados en 3D para presentaciones, publicidad y contenido digital."
                  features={["Logos y elementos de marca en 3D", "Infografías animadas", "Intros y transiciones"]}
                  delay={0.3}
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-b from-background to-black/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-block mb-4 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
            >
              Metodología
            </motion.div>

            <AnimatedText
              text="Nuestro Proceso de Modelado 3D"
              className="text-3xl font-bold tracking-tight mb-6 md:text-4xl"
            />

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-muted-foreground"
            >
              Seguimos un proceso estructurado para asegurar que cada proyecto 3D cumpla con tus objetivos y
              expectativas.
            </motion.p>
          </div>

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <ProcessStep
              number="1"
              title="Conceptualización"
              description="Definimos los objetivos, requisitos y especificaciones técnicas del modelo 3D."
            />
            <ProcessStep
              number="2"
              title="Modelado Base"
              description="Creamos la estructura básica y geometría del modelo siguiendo las especificaciones."
            />
            <ProcessStep
              number="3"
              title="Detallado y Texturizado"
              description="Añadimos detalles, texturas y materiales para dar realismo y carácter al modelo."
            />
            <ProcessStep
              number="4"
              title="Finalización y Entrega"
              description="Optimizamos el modelo, realizamos los ajustes finales y lo entregamos en los formatos requeridos."
              isLast={true}
            />
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-gradient-to-b from-black/50 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-block mb-4 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
            >
              Tecnologías
            </motion.div>

            <AnimatedText
              text="Software y Herramientas que Utilizamos"
              className="text-3xl font-bold tracking-tight mb-6 md:text-4xl"
            />

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-muted-foreground"
            >
              Trabajamos con las herramientas más avanzadas de la industria para crear modelos 3D de alta calidad.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            <TechnologyCard
              name="Blender"
              icon={Cube}
              description="Software de modelado 3D de código abierto"
              index={0}
            />
            <TechnologyCard
              name="Maya"
              icon={Cube}
              description="Software profesional para animación y efectos visuales"
              index={1}
            />
            <TechnologyCard name="3ds Max" icon={Cube} description="Modelado, animación y renderizado 3D" index={2} />
            <TechnologyCard name="ZBrush" icon={Cube} description="Escultura digital y modelado orgánico" index={3} />
            <TechnologyCard
              name="Substance"
              icon={Layers}
              description="Creación de texturas y materiales PBR"
              index={4}
            />
            <TechnologyCard
              name="Unreal Engine"
              icon={Gamepad2}
              description="Motor de juegos y visualización en tiempo real"
              index={5}
            />
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-gradient-to-b from-background to-black/80">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-block mb-4 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
            >
              Portafolio
            </motion.div>

            <AnimatedText
              text="Nuestros Modelos 3D Destacados"
              className="text-3xl font-bold tracking-tight mb-6 md:text-4xl"
            />

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-muted-foreground"
            >
              Explora algunos de nuestros trabajos más recientes y descubre la calidad y detalle de nuestros modelos 3D.
            </motion.p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {models3D.map((model, index) => (
              <Model3DCard
                key={index}
                title={model.title}
                category={model.category}
                image={model.image}
                index={index}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5" asChild>
              <Link href="/portfolio">
                <span className="flex items-center">
                  Ver Portafolio Completo
                  <ChevronRight className="ml-2 h-4 w-4" />
                </span>
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-black/80 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-block mb-4 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
            >
              Testimonios
            </motion.div>

            <AnimatedText
              text="Lo que Dicen Nuestros Clientes"
              className="text-3xl font-bold tracking-tight mb-6 md:text-4xl"
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl"
          >
            <div className="relative h-80 rounded-2xl bg-gradient-to-br from-black/60 to-black/40 border border-white/10 p-8 shadow-xl">
              {testimonials.map((testimonial, index) => (
                <Testimonial
                  key={index}
                  quote={testimonial.quote}
                  author={testimonial.author}
                  position={testimonial.position}
                  company={testimonial.company}
                  image={testimonial.image}
                  active={currentTestimonial === index}
                />
              ))}

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${
                      currentTestimonial === index ? "bg-primary w-6" : "bg-white/30"
                    }`}
                    aria-label={`Ver testimonio ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-b from-background to-black/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="inline-block mb-4 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
              >
                Beneficios
              </motion.div>

              <AnimatedText
                text="Por qué elegir nuestro Modelado 3D"
                className="text-3xl font-bold tracking-tight mb-8 md:text-4xl"
              />

              <div className="space-y-6">
                <Benefit
                  icon={Users}
                  title="Equipo Especializado"
                  description="Contamos con modeladores 3D especializados en diferentes industrias y aplicaciones."
                  index={0}
                />
                <Benefit
                  icon={Zap}
                  title="Alta Calidad y Precisión"
                  description="Creamos modelos 3D con alto nivel de detalle, realismo y precisión técnica."
                  index={1}
                />
                <Benefit
                  icon={Clock}
                  title="Optimización y Eficiencia"
                  description="Optimizamos nuestros modelos para diferentes plataformas y usos, asegurando el mejor rendimiento."
                  index={2}
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl shadow-2xl shadow-primary/10">
                <Image
                  src="/placeholder.svg?height=800&width=800&text=Modelo+3D"
                  alt="Modelo 3D"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-2xl bg-gradient-to-br from-primary to-primary/70 p-4 shadow-xl">
                <div className="flex h-full flex-col items-center justify-center text-center text-primary-foreground">
                  <p className="text-3xl font-bold">100%</p>
                  <p className="text-sm">Personalizado</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black/50 to-black">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-black to-black border border-white/10 p-8 md:p-12"
          >
            <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-primary/30 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-16 -ml-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl"></div>

            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <AnimatedText
                text="¿Listo para dar vida a tus ideas en 3D?"
                className="text-3xl font-bold tracking-tight mb-6 md:text-4xl"
              />

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-xl text-muted-foreground mb-8"
              >
                Solicita una cotización personalizada para tu proyecto de modelado 3D y comienza a visualizar tus ideas
                hoy mismo.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary"
                  asChild
                >
                  <Link href="/dashboard/cliente/nuevo-proyecto">
                    <span className="flex items-center">
                      Solicitar Presupuesto
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </span>
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
