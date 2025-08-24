import { Loader2 } from "lucide-react"

export default function DemoPanelLoading() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-4">
        <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />
        <h2 className="text-xl font-medium text-white">Cargando panel de demostración...</h2>
        <p className="text-gray-400 text-center max-w-md">
          Estamos preparando una experiencia interactiva para que puedas explorar todas las funcionalidades de nuestro
          panel de cliente.
        </p>
      </div>
    </div>
  )
}
