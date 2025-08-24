"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { supabase } from "@/lib/supabase"
import { migratePasswordsToHashed } from "@/lib/auth-service"
import { CheckCircle, AlertCircle, ArrowRight, RefreshCw, Database, Shield } from "lucide-react"

export function DataMigration() {
  const [migrationStatus, setMigrationStatus] = useState<"idle" | "migrating" | "success" | "error">("idle")
  const [progress, setProgress] = useState(0)
  const [results, setResults] = useState<{
    users: number
    projects: number
    applications: number
    messages: number
    passwordsMigrated: number
  }>({
    users: 0,
    projects: 0,
    applications: 0,
    messages: 0,
    passwordsMigrated: 0,
  })

  // Función para migrar datos de localStorage a Supabase
  const migrateData = async () => {
    setMigrationStatus("migrating")
    setProgress(0)

    try {
      // Obtener datos de localStorage
      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const projects = JSON.parse(localStorage.getItem("projects") || "[]")
      const applications = JSON.parse(localStorage.getItem("projectApplications") || "[]")
      const messages = JSON.parse(localStorage.getItem("messages") || "[]")

      // Migrar usuarios
      setProgress(10)
      let migratedUsers = 0

      for (const user of users) {
        // Verificar si el usuario ya existe
        const { data: existingUser } = await supabase.from("usuarios").select("id").eq("email", user.email).single()

        if (!existingUser) {
          // Insertar usuario
          const { error } = await supabase.from("usuarios").insert({
            id: user.id,
            email: user.email,
            first_name: user.firstName,
            last_name: user.lastName,
            password: user.password, // Se migrará a hash en un paso posterior
            role: user.role,
            specialty: user.specialty || null,
            portfolio: user.portfolio || null,
            company: user.company || null,
          })

          if (!error) {
            migratedUsers++
          }
        }
      }

      setProgress(40)

      // Migrar proyectos
      let migratedProjects = 0

      for (const project of projects) {
        // Verificar si el proyecto ya existe
        const { data: existingProject } = await supabase.from("proyectos").select("id").eq("id", project.id).single()

        if (!existingProject) {
          // Insertar proyecto
          const { error } = await supabase.from("proyectos").insert({
            id: project.id,
            title: project.title,
            description: project.description,
            client_id: project.clientId,
            designer_id: project.designerId || null,
            status: project.status || "pendiente",
            budget: project.budget || null,
            category: project.category || null,
            deadline: project.deadline || null,
            details: project.details || {},
          })

          if (!error) {
            migratedProjects++
          }
        }
      }

      setProgress(60)

      // Migrar solicitudes
      let migratedApplications = 0

      for (const application of applications) {
        // Verificar si la solicitud ya existe
        const { data: existingApplication } = await supabase
          .from("solicitudes")
          .select("id")
          .eq("id", application.id)
          .single()

        if (!existingApplication) {
          // Insertar solicitud
          const { error } = await supabase.from("solicitudes").insert({
            id: application.id,
            project_id: application.projectId,
            professional_id: application.professionalId,
            message: application.message || null,
            status: application.status || "pending",
          })

          if (!error) {
            migratedApplications++
          }
        }
      }

      setProgress(80)

      // Migrar mensajes
      let migratedMessages = 0

      for (const message of messages) {
        // Verificar si el mensaje ya existe
        const { data: existingMessage } = await supabase.from("mensajes").select("id").eq("id", message.id).single()

        if (!existingMessage) {
          // Insertar mensaje
          const { error } = await supabase.from("mensajes").insert({
            id: message.id,
            project_id: message.projectId,
            sender_id: message.senderId,
            content: message.content,
            read: message.read || false,
          })

          if (!error) {
            migratedMessages++
          }
        }
      }

      setProgress(90)

      // Migrar contraseñas a formato hasheado
      const passwordMigration = await migratePasswordsToHashed()

      setProgress(100)

      // Actualizar resultados
      setResults({
        users: migratedUsers,
        projects: migratedProjects,
        applications: migratedApplications,
        messages: migratedMessages,
        passwordsMigrated: passwordMigration.migrated,
      })

      setMigrationStatus("success")
    } catch (error) {
      console.error("Error durante la migración:", error)
      setMigrationStatus("error")
    }
  }

  return (
    <Tabs defaultValue="migration" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="migration">Migración de Datos</TabsTrigger>
        <TabsTrigger value="security">Seguridad</TabsTrigger>
      </TabsList>

      <TabsContent value="migration" className="mt-4">
        <Card className="bg-background/30 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle>Migración de Datos</CardTitle>
            <CardDescription>
              Migra los datos de localStorage a la base de datos Supabase. Este proceso puede tardar unos minutos.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {migrationStatus === "idle" && (
              <Alert>
                <Database className="h-4 w-4" />
                <AlertTitle>Preparado para migrar</AlertTitle>
                <AlertDescription>
                  Este proceso migrará todos los datos de localStorage a Supabase. Asegúrate de tener una copia de
                  seguridad antes de continuar.
                </AlertDescription>
              </Alert>
            )}

            {migrationStatus === "migrating" && (
              <div className="space-y-4">
                <Alert>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <AlertTitle>Migrando datos...</AlertTitle>
                  <AlertDescription>
                    Por favor, no cierres esta ventana hasta que el proceso haya finalizado.
                  </AlertDescription>
                </Alert>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progreso</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              </div>
            )}

            {migrationStatus === "success" && (
              <Alert className="bg-green-500/10 border-green-500/20">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <AlertTitle>Migración completada</AlertTitle>
                <AlertDescription>Los datos se han migrado correctamente a Supabase.</AlertDescription>
              </Alert>
            )}

            {migrationStatus === "error" && (
              <Alert className="bg-red-500/10 border-red-500/20">
                <AlertCircle className="h-4 w-4 text-red-500" />
                <AlertTitle>Error en la migración</AlertTitle>
                <AlertDescription>
                  Ha ocurrido un error durante la migración. Por favor, intenta de nuevo o contacta con soporte.
                </AlertDescription>
              </Alert>
            )}

            {migrationStatus === "success" && (
              <div className="mt-4 space-y-4">
                <h3 className="text-lg font-medium">Resultados de la migración</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-background/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Usuarios</p>
                    <p className="text-2xl font-bold">{results.users}</p>
                  </div>
                  <div className="bg-background/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Proyectos</p>
                    <p className="text-2xl font-bold">{results.projects}</p>
                  </div>
                  <div className="bg-background/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Solicitudes</p>
                    <p className="text-2xl font-bold">{results.applications}</p>
                  </div>
                  <div className="bg-background/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Mensajes</p>
                    <p className="text-2xl font-bold">{results.messages}</p>
                  </div>
                  <div className="bg-background/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Contraseñas Hasheadas</p>
                    <p className="text-2xl font-bold">{results.passwordsMigrated}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={migrateData} disabled={migrationStatus === "migrating"} className="w-full">
              {migrationStatus === "migrating" ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Migrando...
                </>
              ) : migrationStatus === "success" ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Migrar de nuevo
                </>
              ) : (
                <>
                  <ArrowRight className="mr-2 h-4 w-4" />
                  Iniciar Migración
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </TabsContent>

      <TabsContent value="security" className="mt-4">
        <Card className="bg-background/30 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle>Seguridad de Contraseñas</CardTitle>
            <CardDescription>Gestiona la seguridad de las contraseñas en la base de datos.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <Shield className="h-4 w-4" />
              <AlertTitle>Encriptación de contraseñas</AlertTitle>
              <AlertDescription>
                Las contraseñas se almacenan utilizando bcrypt, un algoritmo de hash seguro. Puedes migrar las
                contraseñas existentes a formato hasheado.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div className="bg-background/50 p-4 rounded-lg">
                <h3 className="font-medium mb-2">Estado de seguridad</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-green-500/10 text-green-500 hover:bg-green-500/20">
                    Bcrypt activado
                  </Badge>
                  <Badge variant="outline" className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20">
                    10 rondas de salt
                  </Badge>
                </div>
              </div>

              <div className="bg-background/50 p-4 rounded-lg">
                <h3 className="font-medium mb-2">Migración de contraseñas</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Si tienes contraseñas en texto plano en la base de datos, puedes migrarlas a formato hasheado con
                  bcrypt.
                </p>
                <Button
                  onClick={async () => {
                    const result = await migratePasswordsToHashed()
                    if (result.success) {
                      setResults((prev) => ({
                        ...prev,
                        passwordsMigrated: result.migrated,
                      }))
                      setMigrationStatus("success")
                    } else {
                      setMigrationStatus("error")
                    }
                  }}
                >
                  <Shield className="mr-2 h-4 w-4" />
                  Migrar contraseñas a bcrypt
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
