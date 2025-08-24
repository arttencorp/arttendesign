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
import { projectsApi, applicationsApi } from "@/lib/api-service"
import * as Icons from "@/components/ui/icons"

export default function DisenadorDashboard() {
  const { user, logout } = useAuth()
  const [proyectos, setProyectos] = useState<any[]>([])
  const [propuestas, setPropuestas] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    activos: 0,
    completados: 0,
    propuestas: 0,
    mensajesNoLeidos: 0,
    tasaAprobacion: 0,
  })
  const router = useRouter()

  useEffect(() => {
    let isMounted = true

    async function cargarDatos() {
      if (!isMounted || !user) return

      try {
        setLoading(true)

        // Cargar proyectos asignados al diseñador usando el API service
        const proyectosResponse = await projectsApi.getAll()

        if (proyectosResponse.error) {
          console.error("Error al cargar proyectos:", proyectosResponse.error)
          return
        }

        // Filtrar proyectos del diseñador actual
        const proyectosDisenador = (proyectosResponse.data || [])
          .filter((p: any) => p.designer_id === user.id)
          .map((p: any) => ({
            ...p,
            progress: Math.floor(Math.random() * 100), // Simulación de progreso
            client: p.client || null,
          }))

        setProyectos(proyectosDisenador)

        // Cargar propuestas enviadas por el diseñador
        try {
          const propuestasResponse = await applicationsApi.getByProfessionalId(user.id)

          if (!propuestasResponse.error && propuestasResponse.data) {
            setPropuestas(propuestasResponse.data)
          }
        } catch (error) {
          console.log("Error al cargar propuestas:", error)
          setPropuestas([])
        }

        // Calcular estadísticas
        const activos = proyectosDisenador.filter((p) => p.status === "en_progreso").length
        const completados = proyectosDisenador.filter((p) => p.status === "completado").length

        // Contar propuestas
        const totalPropuestas = propuestas.length
        const propuestasAprobadas = propuestas.filter((p) => p.status === "approved").length

        // Calcular tasa de aprobación
        const tasaAprobacion = totalPropuestas > 0 ? Math.round((propuestasAprobadas / totalPropuestas) * 100) : 0

        // Contar mensajes no leídos (simulado)
        const mensajesNoLeidos = Math.floor(Math.random() * 5)

        setStats({
          activos,
          completados,
          propuestas: totalPropuestas,
          mensajesNoLeidos,
          tasaAprobacion,
        })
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
  }, [user, propuestas.length])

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
      {/* Encabezado con saludo */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Bienvenido, {user?.firstName || "Diseñador"}</h1>
          <p className="text-muted-foreground">Gestiona tus proyectos y propuestas de diseño</p>
        </div>
        <div className="flex gap-3">
          <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary/80">
            <Link href="/dashboard/disenador/propuestas">
              <Icons.Search className="mr-2 h-5 w-5" />
              Buscar Proyectos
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
          <Link href="/dashboard/disenador/propuestas">
            <Icons.Search className="h-6 w-6 mb-1" />
            <span>Buscar Proyectos</span>
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-auto py-4 flex flex-col items-center justify-center gap-2 bg-background/50 backdrop-blur-md border-white/20 hover:bg-white/10"
        >
          <Link href="/dashboard/disenador/proyectos">
            <Icons.FileText className="h-6 w-6 mb-1" />
            <span>Mis Proyectos</span>
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-auto py-4 flex flex-col items-center justify-center gap-2 bg-background/50 backdrop-blur-md border-white/20 hover:bg-white/10"
        >
          <Link href="/dashboard/disenador/mensajes">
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
          <Link href="/dashboard/disenador/configuracion">
            <Icons.Settings className="h-6 w-6 mb-1" />
            <span>Configuración</span>
          </Link>
        </Button>
      </div>

      {/* Estadísticas */}
      <div className="grid gap-6 md:grid-cols-5">
        <Card className="bg-background/50 backdrop-blur-md border-white/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Icons.CheckCircle className="mr-2 h-5 w-5 text-green-500" />
              Proyectos Activos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.activos}</div>
            <p className="text-sm text-muted-foreground">En progreso</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur-md border-white/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Icons.CheckCircle className="mr-2 h-5 w-5 text-blue-500" />
              Completados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.completados}</div>
            <p className="text-sm text-muted-foreground">Finalizados</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur-md border-white/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Icons.BriefcaseBusiness className="mr-2 h-5 w-5 text-yellow-500" />
              Propuestas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.propuestas}</div>
            <p className="text-sm text-muted-foreground">Enviadas</p>
          </CardContent>
        </Card>

        <Card className="bg-background/50 backdrop-blur-md border-white/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Icons.BarChart4 className="mr-2 h-5 w-5 text-purple-500" />
              Tasa Aprobación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.tasaAprobacion}%</div>
            <p className="text-sm text-muted-foreground">Propuestas aceptadas</p>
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
        {/* Proyectos actuales */}
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-background/50 backdrop-blur-md border-white/20">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle>Proyectos Actuales</CardTitle>
                <Link href="/dashboard/disenador/proyectos">
                  <Button variant="ghost" size="sm">
                    Ver todos
                  </Button>
                </Link>
              </div>
              <CardDescription>Proyectos en los que estás trabajando actualmente</CardDescription>
            </CardHeader>
            <CardContent>
              {proyectos.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No tienes proyectos asignados actualmente.</p>
                  <p className="text-muted-foreground">Explora propuestas disponibles para comenzar a trabajar.</p>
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

                      {proyecto.client && (
                        <div className="flex items-center gap-2 mb-3 border-t border-white/10 pt-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {proyecto.client.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{proyecto.client.name}</p>
                            <p className="text-xs text-muted-foreground">Cliente</p>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/dashboard/disenador/proyectos/${proyecto.id}`}>Ver detalles</Link>
                        </Button>
                        {proyecto.client && (
                          <Button size="sm" asChild>
                            <Link href={`/dashboard/disenador/mensajes?project=${proyecto.id}`}>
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
                <Link href="/dashboard/disenador/proyectos" className="w-full">
                  <Button variant="outline" className="w-full">
                    Ver todos los proyectos
                  </Button>
                </Link>
              </CardFooter>
            )}
          </Card>

          {/* Propuestas enviadas */}
          <Card className="bg-background/50 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Icons.BriefcaseBusiness className="mr-2 h-5 w-5 text-primary" />
                Propuestas Enviadas
              </CardTitle>
              <CardDescription>Estado de tus propuestas para proyectos</CardDescription>
            </CardHeader>
            <CardContent>
              {propuestas.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No has enviado propuestas aún.</p>
                  <p className="text-muted-foreground">Explora proyectos disponibles para enviar propuestas.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {propuestas.slice(0, 3).map((propuesta) => (
                    <div key={propuesta.id} className="border border-white/10 rounded-lg p-4 bg-background/30">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-medium text-lg">{propuesta.proyecto?.title || "Proyecto"}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {propuesta.proyecto?.description || "Sin descripción"}
                          </p>
                        </div>
                        <Badge
                          className={
                            propuesta.status === "approved"
                              ? "bg-green-500"
                              : propuesta.status === "pending"
                                ? "bg-yellow-500"
                                : "bg-red-500"
                          }
                        >
                          {propuesta.status === "approved"
                            ? "Aprobada"
                            : propuesta.status === "pending"
                              ? "Pendiente"
                              : "Rechazada"}
                        </Badge>
                      </div>

                      <div className="text-sm mb-3">
                        <p className="line-clamp-2 text-muted-foreground">{propuesta.message || "Sin mensaje"}</p>
                      </div>

                      {propuesta.proyecto?.client && (
                        <div className="flex items-center gap-2 mb-3 border-t border-white/10 pt-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {propuesta.proyecto.client.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{propuesta.proyecto.client.name}</p>
                            <p className="text-xs text-muted-foreground">Cliente</p>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-end">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/dashboard/disenador/propuestas/${propuesta.id}`}>Ver detalles</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar derecho */}
        <div className="space-y-6">
          {/* Métricas de rendimiento */}
          <Card className="bg-background/50 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle>Métricas de Rendimiento</CardTitle>
              <CardDescription>Tu desempeño como diseñador</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Tasa de Aprobación</span>
                  <span>{stats.tasaAprobacion}%</span>
                </div>
                <Progress value={stats.tasaAprobacion} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Proyectos Completados</span>
                  <span>{stats.completados}</span>
                </div>
                <Progress value={stats.completados * 10} max={100} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Proyectos Activos</span>
                  <span>{stats.activos}</span>
                </div>
                <Progress value={stats.activos * 20} max={100} className="h-2" />
              </div>

              <div className="pt-4 border-t border-white/10">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/dashboard/disenador/estadisticas">Ver estadísticas detalladas</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Resumen financiero */}
          <Card className="bg-background/50 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle>Resumen Financiero</CardTitle>
              <CardDescription>Ingresos y proyecciones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Ingresos del mes</span>
                <span className="font-medium">${(Math.random() * 5000 + 1000).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Proyección anual</span>
                <span className="font-medium">${(Math.random() * 50000 + 10000).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Proyectos facturados</span>
                <span className="font-medium">{stats.completados}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Pendiente de cobro</span>
                <span className="font-medium">${(Math.random() * 2000).toFixed(2)}</span>
              </div>
              <div className="pt-4 border-t border-white/10">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/dashboard/disenador/finanzas">Ver detalles financieros</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
