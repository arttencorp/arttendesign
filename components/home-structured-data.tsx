"use client"

import StructuredData from "./structured-data"

export default function HomeStructuredData() {
  // Datos estructurados para la página de inicio
  const homeStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ArttenDesign - ArttenCorp",
    alternateName: ["ArttenDesign", "ArttenCorp", "Artten Design", "Artten Corp"],
    url: "https://arttendesign.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://arttendesign.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
    mainEntity: {
      "@type": "Organization",
      name: "ArttenDesign - ArttenCorp",
      url: "https://arttendesign.com",
      logo: "https://arttendesign.com/logo.png",
      sameAs: [
        "https://facebook.com/arttendesign",
        "https://twitter.com/arttendesign",
        "https://instagram.com/arttendesign",
        "https://linkedin.com/company/arttendesign",
      ],
      description:
        "Empresa líder en diseño web, gráfico y desarrollo de aplicaciones con presencia en 7 países. Conectamos empresas con los mejores profesionales del diseño a precios flexibles.",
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
    },
    // Añadir datos de servicios ofrecidos
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "PEN",
      lowPrice: "69.90",
      highPrice: "999.00",
      offerCount: "4",
      offers: [
        {
          "@type": "Offer",
          name: "Diseño Web",
          description: "Creación de sitios web profesionales y responsivos",
          price: "149.90",
          priceCurrency: "PEN",
          url: "https://arttendesign.com/servicios/diseno-web-apps",
        },
        {
          "@type": "Offer",
          name: "Diseño Gráfico",
          description: "Identidad visual, logotipos y material gráfico",
          price: "69.90",
          priceCurrency: "PEN",
          url: "https://arttendesign.com/servicios/diseno-grafico",
        },
        {
          "@type": "Offer",
          name: "Diseño 3D",
          description: "Modelado y visualización 3D para diversos proyectos",
          price: "199.90",
          priceCurrency: "PEN",
          url: "https://arttendesign.com/servicios/diseno-y-modelado-3d",
        },
        {
          "@type": "Offer",
          name: "Marketing Digital",
          description: "Estrategias de marketing y publicidad digital",
          price: "99.90",
          priceCurrency: "PEN",
          url: "https://arttendesign.com/servicios/anuncios-marketing",
        },
      ],
    },
  }

  return <StructuredData data={homeStructuredData} />
}
