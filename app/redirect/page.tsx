"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Loader2 } from "lucide-react"

export default function RedirectPage() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading) {
      if (user) {
        // Si el usuario está autenticado, redirigir según su rol
        if (user.user_metadata?.role === "cliente") {
          router.push("/dashboard/cliente")
        } else if (user.user_metadata?.role === "disenador") {
          router.push("/dashboard/disenador")
        } else if (user.user_metadata?.role === "admin") {
          router.push("/dashboard/admin")
        } else {
          // Si no tiene un rol específico, redirigir a la página principal
          router.push("/")
        }
      } else {
        // Si no está autenticado, redirigir a la página de inicio de sesión
        router.push("/login")
      }
    }
  }, [user, loading, router])

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="text-center">
        <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
        <h2 className="mt-4 text-xl font-semibold">Redireccionando...</h2>
        <p className="mt-2 text-muted-foreground">Por favor espere un momento</p>
      </div>
    </div>
  )
}
