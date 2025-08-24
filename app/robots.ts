import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/dashboard/", // Proteger áreas privadas
        "/admin/", // Proteger áreas administrativas
        "/api/", // Proteger endpoints de API
        "/*.json", // Proteger archivos JSON
      ],
    },
    sitemap: "https://arttendesign.com/sitemap.xml",
    host: "https://arttendesign.com",
  }
}
