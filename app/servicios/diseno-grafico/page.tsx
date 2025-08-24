"use client"

import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, useInView, useAnimation } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Layers, PenTool, Palette, ArrowRight, ChevronRight, Users, Zap, Clock } from "lucide-react"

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

export default function DisenoGraficoPage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [tab, setTab] = useState("identidad")

  const testimonials = [
    {
      quote:
        "El equipo de ArttenDesign transformó completamente nuestra identidad de marca. Su enfoque creativo y atención al detalle superaron todas nuestras expectativas.",
      author: "María González",
      position: "Directora de Marketing",
      company: "Innovatech",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      quote:
        "Trabajar con ArttenDesign fue una experiencia excepcional. Entendieron perfectamente nuestra visión y la plasmaron en un diseño que refleja perfectamente nuestros valores.",
      author: "Carlos Mendoza",
      position: "CEO",
      company: "Startup Ventures",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      quote:
        "La calidad y profesionalismo de ArttenDesign es incomparable. Nuestro material impreso ha recibido elogios de clientes y socios comerciales por igual.",
      author: "Laura Jiménez",
      position: "Directora Creativa",
      company: "Media Global",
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

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section con Parallax */}
      <motion.section ref={targetRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black" />
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Diseño Gráfico"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-70" />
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
              text="Diseño Gráfico Profesional que Transforma tu Marca"
              className="mb-6 text-4xl font-bold tracking-tight md:text-6xl"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mb-8 text-xl text-muted-foreground md:text-2xl"
            >
              Creamos identidades visuales impactantes que conectan con tu audiencia y elevan tu marca al siguiente
              nivel.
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
                +<Counter from={0} to={500} />
              </p>
              <p className="text-muted-foreground">Proyectos Completados</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="text-4xl font-bold text-primary mb-2">
                +<Counter from={0} to={150} />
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
                <Counter from={0} to={8} />+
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
                <Counter from={0} to={25} />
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
              text="Soluciones de Diseño Gráfico a Medida"
              className="text-3xl font-bold tracking-tight mb-6 md:text-4xl"
            />

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto text-muted-foreground"
            >
              Ofrecemos una amplia gama de servicios de diseño gráfico adaptados a las necesidades específicas de tu
              negocio.
            </motion.p>
          </div>

          <Tabs defaultValue="identidad" value={tab} onValueChange={setTab} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="bg-black/40 border border-white/10 p-1">
                <TabsTrigger
                  value="identidad"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Identidad de Marca
                </TabsTrigger>
                <TabsTrigger
                  value="impreso"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Material Impreso
                </TabsTrigger>
                <TabsTrigger
                  value="digital"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Diseño Digital
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="identidad" className="mt-0">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <ServiceCard
                  icon={PenTool}
                  title="Diseño de Logotipos"
                  description="Creamos logotipos memorables que capturan la esencia de tu marca y conectan con tu audiencia."
                  features={[
                    "Investigación de mercado y competencia",
                    "Múltiples conceptos y variaciones",
                    "Archivos en todos los formatos necesarios",
                  ]}
                  delay={0.1}
                />
                <ServiceCard
                  icon={Palette}
                  title="Identidad Corporativa"
                  description="Desarrollamos sistemas visuales completos y coherentes para todas las aplicaciones de tu marca."
                  features={[
                    "Paletas de colores y tipografías",
                    "Manual de identidad corporativa",
                    "Aplicaciones y ejemplos de uso",
                  ]}
                  delay={0.2}
                />
                <ServiceCard
                  icon={Layers}
                  title="Branding Estratégico"
                  description="Definimos estrategias de marca que te ayudan a destacar y conectar emocionalmente con tus clientes."
                  features={["Posicionamiento de marca", "Tono y voz de comunicación", "Estrategia de implementación"]}
                  delay={0.3}
                />
              </div>
            </TabsContent>

            <TabsContent value="impreso" className="mt-0">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <ServiceCard
                  icon={Layers}
                  title="Papelería Corporativa"
                  description="Diseñamos tarjetas de presentación, papel membretado, sobres y más para una imagen profesional."
                  features={[
                    "Diseños elegantes y funcionales",
                    "Materiales y acabados premium",
                    "Preparación para impresión",
                  ]}
                  delay={0.1}
                />
                <ServiceCard
                  icon={PenTool}
                  title="Catálogos y Folletos"
                  description="Creamos materiales impresos que presentan tus productos y servicios de manera atractiva."
                  features={[
                    "Diseño editorial profesional",
                    "Fotografía y retoque de imágenes",
                    "Diferentes formatos y encuadernaciones",
                  ]}
                  delay={0.2}
                />
                <ServiceCard
                  icon={Palette}
                  title="Packaging y Etiquetas"
                  description="Diseñamos empaques y etiquetas que destacan en el punto de venta y refuerzan tu marca."
                  features={[
                    "Diseño estructural y gráfico",
                    "Cumplimiento de normativas",
                    "Prototipos y pruebas de impresión",
                  ]}
                  delay={0.3}
                />
              </div>
            </TabsContent>

            <TabsContent value="digital" className="mt-0">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <ServiceCard
                  icon={Palette}
                  title="Redes Sociales"
                  description="Diseñamos contenido visual atractivo y efectivo para todas tus plataformas sociales."
                  features={["Posts, historias y banners", "Plantillas personalizadas", "Guías de estilo para redes"]}
                  delay={0.1}
                />
                <ServiceCard
                  icon={Layers}
                  title="Presentaciones"
                  description="Creamos presentaciones profesionales que comunican tus ideas de manera clara y visualmente atractiva."
                  features={[
                    "Plantillas personalizadas",
                    "Infografías y visualización de datos",
                    "Animaciones y transiciones",
                  ]}
                  delay={0.2}
                />
                <ServiceCard
                  icon={PenTool}
                  title="Banners y Publicidad"
                  description="Diseñamos piezas publicitarias digitales que generan clics y conversiones."
                  features={[
                    "Banners para web y redes",
                    "Anuncios para Google y Meta",
                    "Newsletters y email marketing",
                  ]}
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
              text="Nuestro Proceso Creativo"
              className="text-3xl font-bold tracking-tight mb-6 md:text-4xl"
            />

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-muted-foreground"
            >
              Seguimos un proceso estructurado para asegurar que cada proyecto cumpla con tus objetivos y supere tus
              expectativas.
            </motion.p>
          </div>

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <ProcessStep
              number="1"
              title="Descubrimiento"
              description="Entendemos tus necesidades, objetivos y valores para alinear el diseño con tu visión."
            />
            <ProcessStep
              number="2"
              title="Conceptualización"
              description="Desarrollamos conceptos creativos basados en investigación y análisis de mercado."
            />
            <ProcessStep
              number="3"
              title="Diseño"
              description="Creamos propuestas visuales que comunican tu mensaje de manera efectiva y atractiva."
            />
            <ProcessStep
              number="4"
              title="Refinamiento"
              description="Perfeccionamos el diseño basado en tu feedback hasta lograr el resultado ideal."
              isLast={true}
            />
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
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
              Portafolio
            </motion.div>

            <AnimatedText
              text="Nuestros Trabajos Destacados"
              className="text-3xl font-bold tracking-tight mb-6 md:text-4xl"
            />

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-muted-foreground"
            >
              Explora algunos de nuestros proyectos más recientes y descubre cómo hemos ayudado a otras marcas a
              destacar.
            </motion.p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative aspect-video overflow-hidden rounded-lg"
              >
                <Image
                  src={`/placeholder.svg?height=720&width=1280&text=Proyecto+${item}`}
                  alt={`Proyecto de diseño ${item}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-6">
                  <div>
                    <h3 className="text-lg font-bold">Proyecto {item}</h3>
                    <p className="text-sm text-muted-foreground">Identidad de marca</p>
                    <Button variant="link" className="p-0 mt-2 text-primary">
                      <span className="flex items-center">
                        Ver detalles
                        <ChevronRight className="ml-1 h-4 w-4" />
                      </span>
                    </Button>
                  </div>
                </div>
              </motion.div>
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
      <section className="py-20 bg-gradient-to-b from-black/80 to-background">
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
                text="Por qué elegir nuestro Diseño Gráfico"
                className="text-3xl font-bold tracking-tight mb-8 md:text-4xl"
              />

              <div className="space-y-6">
                <Benefit
                  icon={Users}
                  title="Enfoque Centrado en el Cliente"
                  description="Cada proyecto es único y adaptado específicamente a tus necesidades, objetivos y público objetivo."
                  index={0}
                />
                <Benefit
                  icon={Zap}
                  title="Diseño Estratégico"
                  description="Nuestros diseños no solo son estéticamente atractivos, sino que están alineados con tus objetivos de negocio."
                  index={1}
                />
                <Benefit
                  icon={Clock}
                  title="Entregas Puntuales"
                  description="Respetamos los plazos acordados y mantenemos una comunicación constante durante todo el proceso."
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
              <div className="relative aspect-video overflow-hidden rounded-2xl shadow-2xl shadow-primary/10">
                <Image
                  src="/placeholder.svg?height=720&width=1280"
                  alt="Diseño Gráfico Profesional"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-2xl bg-gradient-to-br from-primary to-primary/70 p-4 shadow-xl">
                <div className="flex h-full flex-col items-center justify-center text-center text-primary-foreground">
                  <p className="text-3xl font-bold">100%</p>
                  <p className="text-sm">Satisfacción</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-background to-black">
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
                text="¿Listo para destacar con un diseño único?"
                className="text-3xl font-bold tracking-tight mb-6 md:text-4xl"
              />

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-xl text-muted-foreground mb-8"
              >
                Solicita una cotización personalizada para tu proyecto de diseño gráfico y comienza a transformar tu
                marca hoy mismo.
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
