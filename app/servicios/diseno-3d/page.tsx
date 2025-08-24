import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CuboidIcon as Cube, Box, Film, Award, ArrowRight } from "lucide-react"

export default function Diseno3DPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Diseño y Modelado 3D"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
              Diseño y Modelado <span className="text-primary">3D</span>
            </h1>
            <p className="mb-8 text-xl text-muted-foreground md:text-2xl">
              Damos vida a tus ideas con modelado 3D de alta calidad, animaciones y visualizaciones fotorrealistas.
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
            Nuestros Servicios de Diseño 3D
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Cube className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Modelado 3D</h3>
              <p className="mb-4 text-muted-foreground">
                Creamos modelos 3D detallados y precisos para diversos usos y aplicaciones.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Modelado de productos y prototipos
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Personajes y assets para videojuegos
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Modelos para impresión 3D
                </li>
              </ul>
            </div>
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Film className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Animación 3D</h3>
              <p className="mb-4 text-muted-foreground">
                Damos movimiento y vida a tus modelos con animaciones fluidas y realistas.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Animaciones de productos
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Videos corporativos y publicitarios
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Efectos visuales y motion graphics
                </li>
              </ul>
            </div>
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Box className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Visualización Arquitectónica</h3>
              <p className="mb-4 text-muted-foreground">
                Transformamos planos en visualizaciones fotorrealistas de espacios interiores y exteriores.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Renderizados de interiores y exteriores
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Recorridos virtuales interactivos
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Visualización de proyectos inmobiliarios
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
            <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">Nuestro Proceso de Trabajo</h2>
            <p className="text-muted-foreground">
              Seguimos un flujo de trabajo estructurado para asegurar resultados de alta calidad en cada proyecto.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/50 to-transparent lg:hidden"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  1
                </div>
                <h3 className="text-xl font-bold mb-2">Concepto</h3>
                <p className="text-muted-foreground">
                  Definimos el alcance del proyecto y desarrollamos los conceptos iniciales.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/50 to-transparent lg:hidden"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  2
                </div>
                <h3 className="text-xl font-bold mb-2">Modelado</h3>
                <p className="text-muted-foreground">
                  Creamos los modelos 3D con atención al detalle y precisión técnica.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/50 to-transparent lg:hidden"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  3
                </div>
                <h3 className="text-xl font-bold mb-2">Texturizado</h3>
                <p className="text-muted-foreground">
                  Aplicamos texturas y materiales realistas para dar vida a los modelos.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  4
                </div>
                <h3 className="text-xl font-bold mb-2">Renderizado</h3>
                <p className="text-muted-foreground">
                  Procesamos las imágenes finales o animaciones con iluminación y efectos profesionales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-gradient-to-b from-black/50 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">Nuestro Portafolio 3D</h2>
            <p className="text-muted-foreground">
              Explora algunos de nuestros proyectos más destacados en diseño y modelado 3D.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="group relative aspect-video overflow-hidden rounded-lg">
              <Image
                src="/placeholder.svg?height=720&width=1280"
                alt="Proyecto 3D 1"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                <div>
                  <h3 className="text-lg font-bold">Visualización Arquitectónica</h3>
                  <p className="text-sm text-muted-foreground">Proyecto residencial de lujo</p>
                </div>
              </div>
            </div>
            <div className="group relative aspect-video overflow-hidden rounded-lg">
              <Image
                src="/placeholder.svg?height=720&width=1280"
                alt="Proyecto 3D 2"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                <div>
                  <h3 className="text-lg font-bold">Modelado de Producto</h3>
                  <p className="text-sm text-muted-foreground">Prototipo de dispositivo electrónico</p>
                </div>
              </div>
            </div>
            <div className="group relative aspect-video overflow-hidden rounded-lg">
              <Image
                src="/placeholder.svg?height=720&width=1280"
                alt="Proyecto 3D 3"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                <div>
                  <h3 className="text-lg font-bold">Animación 3D</h3>
                  <p className="text-sm text-muted-foreground">Video promocional corporativo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-b from-background to-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src="/placeholder.svg?height=720&width=1280"
                alt="Diseño 3D Profesional"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6 md:text-4xl">
                Por qué elegir nuestro <span className="text-primary">Diseño 3D</span>
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Calidad Fotorrealista</h3>
                    <p className="text-muted-foreground">
                      Nuestros renderizados 3D son indistinguibles de fotografías reales.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Tecnología Avanzada</h3>
                    <p className="text-muted-foreground">
                      Utilizamos las herramientas y software más avanzados del mercado.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Versatilidad</h3>
                    <p className="text-muted-foreground">
                      Adaptamos nuestros servicios a cualquier industria o necesidad específica.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">
              ¿Listo para dar vida a tus ideas en 3D?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Solicita una cotización personalizada para tu proyecto de diseño y modelado 3D.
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
