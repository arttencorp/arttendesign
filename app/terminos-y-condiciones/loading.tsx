import { Skeleton } from "@/components/ui/skeleton"
import NavBar from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <NavBar />

      <div className="container mx-auto px-4 md:px-6 py-24">
        <div className="max-w-3xl mx-auto">
          {/* Encabezado */}
          <div className="text-center mb-12">
            <Skeleton className="h-12 w-3/4 mx-auto mb-4" />
            <Skeleton className="h-6 w-2/3 mx-auto" />
          </div>

          {/* Contenido */}
          <div className="space-y-8">
            {Array(5)
              .fill(null)
              .map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-8 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ))}
          </div>

          {/* Sección final */}
          <div className="mt-12 p-6 bg-gray-800/30 border border-gray-700 rounded-lg">
            <Skeleton className="h-4 w-full mb-4" />
            <Skeleton className="h-4 w-full mb-4" />
            <Skeleton className="h-10 w-40 mx-auto" />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
