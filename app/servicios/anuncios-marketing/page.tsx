import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BarChart, Target, TrendingUp, Award, ArrowRight } from "lucide-react"

export default function AnunciosMarketingPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Anuncios y Marketing"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
              Anuncios y <span className="text-primary">Marketing</span> Digital
            </h1>
            <p className="mb-8 text-xl text-muted-foreground md:text-2xl">
              Estrategias de marketing digital efectivas que aumentan tu visibilidad, atraen clientes y maximizan el
              ROI.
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
            Nuestros Servicios de Marketing
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Publicidad Digital</h3>
              <p className="mb-4 text-muted-foreground">
                Campañas publicitarias optimizadas para maximizar conversiones y minimizar costos.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Google Ads (Search, Display, YouTube)
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Meta Ads (Facebook, Instagram)
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  LinkedIn Ads y Twitter Ads
                </li>
              </ul>
            </div>
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Marketing de Contenidos</h3>
              <p className="mb-4 text-muted-foreground">
                Creación y distribución de contenido relevante que atrae y retiene a tu audiencia.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Estrategia de contenidos
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Blogs y artículos SEO
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Infografías y contenido visual
                </li>
              </ul>
            </div>
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <BarChart className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Analítica y Optimización</h3>
              <p className="mb-4 text-muted-foreground">
                Análisis de datos para optimizar estrategias y maximizar resultados.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Configuración de Google Analytics
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Informes de rendimiento
                </li>
                <li className="flex items-center">
                  <ArrowRight className="mr-2 h-4 w-4 text-primary" />
                  Optimización de conversión (CRO)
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
            <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">Nuestro Proceso de Marketing</h2>
            <p className="text-muted-foreground">
              Seguimos un enfoque basado en datos para desarrollar estrategias efectivas y medibles.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/50 to-transparent lg:hidden"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  1
                </div>
                <h3 className="text-xl font-bold mb-2">Análisis</h3>
                <p className="text-muted-foreground">
                  Investigamos tu mercado, competencia y audiencia para identificar oportunidades.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/50 to-transparent lg:hidden"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  2
                </div>
                <h3 className="text-xl font-bold mb-2">Estrategia</h3>
                <p className="text-muted-foreground">
                  Desarrollamos un plan personalizado con los canales y tácticas más efectivos.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/50 to-transparent lg:hidden"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  3
                </div>
                <h3 className="text-xl font-bold mb-2">Implementación</h3>
                <p className="text-muted-foreground">
                  Ejecutamos las campañas con un enfoque meticuloso en cada detalle.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  4
                </div>
                <h3 className="text-xl font-bold mb-2">Optimización</h3>
                <p className="text-muted-foreground">
                  Monitorizamos y ajustamos continuamente para mejorar los resultados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 bg-gradient-to-b from-black/50 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4 md:text-4xl">Casos de Éxito</h2>
            <p className="text-muted-foreground">
              Descubre cómo hemos ayudado a nuestros clientes a alcanzar sus objetivos de marketing.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 aspect-video overflow-hidden rounded-md">
                <Image
                  src="/placeholder.svg?height=720&width=1280"
                  alt="Caso de Éxito 1"
                  width={640}
                  height={360}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mb-2 text-xl font-bold">Aumento de Ventas Online</h3>
              <p className="mb-4 text-muted-foreground">
                Incrementamos las ventas de un e-commerce en un 150% en 6 meses mediante una estrategia omnicanal.
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary">E-commerce</span>
                <span className="text-muted-foreground">ROI: 300%</span>
              </div>
            </div>
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 aspect-video overflow-hidden rounded-md">
                <Image
                  src="/placeholder.svg?height=720&width=1280"
                  alt="Caso de Éxito 2"
                  width={640}
                  height={360}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mb-2 text-xl font-bold">Lanzamiento de Producto</h3>
              <p className="mb-4 text-muted-foreground">
                Desarrollamos una campaña de lanzamiento que generó más de 10,000 leads cualificados en el primer mes.
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary">SaaS B2B</span>
                <span className="text-muted-foreground">Leads: 10,000+</span>
              </div>
            </div>
            <div className="group rounded-lg border border-white/10 bg-black/50 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:bg-black/60">
              <div className="mb-4 aspect-video overflow-hidden rounded-md">
                <Image
                  src="/placeholder.svg?height=720&width=1280"
                  alt="Caso de Éxito 3"
                  width={640}
                  height={360}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mb-2 text-xl font-bold">Posicionamiento SEO</h3>
              <p className="mb-4 text-muted-foreground">
                Llevamos a un cliente del puesto 50+ al top 3 en Google para sus palabras clave principales.
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary">Servicios Profesionales</span>
                <span className="text-muted-foreground">Tráfico: +400%</span>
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
                alt="Marketing Digital Profesional"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6 md:text-4xl">
                Por qué elegir nuestro <span className="text-primary">Marketing Digital</span>
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Enfoque Basado en Datos</h3>
                    <p className="text-muted-foreground">
                      Todas nuestras decisiones están respaldadas por análisis de datos y métricas relevantes.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Estrategias Personalizadas</h3>
                    <p className="text-muted-foreground">
                      Desarrollamos planes a medida según tus objetivos, industria y público objetivo.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Transparencia Total</h3>
                    <p className="text-muted-foreground">
                      Proporcionamos informes detallados y acceso a métricas en tiempo real.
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
              ¿Listo para potenciar tu presencia digital?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Solicita una estrategia de marketing personalizada para tu negocio.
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
