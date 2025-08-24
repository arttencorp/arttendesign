"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuth, type UserRole } from "@/contexts/auth-context"

interface RouteGuardProps {
  children: React.ReactNode
  allowedRoles?: UserRole[]
}

export default function RouteGuard({ children, allowedRoles }: RouteGuardProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  // Actualizar la lógica de redirección para incluir el rol de administrador
  useEffect(() => {
    // Si está cargando, no hacer nada todavía
    if (isLoading) return

    // Si no hay usuario autenticado y no estamos en login o register, redirigir al login
    if (!user && !pathname.includes("/login") && !pathname.includes("/register")) {
      console.log("No hay usuario autenticado, redirigiendo a login")
      router.push("/login")
      return
    }

    // Si hay un usuario y hay roles permitidos, verificar si tiene acceso
    if (user && allowedRoles && !allowedRoles.includes(user.role)) {
      console.log(`Usuario con rol ${user.role} no tiene acceso a ruta con roles permitidos:`, allowedRoles)
      // Redirigir a su dashboard correspondiente
      router.push(`/dashboard/${user.role}`)
      return
    }

    // Si el usuario ya está autenticado y trata de acceder a login/register, redirigir a su dashboard
    if (user && (pathname.includes("/login") || pathname.includes("/register"))) {
      console.log("Usuario ya autenticado intentando acceder a login/register, redirigiendo a dashboard")
      router.push(`/dashboard/${user.role}`)
      return
    }
  }, [isLoading, user, router, pathname, allowedRoles])

  // Mostrar un indicador de carga mientras se verifica la autenticación
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
      </div>
    )
  }

  return <>{children}</>
}
