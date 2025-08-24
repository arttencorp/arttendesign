"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

// Mapeo de rutas a nombres legibles
const pathMap: Record<string, string> = {
  servicios: "Servicios",
  "diseno-grafico": "Diseño Gráfico",
  "diseno-3d": "Diseño y Modelado 3D",
  "diseno-web-apps": "Diseño Web y Apps",
  "anuncios-marketing": '  "Diseño y Modelado 3D',
  "diseno-web-apps": "Diseño Web y Apps",
  "anuncios-marketing": "Anuncios y Marketing",
  nosotros: "Nosotros",
  "como-usar": "Cómo Usar",
  "demo-panel": "Panel Demo",
  contacto: "Contacto",
  login: "Iniciar Sesión",
  register: "Registrarse",
}

// Función para generar las migas de pan
export default function Breadcrumbs() {
  const pathname = usePathname()

  // Si estamos en la página principal, no mostramos migas de pan
  if (pathname === "/") return null

  // Dividir la ruta en segmentos
  const segments = pathname.split("/").filter((segment) => segment)

  return (
    <nav aria-label="Breadcrumbs" className="py-3 px-4 md:px-6">
      <ol className="flex items-center space-x-2 text-sm">
        <li>
          <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
            <Home className="h-4 w-4" />
            <span className="sr-only">Inicio</span>
          </Link>
        </li>

        {segments.map((segment, index) => {
          // Construir la URL para este segmento
          const url = `/${segments.slice(0, index + 1).join("/")}`
          // Determinar si es el último segmento
          const isLast = index === segments.length - 1

          return (
            <li key={segment} className="flex items-center">
              <ChevronRight className="h-4 w-4 text-muted-foreground mx-1" />
              {isLast ? (
                <span className="font-medium text-primary" aria-current="page">
                  {pathMap[segment] || segment}
                </span>
              ) : (
                <Link href={url} className="text-muted-foreground hover:text-primary transition-colors">
                  {pathMap[segment] || segment}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
