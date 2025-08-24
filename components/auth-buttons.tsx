"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { LogOut } from "lucide-react"

export function AuthButtons() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  // No mostrar botones en las páginas de login y registro
  if (pathname === "/login" || pathname === "/register") {
    return null
  }

  // Si el usuario está autenticado, mostrar botón de logout
  if (user) {
    return (
      <Button variant="ghost" size="sm" onClick={logout} className="text-white hover:text-white/80 hover:bg-white/10">
        <LogOut className="h-4 w-4 mr-2" />
        Cerrar sesión
      </Button>
    )
  }

  // Si no está autenticado, mostrar botones de login y registro
  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="sm" asChild className="text-white hover:text-white/80 hover:bg-white/10">
        <Link href="/login">Iniciar sesión</Link>
      </Button>
      <Button variant="default" size="sm" asChild className="bg-blue-600 hover:bg-blue-700">
        <Link href="/register">Registrarse</Link>
      </Button>
    </div>
  )
}
