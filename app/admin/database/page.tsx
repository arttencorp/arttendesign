"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { DataMigration } from "@/components/data-migration"
import RouteGuard from "@/components/route-guard"
import { Database, Server, Shield, Users, FileText, MessageSquare } from "lucide-react"
import { supabase } from "@/lib/supabase"

export default function DatabasePage() {
  const [dbStats, setDbStats] = useState({
    users: null as number | null,
    projects: null as number | null,
    applications: null as number | null,
    messages: null as number | null,
  })
  const [isLoading, setIsLoading] = useState(true)

  // Cargar estadísticas de la base de datos
  const loadStats = async () => {
    setIsLoading(true)

    try {
      // Contar usuarios
      const { count: usersCount } = await supabase.from("usuarios").select("*", { count: "exact", head: true })

      // Contar proyectos
      const { count: projectsCount } = await supabase.from("proyectos").select("*", { count: "exact", head: true })

      // Contar solicitudes
      const { count: applicationsCount } = await supabase
        .from("solicitudes")
        .select("*", { count: "exact", head: true })

      // Contar mensajes
      const { count: messagesCount } = await supabase.from("mensajes").select("*", { count: "exact", head: true })

      setDbStats({
        users: usersCount,
        projects: projectsCount,
        applications: applicationsCount,
        messages: messagesCount,
      })
    } catch (error) {
      console.error("Error al cargar estadísticas:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Cargar estadísticas al montar el componente
  useState(() => {
    loadStats()
  })

  return (
    <RouteGuard allowedRoles={["admin"]}>
      <div className="container py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Base de Datos</h1>
          <p className="text-muted-foreground">
            Gestiona la base de datos de la aplicación y realiza migraciones de datos.
          </p>
        </div>

        <div className="grid gap-6">
          <Card className="bg-background/30 backdrop-blur-md border-white/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Estado de la Base de Datos</CardTitle>
                  <CardDescription>Información sobre la conexión y estado de Supabase</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={loadStats}>
                  Actualizar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-background/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-4">
                    <Server className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Conexión</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Estado</span>
                      <Badge variant="outline" className="bg-green-500/10 text-green-500">
                        Conectado
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Proveedor</span>
                      <span className="text-sm">Supabase</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Región</span>
                      <span className="text-sm">EU West</span>
                    </div>
                  </div>
                </div>

                <div className="bg-background/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-4">
                    <Shield className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Seguridad</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Encriptación</span>
                      <Badge variant="outline" className="bg-green-500/10 text-green-500">
                        Activa
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Contraseñas</span>
                      <Badge variant="outline" className="bg-blue-500/10 text-blue-500">
                        Bcrypt
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">RLS</span>
                      <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500">
                        Pendiente
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-4 mt-6">
                <div className="bg-background/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Usuarios</h3>
                  </div>
                  {isLoading ? (
                    <Skeleton className="h-8 w-16" />
                  ) : (
                    <p className="text-2xl font-bold">{dbStats.users || 0}</p>
                  )}
                </div>

                <div className="bg-background/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Proyectos</h3>
                  </div>
                  {isLoading ? (
                    <Skeleton className="h-8 w-16" />
                  ) : (
                    <p className="text-2xl font-bold">{dbStats.projects || 0}</p>
                  )}
                </div>

                <div className="bg-background/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Database className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Solicitudes</h3>
                  </div>
                  {isLoading ? (
                    <Skeleton className="h-8 w-16" />
                  ) : (
                    <p className="text-2xl font-bold">{dbStats.applications || 0}</p>
                  )}
                </div>

                <div className="bg-background/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Mensajes</h3>
                  </div>
                  {isLoading ? (
                    <Skeleton className="h-8 w-16" />
                  ) : (
                    <p className="text-2xl font-bold">{dbStats.messages || 0}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <DataMigration />
        </div>
      </div>
    </RouteGuard>
  )
}
