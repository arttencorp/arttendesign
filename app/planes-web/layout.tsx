import type React from "react"
import type { Metadata } from "next"
import Navbar from "@/components/navbar"

export const metadata: Metadata = {
  title: "Planes Web | ArttenDesign - Sitios Web Profesionales a tu Alcance",
  description:
    "Diseñamos y desarrollamos sitios web que destacan tu marca, atraen clientes y generan resultados. Elige el plan que mejor se adapte a tus necesidades.",
}

export default function PlanesWebLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <Navbar />
      {children}
    </>
  )
}
