"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function SessionCheckPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [status, setStatus] = useState<string>("Verificando sesión...")

  useEffect(() => {
    if (loading) {
      setStatus("Verificando sesión...")
      return
    }

    if (!user) {
      setStatus("No hay sesión activa")
      return
    }

    setStatus(`Sesión activa para: ${user.email}`)
  }, [user, loading])

  const handleRedirect = () => {
    if (user) {
      // Redirigir según el rol del usuario
      if (user.user_metadata?.role === "cliente") {
        router.push("/dashboard/cliente")
      } else if (user.user_metadata?.role === "disenador") {
        router.push("/dashboard/disenador")
      } else if (user.user_metadata?.role === "admin") {
        router.push("/dashboard/admin")
      } else {
        router.push("/")
      }
    } else {
      router.push("/login")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardContent className="p-6">
          <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">Estado de Sesión</h1>

          <div className="mb-6 rounded-lg bg-gray-100 p-4">
            <p className="text-center text-lg font-medium text-gray-700">{status}</p>
          </div>

          {loading ? (
            <div className="flex justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-t-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="flex justify-center">
              <Button onClick={handleRedirect} className="bg-blue-600 px-6 py-2 text-white hover:bg-blue-700">
                {user ? "Ir al Dashboard" : "Iniciar Sesión"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
