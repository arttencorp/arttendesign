import SocialCardGenerator from "@/components/social-card-generator"

export default function SEOPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Herramientas SEO</h1>

      <div className="bg-gray-900 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">Tarjeta Social para Redes</h2>
        <p className="mb-6 text-gray-300">
          Esta herramienta te permite generar una imagen optimizada para compartir en redes sociales. La imagen se
          mostrará cuando alguien comparta el enlace de tu sitio en plataformas como Facebook, Twitter, LinkedIn, etc.
        </p>

        <SocialCardGenerator />
      </div>

      <div className="bg-gray-900 rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">Metadatos SEO</h2>
        <p className="mb-4 text-gray-300">
          Los metadatos SEO están configurados en el archivo <code>app/layout.tsx</code>. Incluyen información como el
          título, descripción, palabras clave y configuración para Open Graph y Twitter Cards.
        </p>

        <div className="bg-gray-800 p-4 rounded-md overflow-x-auto">
          <pre className="text-sm text-gray-300">
            {`export const metadata = {
  title: "ArttenDesign - Soluciones Digitales a tu Precio",
  description: "Diseño web, desarrollo y servicios digitales profesionales con precios flexibles que tú eliges.",
  openGraph: {
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/arttendesign-social-card.png'],
  },
  // ... más configuraciones
}`}
          </pre>
        </div>
      </div>
    </div>
  )
}
