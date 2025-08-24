import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Globe, Smartphone, Lightbulb, Award, ArrowRight } from "lucide-react"

export default function DisenoWebAppsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Diseño Web y Apps"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
              Diseño Web y <span className="text-primary">Aplicaciones</span>
            </h1>
            <p className="mb-8 text-xl text-muted-foreground md:text-2xl">
              Creamos experiencias digitales atractivas, funcionales y optimizadas para todos los dispositivos.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href="/dashboard/cliente/nuevo-proyecto">Solicitar Proyecto</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#servicios">Ver Servicios</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-gradient-to-b from-black to-background">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-12 text-center md:text-4xl">
            Nuestros Servicios de Diseño Digital
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Diseño Web</h3>
              <p className="mb-4 text-muted-foreground">
                Creamos sitios web atractivos, funcionales y optimizados para todos los dispositivos.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Sitios web corporativos
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Tiendas online (e-commerce)
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Landing pages y micrositios
                </li>
              </ul>
            </div>
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Smartphone className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Aplicaciones Móviles</h3>
              <p className="mb-4 text-muted-foreground">
                Desarrollamos apps nativas e híbridas para iOS y Android con experiencias de usuario excepcionales.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Apps nativas (iOS y Android)
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Aplicaciones híbridas multiplataforma
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Mantenimiento y actualizaciones
                </li>
              </ul>
            </div>
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Lightbulb className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Diseño UX/UI</h3>
              <p className="mb-4 text-muted-foreground">
                Diseñamos interfaces intuitivas y experiencias de usuario que maximizan la conversión y satisfacción.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Investigación de usuarios
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Wireframes y prototipos interactivos
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Sistemas de diseño y componentes
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-b from-background to-black/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">Nuestro Proceso de Desarrollo</h2>
            <p className="text-muted-foreground">
              Seguimos una metodología ágil para entregar proyectos de alta calidad en tiempo y forma.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/50 to-transparent lg:hidden"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  1
                </div>
                <h3 className="text-xl font-bold mb-2">Descubrimiento</h3>
                <p className="text-muted-foreground">
                  Analizamos tus necesidades, objetivos y el mercado para definir la estrategia.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/50 to-transparent lg:hidden"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  2
                </div>
                <h3 className="text-xl font-bold mb-2">Diseño</h3>
                <p className="text-muted-foreground">
                  Creamos wireframes, prototipos y diseños visuales para tu aprobación.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/50 to-transparent lg:hidden"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  3
                </div>
                <h3 className="text-xl font-bold mb-2">Desarrollo</h3>
                <p className="text-muted-foreground">
                  Programamos tu sitio o aplicación con las tecnologías más adecuadas.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  4
                </div>
                <h3 className="text-xl font-bold mb-2">Lanzamiento</h3>
                <p className="text-muted-foreground">
                  Realizamos pruebas exhaustivas y desplegamos tu proyecto en producción.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-gradient-to-b from-black/50 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">Tecnologías que Utilizamos</h2>
            <p className="text-muted-foreground">
              Trabajamos con las tecnologías más modernas y eficientes para cada proyecto.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 mb-4 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=64&width=64"
                  alt="React"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold">React</h3>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 mb-4 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=64&width=64"
                  alt="Next.js"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold">Next.js</h3>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 mb-4 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=64&width=64"
                  alt="Flutter"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold">Flutter</h3>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 mb-4 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=64&width=64"
                  alt="Node.js"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold">Node.js</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-b from-background to-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6 md:text-4xl">
                Por qué elegir nuestro <span className="text-primary">Diseño Digital</span>
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Diseño Responsivo</h3>
                    <p className="text-muted-foreground">
                      Todos nuestros proyectos se adaptan perfectamente a cualquier dispositivo y tamaño de pantalla.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Optimización SEO</h3>
                    <p className="text-muted-foreground">
                      Implementamos las mejores prácticas de SEO para mejorar la visibilidad en buscadores.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Rendimiento Optimizado</h3>
                    <p className="text-muted-foreground">
                      Desarrollamos con un enfoque en la velocidad y eficiencia para una experiencia de usuario óptima.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src="/placeholder.svg?height=720&width=1280"
                alt="Diseño Web Profesional"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">
              ¿Listo para transformar tu presencia digital?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Solicita una cotización personalizada para tu proyecto web o aplicación móvil.
            </p>
            <Button size="lg" asChild>
              <Link href="/dashboard/cliente/nuevo-proyecto">Solicitar Presupuesto</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
