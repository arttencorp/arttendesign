import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-background via-background/95 to-background/90">
      <div className="w-full max-w-md mx-auto text-center space-y-8">
        <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
        <h2 className="text-2xl font-bold">Cargando...</h2>
        <p className="text-muted-foreground">Estamos preparando todo para tu nuevo proyecto</p>
      </div>
    </div>
  )
}
