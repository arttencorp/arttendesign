"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

interface SEOProps {
  title?: string
  description?: string
  canonicalUrl?: string
  ogType?: string
  ogImage?: string
  keywords?: string
  structuredData?: Record<string, any>
}

export default function SEOHead({
  title = "ArttenDesign - ArttenCorp - Design Solutions | Diseño Web y Gráfico",
  description = "Empresa líder en diseño web, gráfico y desarrollo de aplicaciones con presencia en 7 países. Conectamos empresas con los mejores profesionales del diseño a precios flexibles.",
  canonicalUrl,
  ogType = "website",
  ogImage = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/arttendesign-social-card.png",
  keywords = "diseño web, desarrollo web, diseño UI/UX, desarrollo móvil, tecnología, diseño gráfico, servicios digitales, precios flexibles, ArttenCorp, ArttenDesign, diseño 3D, arttencorp, arttendesign",
  structuredData,
}: SEOProps) {
  const pathname = usePathname()
  const fullUrl = canonicalUrl || `https://arttendesign.com${pathname}`

  // Datos estructurados por defecto para la organización
  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ArttenDesign",
    url: "https://arttendesign.com",
    logo: "https://arttendesign.com/logo.png",
    sameAs: [
      "https://facebook.com/arttendesign",
      "https://twitter.com/arttendesign",
      "https://instagram.com/arttendesign",
      "https://linkedin.com/company/arttendesign",
    ],
    description: description,
    address: {
      "@type": "PostalAddress",
      addressCountry: "PE",
      addressLocality: "Lima",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+51-972-728-663",
      contactType: "customer service",
      availableLanguage: ["Spanish", "English"],
    },
  }

  // Combinar datos estructurados personalizados con los predeterminados
  const finalStructuredData = structuredData || defaultStructuredData

  useEffect(() => {
    // Actualizar dinámicamente las metaetiquetas que no se pueden configurar en metadata
    const linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement
    if (linkCanonical) {
      linkCanonical.href = fullUrl
    } else {
      const newLinkCanonical = document.createElement("link")
      newLinkCanonical.rel = "canonical"
      newLinkCanonical.href = fullUrl
      document.head.appendChild(newLinkCanonical)
    }

    // Actualizar metaetiquetas específicas de la página si es necesario
    document.title = title

    const metaDescription = document.querySelector('meta[name="description"]') as HTMLMetaElement
    if (metaDescription) {
      metaDescription.content = description
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]') as HTMLMetaElement
    if (metaKeywords) {
      metaKeywords.content = keywords
    }

    // Actualizar Open Graph y Twitter Cards si es necesario
    updateMetaTag("property", "og:title", title)
    updateMetaTag("property", "og:description", description)
    updateMetaTag("property", "og:url", fullUrl)
    updateMetaTag("property", "og:image", ogImage)
    updateMetaTag("property", "og:type", ogType)

    updateMetaTag("name", "twitter:title", title)
    updateMetaTag("name", "twitter:description", description)
    updateMetaTag("name", "twitter:image", ogImage)

    // Añadir o actualizar datos estructurados
    let scriptElement = document.querySelector('script[type="application/ld+json"]')
    if (scriptElement) {
      scriptElement.textContent = JSON.stringify(finalStructuredData)
    } else {
      scriptElement = document.createElement("script")
      scriptElement.setAttribute("type", "application/ld+json")
      scriptElement.textContent = JSON.stringify(finalStructuredData)
      document.head.appendChild(scriptElement)
    }
  }, [title, description, fullUrl, ogType, ogImage, keywords, finalStructuredData])

  const updateMetaTag = (attrName: string, attrValue: string, content: string) => {
    const metaTag = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement
    if (metaTag) {
      metaTag.content = content
    }
  }

  // Este componente no renderiza nada visible
  return null
}
