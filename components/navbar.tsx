"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  Menu,
  Users,
  HelpCircle,
  MapPin,
  Palette,
  CuboidIcon as Cube,
  Globe,
  BarChart3,
  MessageCircle,
  ChevronDown,
  LayoutDashboard,
  LogIn,
} from "lucide-react"

// Añadir esta nueva importación para el ícono de Discord
import { DiscIcon as Discord } from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { HoverDropdownMenu } from "@/components/hover-dropdown-menu"

// Exportar el componente como exportación nombrada para resolver el error
export const Navbar = function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    // Ejecutar una vez al inicio
    handleScroll()

    // Agregar event listener
    window.addEventListener("scroll", handleScroll)

    // Cleanup
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(0, 0, 0, 0.8)" : "rgba(0, 0, 0, 0.4)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div
        className={`w-full backdrop-blur-sm shadow-lg flex items-center justify-between transition-all duration-300 ${
          scrolled ? "bg-black/60 h-14" : "bg-white/5 h-16"
        }`}
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between w-full">
          <Link href="/" className="flex items-center space-x-1">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ARTTENLOGOPNG-aKFKENDEI6HRNKJYsilR99a5pAu2Sv.png"
              alt="ArttenDesign Logo"
              width={24}
              height={24}
              className={`transition-all duration-300 ${scrolled ? "w-5 h-5" : "w-6 h-6"}`}
            />
            <span className={`transition-all duration-300 ${scrolled ? "text-lg" : "text-xl"}`}>
              <span className="font-light">Artten</span>
              <span className="font-bold">Design</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className={`text-xs sm:text-sm font-medium transition-colors hover:text-primary hover:scale-105 transition-transform duration-200 ${pathname === "/" ? "text-primary" : ""} group`}
            >
              <span className="relative">
                Inicio
                <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </span>
            </Link>

            {/* Menú Información con hover */}
            <HoverDropdownMenu
              trigger="Información"
              isActive={
                pathname === "/nosotros" ||
                pathname === "/como-usar" ||
                pathname === "/#ubicaciones" ||
                pathname === "/demo-panel"
              }
            >
              <Link
                href="/nosotros"
                className={`flex items-start gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors ${pathname === "/nosotros" ? "bg-white/5" : ""}`}
              >
                <Users className="h-5 w-5 text-blue-400 mt-0.5" />
                <div>
                  <div className="font-medium">Nosotros</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Conoce nuestro equipo, misión y visión para transformar el diseño digital
                  </div>
                </div>
              </Link>

              <Link
                href="/como-usar"
                className={`flex items-start gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors ${pathname === "/como-usar" ? "bg-white/5" : ""}`}
              >
                <HelpCircle className="h-5 w-5 text-green-400 mt-0.5" />
                <div>
                  <div className="font-medium">Cómo Usar</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Guía paso a paso para aprovechar al máximo nuestros servicios de diseño
                  </div>
                </div>
              </Link>

              <Link
                href="/#ubicaciones"
                className={`flex items-start gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors ${pathname === "/#ubicaciones" ? "bg-white/5" : ""}`}
              >
                <MapPin className="h-5 w-5 text-red-400 mt-0.5" />
                <div>
                  <div className="font-medium">Ubicaciones</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Descubre nuestra presencia global y cómo atendemos clientes en todo el mundo
                  </div>
                </div>
              </Link>

              <Link
                href="/demo-panel"
                className={`flex items-start gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors ${pathname === "/demo-panel" ? "bg-white/5" : ""}`}
              >
                <LayoutDashboard className="h-5 w-5 text-purple-400 mt-0.5" />
                <div>
                  <div className="font-medium">
                    Panel Demo
                    <span className="ml-2 px-1.5 py-0.5 text-[10px] font-semibold bg-purple-500 text-white rounded-full">
                      NUEVO
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Prueba nuestro panel de control interactivo con datos de demostración
                  </div>
                </div>
              </Link>
            </HoverDropdownMenu>

            {/* Menú Servicios con hover */}
            <HoverDropdownMenu trigger="Servicios" isActive={pathname.includes("/servicios/")}>
              <Link
                href="/servicios/diseno-grafico"
                className={`flex items-start gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors ${pathname === "/servicios/diseno-grafico" ? "bg-white/5" : ""}`}
              >
                <Palette className="h-5 w-5 text-purple-400 mt-0.5" />
                <div>
                  <div className="font-medium">Diseño Gráfico</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Identidad visual, branding, logotipos y material impreso de alta calidad
                  </div>
                </div>
              </Link>

              <Link
                href="/servicios/diseno-3d"
                className={`flex items-start gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors ${pathname === "/servicios/diseno-3d" ? "bg-white/5" : ""}`}
              >
                <Cube className="h-5 w-5 text-cyan-400 mt-0.5" />
                <div>
                  <div className="font-medium">Diseño y Modelado 3D</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Modelado, animación y visualización 3D para productos y espacios
                  </div>
                </div>
              </Link>

              <Link
                href="/servicios/diseno-web-apps"
                className={`flex items-start gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors ${pathname === "/servicios/diseno-web-apps" ? "bg-white/5" : ""}`}
              >
                <Globe className="h-5 w-5 text-blue-400 mt-0.5" />
                <div>
                  <div className="font-medium">Diseño Web y de Apps</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Sitios web responsivos, aplicaciones móviles y experiencias digitales
                  </div>
                </div>
              </Link>

              <Link
                href="/servicios/anuncios-marketing"
                className={`flex items-start gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors ${pathname === "/servicios/anuncios-marketing" ? "bg-white/5" : ""}`}
              >
                <BarChart3 className="h-5 w-5 text-green-400 mt-0.5" />
                <div>
                  <div className="font-medium">Anuncios y Marketing</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Publicidad digital, estrategias de marketing y campañas efectivas
                  </div>
                </div>
              </Link>
            </HoverDropdownMenu>

            {/* Nuevo enlace para Obtén tu Sitio Web */}
            <Link
              href="/planes-web"
              className="text-xs sm:text-sm font-medium transition-colors hover:text-primary hover:scale-105 transition-transform duration-200 group flex items-center"
            >
              <span className="relative">
                Obtén tu Sitio Web
                <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </span>
              <span className="ml-1 px-1.5 py-0.5 text-[10px] font-semibold bg-blue-500 text-white rounded-full">
                NUEVO
              </span>
            </Link>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:block">
            <AuthButtonsComponent scrolled={scrolled} />
          </div>

          {/* Mobile Menu Button */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/90 backdrop-blur-sm border-white/10 w-[80vw] max-w-sm">
              <div className="flex flex-col h-full py-6">
                <div className="flex items-center mb-8">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ARTTENLOGOPNG-aKFKENDEI6HRNKJYsilR99a5pAu2Sv.png"
                    alt="ArttenDesign Logo"
                    width={24}
                    height={24}
                    className="w-6 h-6 mr-3"
                  />
                  <span className="text-xl">
                    <span className="font-light">Artten</span>
                    <span className="font-bold">Design</span>
                  </span>
                </div>

                <nav className="flex flex-col space-y-4 flex-1">
                  <Link
                    href="/"
                    className={`text-base font-medium transition-colors hover:text-primary py-2 ${pathname === "/" ? "text-primary" : ""}`}
                  >
                    Inicio
                  </Link>

                  <div className="py-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-base font-medium">Información</span>
                      <ChevronDown className="h-4 w-4" />
                    </div>
                    <div className="pl-4 space-y-2 border-l border-white/10">
                      <Link
                        href="/nosotros"
                        className={`flex items-center gap-2 text-base transition-colors hover:text-primary ${pathname === "/nosotros" ? "text-primary" : ""}`}
                      >
                        <Users className="h-4 w-4 text-blue-400" />
                        Nosotros
                      </Link>
                      <Link
                        href="/como-usar"
                        className={`flex items-center gap-2 text-base transition-colors hover:text-primary ${pathname === "/como-usar" ? "text-primary" : ""}`}
                      >
                        <HelpCircle className="h-4 w-4 text-green-400" />
                        Cómo Usar
                      </Link>
                      <Link
                        href="/#ubicaciones"
                        className={`flex items-center gap-2 text-base transition-colors hover:text-primary ${pathname === "/#ubicaciones" ? "text-primary" : ""}`}
                      >
                        <MapPin className="h-4 w-4 text-red-400" />
                        Ubicaciones
                      </Link>
                      <Link
                        href="/demo-panel"
                        className={`flex items-center gap-2 text-base transition-colors hover:text-primary ${pathname === "/demo-panel" ? "text-primary" : ""}`}
                      >
                        <LayoutDashboard className="h-4 w-4 text-purple-400" />
                        Panel Demo
                        <span className="ml-2 px-1.5 py-0.5 text-[10px] font-semibold bg-purple-500 text-white rounded-full">
                          NUEVO
                        </span>
                      </Link>
                    </div>
                  </div>

                  <div className="py-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-base font-medium">Servicios</span>
                      <ChevronDown className="h-4 w-4" />
                    </div>
                    <div className="pl-4 space-y-2 border-l border-white/10">
                      <Link
                        href="/servicios/diseno-grafico"
                        className={`flex items-center gap-2 text-base transition-colors hover:text-primary ${pathname === "/servicios/diseno-grafico" ? "text-primary" : ""}`}
                      >
                        <Palette className="h-4 w-4 text-purple-400" />
                        Diseño Gráfico
                      </Link>
                      <Link
                        href="/servicios/diseno-3d"
                        className={`flex items-center gap-2 text-base transition-colors hover:text-primary ${pathname === "/servicios/diseno-3d" ? "text-primary" : ""}`}
                      >
                        <Cube className="h-4 w-4 text-cyan-400" />
                        Diseño y Modelado 3D
                      </Link>
                      <Link
                        href="/servicios/diseno-web-apps"
                        className={`flex items-center gap-2 text-base transition-colors hover:text-primary ${pathname === "/servicios/diseno-web-apps" ? "text-primary" : ""}`}
                      >
                        <Globe className="h-4 w-4 text-blue-400" />
                        Diseño Web y de Apps
                      </Link>
                      <Link
                        href="/servicios/anuncios-marketing"
                        className={`flex items-center gap-2 text-base transition-colors hover:text-primary ${pathname === "/servicios/anuncios-marketing" ? "text-primary" : ""}`}
                      >
                        <BarChart3 className="h-4 w-4 text-green-400" />
                        Anuncios y Marketing
                      </Link>
                    </div>
                  </div>

                  {/* Nuevo enlace para Obtén tu Sitio Web en móvil */}
                  <Link
                    href="/planes-web"
                    className={`flex items-center gap-2 text-base transition-colors hover:text-primary py-2 ${pathname === "/planes-web" ? "text-primary" : ""}`}
                  >
                    <span>Obtén tu Sitio Web</span>
                    <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-blue-500 text-white rounded-full">
                      NUEVO
                    </span>
                  </Link>
                </nav>

                <div className="pt-4 border-t border-white/10">
                  <div className="flex flex-col space-y-3">
                    <AuthButtonsComponent scrolled={scrolled} />
                    {/* Botón de Discord para móvil (versión alternativa) */}
                    <Button
                      asChild
                      variant="default"
                      className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 relative overflow-hidden group"
                      style={{
                        background: "linear-gradient(45deg, #5865F2, #7289DA)",
                        boxShadow: "0 0 10px rgba(88, 101, 242, 0.5)",
                      }}
                    >
                      <a href="https://discord.gg/9KVWNBMg7F" target="_blank" rel="noopener noreferrer">
                        <span className="absolute inset-0 bg-white/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                        <Discord className="h-4 w-4 mr-1" />
                        Únete a nuestra comunidad en Discord
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

// Componente para los botones de autenticación
export function AuthButtonsComponent({ scrolled }: { scrolled: boolean }) {
  return (
    <div className="flex items-center space-x-3">
      <Button
        asChild
        variant="outline"
        className={`flex items-center gap-1 transition-all duration-300 ${scrolled ? "h-8 text-sm" : "h-9"}`}
      >
        <Link href="/login">
          <LogIn className={`transition-all duration-300 ${scrolled ? "h-3.5 w-3.5 mr-1" : "h-4 w-4 mr-1"}`} />
          Iniciar Sesión
        </Link>
      </Button>
      <Button
        asChild
        variant="outline"
        className={`flex items-center gap-1 transition-all duration-300 ${scrolled ? "h-8 text-sm" : "h-9"}`}
      >
        <Link href="/register">Registrarse</Link>
      </Button>
      <Button
        asChild
        variant="default"
        className={`flex items-center gap-1 transition-all duration-300 bg-blue-600 hover:bg-blue-700 ${scrolled ? "h-8 text-sm" : "h-9"}`}
      >
        <a href="https://wa.me/51972728663" target="_blank" rel="noopener noreferrer">
          <MessageCircle className={`transition-all duration-300 ${scrolled ? "h-3.5 w-3.5 mr-1" : "h-4 w-4 mr-1"}`} />
          WhatsApp
        </a>
      </Button>
      {/* Nuevo botón de Discord */}
      <Button
        asChild
        variant="default"
        className={`flex items-center gap-1 transition-all duration-300 bg-indigo-600 hover:bg-indigo-700 relative overflow-hidden group ${
          scrolled ? "h-8 text-sm" : "h-9"
        }`}
        style={{
          background: "linear-gradient(45deg, #5865F2, #7289DA)",
          boxShadow: "0 0 10px rgba(88, 101, 242, 0.5)",
        }}
      >
        <a href="https://discord.gg/9KVWNBMg7F" target="_blank" rel="noopener noreferrer">
          <span className="absolute inset-0 bg-white/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
          <Discord className={`transition-all duration-300 ${scrolled ? "h-3.5 w-3.5 mr-1" : "h-4 w-4 mr-1"}`} />
          <span className="hidden sm:inline">Discord</span>
          <span className="ml-1 px-1.5 py-0.5 text-[10px] font-semibold bg-white/20 text-white rounded-full">
            ÚNETE
          </span>
        </a>
      </Button>
    </div>
  )
}

// También mantener la exportación predeterminada para compatibilidad con el código existente
export default Navbar
