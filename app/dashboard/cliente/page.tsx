"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { projectsApi } from "@/lib/api-service"
import * as Icons from "@/components/ui/icons"

export default function ClienteDashboard() {
  const { user, logout } = useAuth()
  const [proyectos, setProyectos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    activos: 0,
    completados: 0,
    pendientes: 0,
    mensajesNoLeidos: 0,
  })
  const [actividadReciente, setActividadReciente] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    let isMounted = true

    async function cargarDatos() {
      if (!isMounted || !user) return

      try {
        setLoading(true)

        // Cargar proyectos del cliente usando el API service
        const proyectosResponse = await projectsApi.getAll()

        if (proyectosResponse.error) {
          console.error("Error al cargar proyectos:", proyectosResponse.error)
          return
        }

        // Filtrar proyectos del cliente actual
        const proyectosCliente = (proyectosResponse.data || [])
          .filter((p: any) => p.client_id === user.id)
          .map((p: any) => ({
            ...p,
            progress: Math.floor(Math.random() * 100), // Simulación de progreso
            designer: p.designer || null,
          }))

        setProyectos(proyectosCliente)

        // Calcular estadísticas
        const activos = proyectosCliente.filter((p) => p.status === "en_progreso").length
        const completados = proyectosCliente.filter((p) => p.status === "completado").length
        const pendientes = proyectosCliente.filter((p) => p.status === "pendiente").length

        // Contar mensajes no leídos (simulado)
        const mensajesNoLeidos = Math.floor(Math.random() * 5)

        setStats({
          activos,
          completados,
          pendientes,
          mensajesNoLeidos,
        })

        // Simular actividad reciente
        setActividadReciente([
          {
            id: 1,
            descripcion: "Tu proyecto fue actualizado",
            fecha: new Date().toISOString(),
            usuarios: { first_name: "Juan", last_name: "Pérez" },
          },
          {
            id: 2,
            descripcion: "Nuevo mensaje recibido",
            fecha: new Date(Date.now() - 3600000).toISOString(),
            usuarios: { first_name: "Ana", last_name: "López" },
          },
          {
            id: 3,
            descripcion: "Proyecto marcado como completado",
            fecha: new Date(Date.now() - 86400000).toISOString(),
            usuarios: { first_name: "Carlos", last_name: "Gómez" },
          },
        ])
      } catch (error) {
        console.error("Error en cargarDatos:", error)
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    cargarDatos()

    return () => {
      isMounted = false
    }
  }, [user])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Icons.Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Encabezado con saludo y botones de acción */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Bienvenido, {user?.firstName || "Cliente"}</h1>
          <p className="text-muted-foreground">Gestiona tus proyectos de diseño y comunicación con profesionales</p>
        </div>
        <div className="flex gap-3">
          <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary/80">
            <Link href="/dashboard/cliente/nuevo-proyecto">
              <Icons.PlusCircle className="mr-2 h-5 w-5" />
              Nuevo Proyecto
            </Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={handleLogout}
            className="border-red-500/20 text-red-500 hover:bg-red-500/10 hover:text-red-500"
          >
            <Icons.LogOut className="mr-2 h-5 w-5" />
            Cerrar Sesión
          </Button>
        </div>
      </div>

      {/* Acciones rápidas - Ahora en la parte superior */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Button
          asChild
          variant="outline"
          className="h-auto py-4 flex flex-col items-center justify-center gap-2 bg-background/50 backdrop-blur-md border-white/20 hover:bg-white/10"
        >
          <Link href="/dashboard/cliente/nuevo-proyecto">
            <Icons.PlusCircle className="h-6 w-6 mb-1" />
            <span>Crear Proyecto</span>
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-auto py-4 flex flex-col items-center justify-center gap-2 bg-background/50 backdrop-blur-md border-white/20 hover:bg-white/10"
        >
          <Link href="/dashboard/cliente/proyectos">
            <Icons.FileText className="h-6 w-6 mb-1" />
            <span>Mis Proyectos</span>
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-auto py-4 flex flex-col items-center justify-center gap-2 bg-background/50 backdrop-blur-md border-white/20 hover:bg-white/10"
        >
          <Link href="/dashboard/cliente/mensajes">
            <Icons.MessageSquare className="h-6 w-6 mb-1" />
            <span>Mensajes</span>
            {stats.mensajesNoLeidos > 0 && (
              <Badge className="absolute top-2 right-2 bg-primary">{stats.mensajesNoLeidos}</Badge>
            )}
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-auto py-4 flex flex-col items-center justify-center gap-2 bg-background/50 backdrop-blur-md border-white/20 hover:bg-white/10"
        >
          <Link href="/dashboard/cliente/configuracion">
            <Icons.Settings className="h-6 w-6 mb-1" />
            <span>Configuración</span>
          </Link>
        </Button>
      </div>

      {/* Estadísticas */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="bg-background/50 backdrop-blur-md border-white/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Icons.CheckCircle2 className="mr-2 h-5 w-5 text-green-500" />
              Proyectos Activos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.activos}</div>
            <p className="text-sm text-muted-foreground">En progreso actualmente</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur-md border-white/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Icons.CheckCircle2 className="mr-2 h-5 w-5 text-blue-500" />
              Proyectos Completados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.completados}</div>
            <p className="text-sm text-muted-foreground">Finalizados con éxito</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur-md border-white/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Icons.AlertCircle className="mr-2 h-5 w-5 text-yellow-500" />
              Proyectos Pendientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.pendientes}</div>
            <p className="text-sm text-muted-foreground">Esperando asignación</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur-md border-white/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Icons.MessageSquare className="mr-2 h-5 w-5 text-primary" />
              Mensajes Nuevos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.mensajesNoLeidos}</div>
            <p className="text-sm text-muted-foreground">Sin leer</p>
          </CardContent>
        </Card>
      </div>

      {/* Contenido principal */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Proyectos recientes */}
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-background/50 backdrop-blur-md border-white/20">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle>Proyectos Recientes</CardTitle>
                <Link href="/dashboard/cliente/proyectos">
                  <Button variant="ghost" size="sm">
                    Ver todos
                  </Button>
                </Link>
              </div>
              <CardDescription>Tus proyectos más recientes y su estado actual</CardDescription>
            </CardHeader>
            <CardContent>
              {proyectos.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No tienes proyectos actualmente.</p>
                  <p className="text-muted-foreground">¡Crea tu primer proyecto haciendo clic en "Nuevo Proyecto"!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {proyectos.slice(0, 3).map((proyecto) => (
                    <div key={proyecto.id} className="border border-white/10 rounded-lg p-4 bg-background/30">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-medium text-lg">{proyecto.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-1">{proyecto.description}</p>
                        </div>
                        <Badge
                          className={
                            proyecto.status === "completado"
                              ? "bg-green-500"
                              : proyecto.status === "en_progreso"
                                ? "bg-blue-500"
                                : proyecto.status === "en_revision"
                                  ? "bg-yellow-500"
                                  : "bg-muted"
                          }
                        >
                          {proyecto.status === "pendiente"
                            ? "Pendiente"
                            : proyecto.status === "en_progreso"
                              ? "En Progreso"
                              : proyecto.status === "completado"
                                ? "Completado"
                                : proyecto.status === "en_revision"
                                  ? "En Revisión"
                                  : proyecto.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                        <div className="flex items-center gap-1">
                          <Icons.Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>Entrega: {proyecto.deadline || "No definida"}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Icons.Clock className="h-4 w-4 text-muted-foreground" />
                          <span>Progreso: {proyecto.progress || 0}%</span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <Progress value={proyecto.progress || 0} className="h-2" />
                      </div>

                      {proyecto.designer && (
                        <div className="flex items-center gap-2 mb-3 border-t border-white/10 pt-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {proyecto.designer.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{proyecto.designer.name}</p>
                            <p className="text-xs text-muted-foreground">Diseñador asignado</p>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/dashboard/cliente/proyectos/${proyecto.id}`}>Ver detalles</Link>
                        </Button>
                        {proyecto.designer && (
                          <Button size="sm" asChild>
                            <Link href={`/dashboard/cliente/mensajes?project=${proyecto.id}`}>
                              <Icons.MessageSquare className="mr-2 h-4 w-4" />
                              Mensajes
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            {proyectos.length > 0 && (
              <CardFooter className="border-t border-white/10 pt-4">
                <Link href="/dashboard/cliente/proyectos" className="w-full">
                  <Button variant="outline" className="w-full">
                    Ver todos los proyectos
                  </Button>
                </Link>
              </CardFooter>
            )}
          </Card>

          {/* Gráfico de progreso */}
          <Card className="bg-background/50 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Icons.BarChart4 className="mr-2 h-5 w-5 text-primary" />
                Progreso de Proyectos
              </CardTitle>
              <CardDescription>Visualización del avance de tus proyectos activos</CardDescription>
            </CardHeader>
            <CardContent>
              {proyectos.filter((p) => p.status === "en_progreso").length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No tienes proyectos activos actualmente.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {proyectos
                    .filter((p) => p.status === "en_progreso")
                    .map((proyecto) => (
                      <div key={proyecto.id} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <p className="font-medium">{proyecto.title}</p>
                          <span className="text-sm">{proyecto.progress || 0}%</span>
                        </div>
                        <Progress value={proyecto.progress || 0} className="h-2" />
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar derecho */}
        <div className="space-y-6">
          {/* Actividad reciente */}
          <Card className="bg-background/50 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle>Actividad Reciente</CardTitle>
              <CardDescription>Últimas actualizaciones en tus proyectos</CardDescription>
            </CardHeader>
            <CardContent>
              {actividadReciente.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No hay actividad reciente.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {actividadReciente.map((actividad) => (
                    <div key={actividad.id} className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {actividad.usuarios
                            ? `${actividad.usuarios.first_name?.[0] || ""}${actividad.usuarios.last_name?.[0] || ""}`
                            : "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm">{actividad.descripcion}</p>
                        <p className="text-xs text-muted-foreground">{new Date(actividad.fecha).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Resumen de proyectos */}
          <Card className="bg-background/50 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle>Resumen de Proyectos</CardTitle>
              <CardDescription>Estado general de tus proyectos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Total de proyectos</span>
                  <span className="font-medium">{proyectos.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Presupuesto total</span>
                  <span className="font-medium">
                    ${proyectos.reduce((sum, p) => sum + (p.budget || 0), 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Tiempo promedio</span>
                  <span className="font-medium">14 días</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Satisfacción</span>
                  <span className="font-medium">98%</span>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/dashboard/cliente/estadisticas">Ver estadísticas detalladas</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
