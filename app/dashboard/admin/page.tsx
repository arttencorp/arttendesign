"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import {
  Loader2,
  Users,
  FileText,
  Settings,
  Shield,
  Database,
  BarChart,
  LogOut,
  Bell,
  User,
  Key,
  ChevronDown,
  AlertTriangle,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { toast } from "@/hooks/use-toast"

export default function AdminDashboard() {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalUsuarios: 0,
    totalClientes: 0,
    totalDisenadores: 0,
    totalProyectos: 0,
    proyectosPendientes: 0,
    proyectosActivos: 0,
    proyectosCompletados: 0,
  })
  const [solicitudesPendientes, setSolicitudesPendientes] = useState<any[]>([])
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [showLogoutDialog, setShowLogoutDialog] = useState(false)
  const [notifications, setNotifications] = useState<{ id: string; title: string; message: string; read: boolean }[]>(
    [],
  )
  const [showNotifications, setShowNotifications] = useState(false)

  // Función para manejar el cierre de sesión
  const handleLogout = async () => {
    try {
      setIsLoggingOut(true)
      await logout()
      router.push("/")
    } catch (error) {
      console.error("Error al cerrar sesión:", error)
      toast({
        title: "Error",
        description: "No se pudo cerrar sesión. Inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsLoggingOut(false)
      setShowLogoutDialog(false)
    }
  }

  // Función para marcar notificación como leída
  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  // Función para marcar todas las notificaciones como leídas
  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  useEffect(() => {
    // Si no está cargando y no hay usuario o el usuario no es admin, redirigir a login
    if (!isLoading && (!user || user.role !== "admin")) {
      console.log("No autorizado para acceder al panel de administrador")
      router.push("/login")
      return
    }

    async function cargarDatos() {
      try {
        setLoading(true)
        console.log("Cargando datos del panel de administrador...")

        // Cargar estadísticas de usuarios
        const { data: usuarios, error: usuariosError } = await supabase.from("usuarios").select("id, role")

        if (usuariosError) {
          console.error("Error al cargar usuarios:", usuariosError)
        } else {
          console.log("Usuarios cargados:", usuarios?.length || 0)
          const clientes = usuarios?.filter((u) => u.role === "cliente") || []
          const disenadores = usuarios?.filter((u) => u.role === "disenador") || []

          setStats((prev) => ({
            ...prev,
            totalUsuarios: usuarios?.length || 0,
            totalClientes: clientes.length,
            totalDisenadores: disenadores.length,
          }))
        }

        // Cargar estadísticas de proyectos
        const { data: proyectos, error: proyectosError } = await supabase.from("proyectos").select("id, status")

        if (proyectosError) {
          console.error("Error al cargar proyectos:", proyectosError)
        } else {
          console.log("Proyectos cargados:", proyectos?.length || 0)
          const pendientes = proyectos?.filter((p) => p.status === "pendiente") || []
          const activos = proyectos?.filter((p) => p.status === "en_progreso") || []
          const completados = proyectos?.filter((p) => p.status === "completado") || []

          setStats((prev) => ({
            ...prev,
            totalProyectos: proyectos?.length || 0,
            proyectosPendientes: pendientes.length,
            proyectosActivos: activos.length,
            proyectosCompletados: completados.length,
          }))

          // Generar notificaciones basadas en proyectos pendientes
          if (pendientes.length > 0) {
            const newNotifications = pendientes.slice(0, 3).map((proyecto, index) => ({
              id: `notif-${proyecto.id || index}`,
              title: "Proyecto pendiente",
              message: `El proyecto ${proyecto.id} requiere revisión`,
              read: false,
            }))

            setNotifications((prev) => [...newNotifications, ...prev])
          }
        }

        // Cargar solicitudes pendientes
        const { data: solicitudes, error: solicitudesError } = await supabase
          .from("proyectos")
          .select(`
            id, 
            title, 
            description, 
            status, 
            created_at,
            client_id
          `)
          .eq("status", "pendiente")
          .order("created_at", { ascending: false })
          .limit(5)

        if (solicitudesError) {
          console.error("Error al cargar solicitudes:", solicitudesError)
        } else {
          console.log("Solicitudes pendientes cargadas:", solicitudes?.length || 0)
          setSolicitudesPendientes(solicitudes || [])

          // Generar notificaciones basadas en solicitudes recientes
          if (solicitudes && solicitudes.length > 0) {
            const recentSolicitudes = solicitudes.filter((s) => {
              const createdAt = new Date(s.created_at)
              const now = new Date()
              const diffTime = Math.abs(now.getTime() - createdAt.getTime())
              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
              return diffDays <= 3 // Solicitudes de los últimos 3 días
            })

            if (recentSolicitudes.length > 0) {
              const newNotifications = recentSolicitudes.map((solicitud) => ({
                id: `solicitud-${solicitud.id}`,
                title: "Nueva solicitud",
                message: `Se ha recibido una nueva solicitud: ${solicitud.title}`,
                read: false,
              }))

              setNotifications((prev) => [...newNotifications, ...prev])
            }
          }
        }
      } catch (error) {
        console.error("Error en cargarDatos:", error)
      } finally {
        setLoading(false)
      }
    }

    if (user?.role === "admin") {
      cargarDatos()
    }
  }, [user, isLoading, router])

  // Mostrar pantalla de carga mientras se verifica la autenticación
  if (isLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2">Cargando panel de administrador...</p>
        </div>
      </div>
    )
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="container mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">Acceso Denegado</h1>
        <p className="mb-4">No tienes permisos para acceder al panel de administrador.</p>
        <Button onClick={() => router.push("/login")}>Volver al inicio de sesión</Button>
      </div>
    )
  }

  const unreadNotifications = notifications.filter((n) => !n.read).length

  return (
    <div className="container mx-auto p-6">
      {/* Barra superior con menú de usuario y notificaciones */}
      <div className="flex justify-between items-center mb-8 pb-4 border-b">
        <div>
          <h1 className="text-3xl font-bold">Panel de Administración</h1>
          <p className="text-muted-foreground">Supervisión general de la plataforma</p>
        </div>
        <div className="flex items-center gap-4">
          {/* Menú de notificaciones */}
          <DropdownMenu open={showNotifications} onOpenChange={setShowNotifications}>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                    {unreadNotifications}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel className="flex justify-between items-center">
                <span>Notificaciones</span>
                {unreadNotifications > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault()
                      markAllAsRead()
                    }}
                    className="text-xs h-7"
                  >
                    Marcar todas como leídas
                  </Button>
                )}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.length === 0 ? (
                <div className="py-4 px-2 text-center text-muted-foreground">No hay notificaciones</div>
              ) : (
                notifications.map((notification) => (
                  <DropdownMenuItem
                    key={notification.id}
                    className={`flex flex-col items-start p-3 ${notification.read ? "opacity-70" : "bg-muted/50"}`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex w-full justify-between">
                      <span className="font-medium">{notification.title}</span>
                      {!notification.read && (
                        <Badge variant="default" className="ml-auto">
                          Nueva
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                  </DropdownMenuItem>
                ))
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard/admin/notificaciones" className="justify-center">
                  Ver todas las notificaciones
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Menú de usuario */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg" alt={user.firstName} />
                  <AvatarFallback>
                    {user.firstName?.[0]}
                    {user.lastName?.[0]}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:inline">
                  {user.firstName} {user.lastName}
                </span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Key className="mr-2 h-4 w-4" />
                <span>Cambiar Contraseña</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Configuración</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setShowLogoutDialog(true)}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Cerrar Sesión</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <h2 className="text-xl font-semibold mb-2">Información del Usuario</h2>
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

      {/* Estadísticas */}
      <div className="grid gap-6 md:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Total Usuarios</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalUsuarios}</div>
            <div className="text-sm text-muted-foreground mt-1">
              {stats.totalClientes} clientes, {stats.totalDisenadores} diseñadores
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Total Proyectos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalProyectos}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Proyectos Activos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.proyectosActivos}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Solicitudes Pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.proyectosPendientes}</div>
          </CardContent>
        </Card>
      </div>

      {/* Solicitudes pendientes */}
      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Solicitudes Pendientes</CardTitle>
            <CardDescription>Proyectos que requieren asignación o aprobación</CardDescription>
          </div>
          <Link href="/dashboard/admin/solicitudes">
            <Button variant="outline">Ver todas</Button>
          </Link>
        </CardHeader>
        <CardContent>
          {solicitudesPendientes.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-muted-foreground">No hay solicitudes pendientes actualmente.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {solicitudesPendientes.map((solicitud) => (
                <div key={solicitud.id} className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="font-medium">{solicitud.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-1">{solicitud.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Cliente ID: {solicitud.client_id || "Desconocido"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Pendiente</Badge>
                    <Link href={`/dashboard/admin/solicitudes/${solicitud.id}`}>
                      <Button variant="outline" size="sm">
                        Revisar
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Acciones rápidas */}
      <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">
        <Link href="/dashboard/admin/usuarios">
          <Card className="hover:bg-accent cursor-pointer transition-colors">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Users className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-medium text-center">Gestión de Usuarios</h3>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/admin/solicitudes">
          <Card className="hover:bg-accent cursor-pointer transition-colors">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <FileText className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-medium text-center">Solicitudes</h3>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/admin/proyectos">
          <Card className="hover:bg-accent cursor-pointer transition-colors">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <BarChart className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-medium text-center">Proyectos</h3>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/whitelist">
          <Card className="hover:bg-accent cursor-pointer transition-colors">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Shield className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-medium text-center">Whitelist</h3>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/database">
          <Card className="hover:bg-accent cursor-pointer transition-colors">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Database className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-medium text-center">Base de Datos</h3>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/admin/configuracion">
          <Card className="hover:bg-accent cursor-pointer transition-colors">
            <CardContent className="flex flex-col items-center justify-center p-6">
              <Settings className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-medium text-center">Configuración</h3>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Diálogo de confirmación para cerrar sesión */}
      <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar cierre de sesión</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas cerrar sesión? Cualquier cambio no guardado se perderá.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-center py-4">
            <AlertTriangle className="h-16 w-16 text-amber-500" />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLogoutDialog(false)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex items-center gap-2"
            >
              {isLoggingOut ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Cerrando sesión...</span>
                </>
              ) : (
                <>
                  <LogOut className="h-4 w-4" />
                  <span>Cerrar Sesión</span>
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
