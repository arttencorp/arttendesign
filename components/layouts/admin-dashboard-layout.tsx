"use client"

import type React from "react"

import { useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import {
  Bell,
  ChevronDown,
  Home,
  LogOut,
  Settings,
  User,
  UserPlus,
  Database,
  Shield,
  Users,
  ChevronLeft,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"

interface AdminDashboardLayoutProps {
  children: React.ReactNode
}

export default function AdminDashboardLayout({ children }: AdminDashboardLayoutProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const { toast } = useToast()
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [showLogoutDialog, setShowLogoutDialog] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  // Datos de ejemplo para notificaciones
  const notifications = [
    {
      id: 1,
      title: "Nuevo proyecto pendiente",
      description: "Hay un nuevo proyecto que requiere revisión",
      time: "Hace 5 minutos",
      read: false,
    },
    {
      id: 2,
      title: "Nueva solicitud de diseñador",
      description: "Un nuevo diseñador ha solicitado unirse a la plataforma",
      time: "Hace 2 horas",
      read: false,
    },
    {
      id: 3,
      title: "Actualización del sistema",
      description: "El sistema se actualizará en las próximas 24 horas",
      time: "Hace 1 día",
      read: true,
    },
  ]

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await logout()
      router.push("/")
      toast({
        title: "Sesión cerrada",
        description: "Has cerrado sesión correctamente",
      })
    } catch (error) {
      console.error("Error al cerrar sesión:", error)
      toast({
        title: "Error",
        description: "No se pudo cerrar sesión. Intenta de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsLoggingOut(false)
      setShowLogoutDialog(false)
    }
  }

  const handleBackToDashboard = () => {
    router.push("/dashboard/admin")
  }

  // Determinar si estamos en una ruta secundaria
  const isSubRoute = pathname !== "/dashboard/admin" && pathname.startsWith("/dashboard/admin")

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard/admin" className="font-bold text-lg flex items-center gap-2">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ARTTENLOGOPNG-aKFKENDEI6HRNKJYsilR99a5pAu2Sv.png"
                alt="ArttenDesign Logo"
                className="h-8 w-8"
              />
              <span>Admin Dashboard</span>
            </Link>

            {/* Botón para volver al dashboard principal */}
            {isSubRoute && (
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-1 ml-4"
                onClick={handleBackToDashboard}
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Volver al Dashboard</span>
              </Button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Notificaciones */}
            <DropdownMenu open={showNotifications} onOpenChange={setShowNotifications}>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-[10px] flex items-center justify-center text-white">
                      {unreadCount}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel className="flex items-center justify-between">
                  <span>Notificaciones</span>
                  <Button variant="ghost" size="sm" className="h-auto p-1 text-xs">
                    Marcar todas como leídas
                  </Button>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.length > 0 ? (
                  <>
                    {notifications.map((notification) => (
                      <DropdownMenuItem key={notification.id} className="flex flex-col items-start p-3 cursor-pointer">
                        <div className="flex items-start gap-2 w-full">
                          <div
                            className={cn(
                              "h-2 w-2 rounded-full mt-1.5",
                              notification.read ? "bg-gray-300" : "bg-blue-500",
                            )}
                          />
                          <div className="flex-1">
                            <p className="font-medium">{notification.title}</p>
                            <p className="text-sm text-muted-foreground">{notification.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                          </div>
                        </div>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="justify-center">
                      <Link href="/dashboard/admin/notificaciones" className="text-sm text-primary">
                        Ver todas las notificaciones
                      </Link>
                    </DropdownMenuItem>
                  </>
                ) : (
                  <div className="p-4 text-center text-muted-foreground">No tienes notificaciones</div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Menú de usuario */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg" alt={user?.firstName} />
                    <AvatarFallback>
                      {user?.firstName?.[0]}
                      {user?.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline">
                    {user?.firstName} {user?.lastName}
                  </span>
                  <ChevronDown className="h-4 w-4 hidden md:inline" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/admin/perfil">
                    <User className="mr-2 h-4 w-4" />
                    <span>Perfil</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/admin/cambiar-contrasena">
                    <Shield className="mr-2 h-4 w-4" />
                    <span>Cambiar Contraseña</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/admin/configuracion">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Configuración</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setShowLogoutDialog(true)}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Cerrar Sesión</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Botón de cerrar sesión visible */}
            <Button
              variant="destructive"
              size="sm"
              className="hidden md:flex items-center gap-2"
              onClick={() => setShowLogoutDialog(true)}
              disabled={isLoggingOut}
            >
              {isLoggingOut ? (
                <>
                  <span className="animate-spin">◌</span>
                  <span>Cerrando...</span>
                </>
              ) : (
                <>
                  <LogOut className="h-4 w-4" />
                  <span>Cerrar Sesión</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden md:flex w-64 flex-col bg-background/50 backdrop-blur-md border-r p-4 overflow-y-auto">
          <nav className="space-y-1">
            <Link
              href="/dashboard/admin"
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all hover:bg-primary/10",
                pathname === "/dashboard/admin" ? "bg-primary/10 text-primary" : "text-muted-foreground",
              )}
            >
              <Home className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
            <Link
              href="/dashboard/admin/usuarios"
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all hover:bg-primary/10",
                pathname === "/dashboard/admin/usuarios" ? "bg-primary/10 text-primary" : "text-muted-foreground",
              )}
            >
              <Users className="h-4 w-4" />
              <span>Usuarios</span>
            </Link>
            <Link
              href="/dashboard/admin/whitelist"
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all hover:bg-primary/10",
                pathname === "/dashboard/admin/whitelist" ? "bg-primary/10 text-primary" : "text-muted-foreground",
              )}
            >
              <UserPlus className="h-4 w-4" />
              <span>Whitelist</span>
            </Link>
            <Link
              href="/dashboard/admin/database"
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all hover:bg-primary/10",
                pathname === "/dashboard/admin/database" ? "bg-primary/10 text-primary" : "text-muted-foreground",
              )}
            >
              <Database className="h-4 w-4" />
              <span>Base de Datos</span>
            </Link>
          </nav>
        </aside>

        {/* Contenido */}
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>

      {/* Diálogo de confirmación para cerrar sesión */}
      <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Cerrar sesión?</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas cerrar sesión? Cualquier cambio no guardado se perderá.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLogoutDialog(false)} disabled={isLoggingOut}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleLogout} disabled={isLoggingOut}>
              {isLoggingOut ? (
                <>
                  <span className="animate-spin mr-2">◌</span>
                  <span>Cerrando sesión...</span>
                </>
              ) : (
                "Sí, cerrar sesión"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Botón flotante para cerrar sesión (visible en dispositivos móviles) */}
      <Button
        variant="destructive"
        size="icon"
        className="fixed bottom-4 right-4 rounded-full shadow-lg md:hidden"
        onClick={() => setShowLogoutDialog(true)}
        disabled={isLoggingOut}
      >
        <LogOut className="h-5 w-5" />
      </Button>
    </div>
  )
}
