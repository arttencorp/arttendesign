"use client"

import Head from "next/head"
import { usePathname } from "next/navigation"

interface SEOMetaTagsProps {
  title?: string
  description?: string
  keywords?: string
  ogImage?: string
  ogType?: string
  twitterCard?: string
  canonicalUrl?: string
}

export default function SEOMetaTags({
  title = "ArttenDesign - ArttenCorp - Design Solutions | Encuentra diseñadores y profesionales | Tu pones el precio",
  description = "Soluciones tecnológicas y diseño web profesional con precios flexibles. Conectamos empresas con los mejores profesionales del diseño y desarrollo.",
  keywords = "diseño web, desarrollo web, diseño UI/UX, desarrollo móvil, tecnología, diseño gráfico, servicios digitales, precios flexibles, ArttenCorp, ArttenDesign, arttencorp, arttendesign",
  ogImage = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/arttendesign-social-card.png",
  ogType = "website",
  twitterCard = "summary_large_image",
  canonicalUrl,
}: SEOMetaTagsProps) {
  const pathname = usePathname()
  const siteUrl = "https://arttendesign.com"
  const fullUrl = canonicalUrl || `${siteUrl}${pathname}`

  // Estructurar datos para Rich Snippets (Schema.org)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ArttenDesign - ArttenCorp",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    sameAs: [
      "https://facebook.com/arttencorp",
      "https://twitter.com/arttencorp",
      "https://instagram.com/arttencorp",
      "https://linkedin.com/company/arttencorp",
    ],
    description: description,
    address: {
      "@type": "PostalAddress",
      addressCountry: "PE",
    },
    alternateName: ["ArttenDesign", "ArttenCorp", "Artten Design", "Artten Corp"],
  }

  // Datos estructurados para servicios ofrecidos
  const servicesData = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Diseño Web y Desarrollo",
    provider: {
      "@type": "Organization",
      name: "ArttenDesign - ArttenCorp",
      alternateName: ["ArttenDesign", "ArttenCorp", "Artten Design", "Artten Corp"],
    },
    description: "Servicios de diseño web profesional y desarrollo de aplicaciones con precios flexibles",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "PEN",
      lowPrice: "69.90",
      highPrice: "999.00",
    },
  }

  return (
    <Head>
      {/* Metaetiquetas básicas */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="ArttenCorp" />
      <meta property="og:locale" content="es_ES" />

      {/* Twitter Card */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:site" content="@arttencorp" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Datos estructurados para SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesData) }} />

      {/* Metaetiquetas adicionales */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <meta name="author" content="ArttenCorp" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="theme-color" content="#000000" />
    </Head>
  )
}
