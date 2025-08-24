"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function DebugPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [localStorageData, setLocalStorageData] = useState<string | null>(null)
  const [browserInfo, setBrowserInfo] = useState<{
    userAgent: string
    currentUrl: string
  }>({ userAgent: "", currentUrl: "" })
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    // Marcar que estamos en el cliente
    setIsClient(true)

    // Obtener datos de localStorage
    try {
      const userData = localStorage.getItem("currentUser")
      setLocalStorageData(userData)
    } catch (error) {
      console.error("Error al obtener datos de localStorage:", error)
    }

    // Obtener información del navegador
    setBrowserInfo({
      userAgent: navigator.userAgent,
      currentUrl: window.location.href,
    })
  }, [])

  const handleForceRedirect = () => {
    if (user) {
      const url = `/dashboard/${user.role}`
      console.log("Forzando redirección a:", url)
      router.push(url)
    }
  }

  const handleClearLocalStorage = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("currentUser")
      window.location.reload()
    }
  }

  const handleDirectAccess = (role: string) => {
    router.push(`/dashboard/${role}`)
  }

  // Renderizado condicional para el cliente
  if (!isClient) {
    return <div className="container mx-auto p-4">Cargando información de diagnóstico...</div>
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-2xl font-bold mb-4">Página de Diagnóstico</h1>

      <div className="bg-gray-100 p-4 rounded-lg mb-4">
        <h2 className="text-xl font-semibold mb-2">Estado de Autenticación</h2>
        <p>
          <strong>Cargando:</strong> {isLoading ? "Sí" : "No"}
        </p>
        <p>
          <strong>Usuario autenticado:</strong> {user ? "Sí" : "No"}
        </p>
        {user && (
          <div className="mt-2">
            <p>
              <strong>ID:</strong> {user.id}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Nombre:</strong> {user.firstName} {user.lastName}
            </p>
            <p>
              <strong>Rol:</strong> {user.role}
            </p>
          </div>
        )}
      </div>

      <div className="bg-gray-100 p-4 rounded-lg mb-4">
        <h2 className="text-xl font-semibold mb-2">Datos en localStorage</h2>
        <pre className="bg-gray-200 p-2 rounded overflow-auto max-h-40">
          {localStorageData || "No hay datos en localStorage"}
        </pre>
        <Button onClick={handleClearLocalStorage} className="mt-2 bg-red-500 hover:bg-red-600">
          Limpiar localStorage
        </Button>
      </div>

      <div className="bg-gray-100 p-4 rounded-lg mb-4">
        <h2 className="text-xl font-semibold mb-2">Acciones</h2>
        <div className="flex flex-wrap gap-2">
          <Button onClick={handleForceRedirect} disabled={!user} className="bg-blue-500 hover:bg-blue-600">
            Forzar redirección al dashboard
          </Button>
          <Button onClick={() => handleDirectAccess("admin")} className="bg-purple-500 hover:bg-purple-600">
            Acceder directamente a /dashboard/admin
          </Button>
          <Button onClick={() => handleDirectAccess("cliente")} className="bg-green-500 hover:bg-green-600">
            Acceder directamente a /dashboard/cliente
          </Button>
          <Button onClick={() => handleDirectAccess("disenador")} className="bg-yellow-500 hover:bg-yellow-600">
            Acceder directamente a /dashboard/disenador
          </Button>
        </div>
      </div>

      <div className="bg-gray-100 p-4 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Información del Navegador</h2>
        <p>
          <strong>User Agent:</strong> {browserInfo.userAgent}
        </p>
        <p>
          <strong>URL actual:</strong> {browserInfo.currentUrl}
        </p>
      </div>
    </div>
  )
}
