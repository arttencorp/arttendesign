import type { ReactNode } from "react"
import type { Metadata } from "next"
import Breadcrumbs from "@/components/breadcrumbs"
import { Navbar } from "@/components/navbar"

// Metadatos específicos para la sección de servicios
export const metadata: Metadata = {
  title: "Servicios | ArttenCorp - Soluciones tecnológicas para tu empresa",
  description:
    "Explora nuestra gama de servicios profesionales: diseño web, desarrollo de aplicaciones, diseño gráfico, modelado 3D y marketing digital.",
}

export default function ServiciosLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Breadcrumbs />
      <main className="flex-grow">{children}</main>
    </div>
  )
}
