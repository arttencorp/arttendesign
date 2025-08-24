"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown } from "lucide-react"

// Define la estructura de navegación para ayudar a Google a entender mejor la jerarquía del sitio
const navigationStructure = [
  {
    title: "Inicio",
    path: "/",
    priority: 1.0,
  },
  {
    title: "Información",
    children: [
      {
        title: "Nosotros",
        path: "/nosotros",
        description: "Conoce nuestro equipo, misión y visión",
        priority: 0.8,
      },
      {
        title: "Cómo Usar",
        path: "/como-usar",
        description: "Guía paso a paso para usar nuestros servicios",
        priority: 0.7,
      },
      {
        title: "Ubicaciones",
        path: "/#ubicaciones",
        description: "Nuestra presencia global",
        priority: 0.6,
      },
      {
        title: "Panel Demo",
        path: "/demo-panel",
        description: "Prueba nuestro panel interactivo",
        priority: 0.5,
        isNew: true,
      },
    ],
  },
  {
    title: "Servicios",
    children: [
      {
        title: "Diseño Gráfico",
        path: "/servicios/diseno-grafico",
        description: "Identidad visual, branding y logotipos",
        priority: 0.9,
      },
      {
        title: "Diseño y Modelado 3D",
        path: "/servicios/diseno-3d",
        description: "Modelado, animación y visualización 3D",
        priority: 0.9,
      },
      {
        title: "Diseño Web y de Apps",
        path: "/servicios/diseno-web-apps",
        description: "Sitios web responsivos y aplicaciones",
        priority: 0.9,
      },
      {
        title: "Anuncios y Marketing",
        path: "/servicios/anuncios-marketing",
        description: "Publicidad digital y estrategias de marketing",
        priority: 0.8,
      },
    ],
  },
  {
    title: "Precios",
    path: "/#precios",
    priority: 0.9,
  },
  {
    title: "Contacto",
    path: "/#contacto",
    priority: 0.8,
  },
]

export default function StructuredNavigation() {
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState<string | null>(null)

  useEffect(() => {
    // Determinar la sección activa basada en la ruta actual
    const section = navigationStructure.find(
      (item) => item.path === pathname || (item.children && item.children.some((child) => child.path === pathname)),
    )

    setActiveSection(section?.title || null)
  }, [pathname])

  return (
    <nav className="hidden md:flex space-x-6" aria-label="Navegación principal">
      {navigationStructure.map((item, index) => (
        <div key={index} className="relative group">
          {item.path ? (
            <Link
              href={item.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                pathname === item.path ? "text-primary" : "text-white"
              } group`}
            >
              <span className="relative">
                {item.title}
                <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </span>
            </Link>
          ) : (
            <button
              className={`flex items-center text-sm font-medium transition-colors hover:text-primary ${
                activeSection === item.title ? "text-primary" : "text-white"
              }`}
              aria-expanded={activeSection === item.title}
              aria-controls={`dropdown-${item.title.toLowerCase()}`}
            >
              {item.title}
              <ChevronDown className="ml-1 h-4 w-4" />
            </button>
          )}

          {/* Dropdown para elementos con hijos */}
          {item.children && (
            <div
              id={`dropdown-${item.title.toLowerCase()}`}
              className="absolute left-0 mt-2 w-64 rounded-md bg-background/90 backdrop-blur-md border border-white/10 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50"
            >
              <div className="p-2">
                {item.children.map((child, childIndex) => (
                  <Link
                    key={childIndex}
                    href={child.path}
                    className={`flex flex-col p-3 rounded-md hover:bg-white/10 transition-colors ${
                      pathname === child.path ? "bg-white/5" : ""
                    }`}
                  >
                    <span className="font-medium">
                      {child.title}
                      {child.isNew && (
                        <span className="ml-2 px-1.5 py-0.5 text-[10px] font-semibold bg-purple-500 text-white rounded-full">
                          NUEVO
                        </span>
                      )}
                    </span>
                    {child.description && (
                      <span className="text-xs text-muted-foreground mt-1">{child.description}</span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </nav>
  )
}
