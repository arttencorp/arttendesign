import type React from "react"
import "@/app/globals.css"
import "@/app/spline-styles.css"
import { Poppins } from "next/font/google"
import type { Metadata } from "next"
import { AuthProvider } from "@/contexts/auth-context"
import AdminInitializer from "@/components/admin-initializer"
import { Footer } from "@/components/footer"
import { AnnouncementBar } from "@/components/announcement-bar"
import { SocialFloat } from "@/components/social-float"
import "./google-translate.css"
import { Inter } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
})

// Actualizar los metadatos para mejorar el SEO
export const metadata: Metadata = {
  title: "ArttenDesign - ArttenCorp - Design Solutions | Diseño Web y Gráfico",
  description:
    "Empresa líder en diseño web, gráfico y desarrollo de aplicaciones con presencia en 7 países. Conectamos empresas con los mejores profesionales del diseño a precios flexibles.",
  keywords:
    "diseño web, desarrollo web, diseño UI/UX, desarrollo móvil, tecnología, diseño gráfico, servicios digitales, precios flexibles, ArttenCorp, ArttenDesign, diseño 3D, arttencorp, arttendesign",
  authors: [{ name: "ArttenCorp", url: "https://arttendesign.com" }],
  creator: "ArttenCorp",
  publisher: "ArttenCorp",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://arttendesign.com",
    title: "ArttenDesign - ArttenCorp - Design Solutions | Diseño Web y Gráfico",
    description:
      "Empresa líder en diseño web, gráfico y desarrollo de aplicaciones con presencia en 7 países. Conectamos empresas con los mejores profesionales del diseño a precios flexibles.",
    siteName: "ArttenDesign",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/arttendesign-social-card.png",
        width: 1200,
        height: 630,
        alt: "ArttenDesign - ArttenCorp - Design Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ArttenDesign - ArttenCorp - Design Solutions | Diseño Web y Gráfico",
    description:
      "Empresa líder en diseño web, gráfico y desarrollo de aplicaciones con presencia en 7 países. Conectamos empresas con los mejores profesionales del diseño a precios flexibles.",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/arttendesign-social-card.png"],
    creator: "@arttendesign",
  },
  icons: {
    icon: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/favicon-32x32-qIJYfHjZtkYRHMGi7bRfeX7nSyGnV2.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/favicon-32x32-qIJYfHjZtkYRHMGi7bRfeX7nSyGnV2.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  metadataBase: new URL("https://arttendesign.com"),
  alternates: {
    canonical: "https://arttendesign.com",
    languages: {
      "es-ES": "https://arttendesign.com",
      "en-US": "https://arttendesign.com/en",
    },
  },
  verification: {
    google: "verificacion-google", // Reemplazar con tu código de verificación real
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`scroll-smooth dark bg-black ${inter.variable}`}>
      <head>
        <link
          rel="icon"
          href="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/favicon-32x32-qIJYfHjZtkYRHMGi7bRfeX7nSyGnV2.png"
          sizes="32x32"
          type="image/png"
        />
        <link
          rel="apple-touch-icon"
          href="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/favicon-32x32-qIJYfHjZtkYRHMGi7bRfeX7nSyGnV2.png"
          sizes="180x180"
          type="image/png"
        />
        <meta name="msapplication-TileColor" content="#2b5797" />
        <meta name="theme-color" content="#000000" />
        {/* Agregar meta tag para forzar el color de texto */}
        <meta name="color-scheme" content="dark" />
        <style>
          {`
            /* Estilos críticos para asegurar texto blanco */
            body, p, h1, h2, h3, h4, h5, h6, span, a, button, label {
              color: white !important;
            }
          `}
        </style>
      </head>
      <body className={`${inter.variable} font-sans text-white`}>
        <AuthProvider>
          <AdminInitializer />
          <AnnouncementBar />
          {children}
          <Footer />
          <SocialFloat />
          {/* Script de chat en vivo de Pulse */}
          <script
            src="https://cdn.pulse.is/livechat/loader.js"
            data-live-chat-id="67e4d0e69cf90293f8026b24"
            async
          ></script>
        </AuthProvider>
      </body>
    </html>
  )
}
