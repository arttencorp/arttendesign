import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ArttenDesign - Soluciones Digitales Profesionales",
    short_name: "ArttenDesign",
    description: "Empresa líder en diseño web, gráfico y desarrollo de aplicaciones con presencia en 7 países.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#3B82F6",
    icons: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/favicon-32x32-qIJYfHjZtkYRHMGi7bRfeX7nSyGnV2.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/favicon-32x32-qIJYfHjZtkYRHMGi7bRfeX7nSyGnV2.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/favicon-32x32-qIJYfHjZtkYRHMGi7bRfeX7nSyGnV2.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  }
}
