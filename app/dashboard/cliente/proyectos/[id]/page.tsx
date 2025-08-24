"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, DollarSign, ArrowLeft, Tag, X, MessageSquare, Star, Download, Edit } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import ClientDashboardLayout from "@/components/layouts/client-dashboard-layout"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import { ProjectActions } from "@/components/project-actions"

export default function ProjectDetails() {
  const { id } = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [project, setProject] = useState<any>(null)
  const [applications, setApplications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("details")

  useEffect(() => {
    async function loadProjectDetails() {
      if (!user) return

      try {
        setLoading(true)

        // Cargar detalles del proyecto
        const { data: projectData, error: projectError } = await supabase
          .from("proyectos")
          .select(`
            *,
            designer:designer_id (
              id,
              first_name,
              last_name,
              email,
              specialty
            )
          `)
          .eq("id", id)
          .single()

        if (projectError) {
          console.error("Error loading project:", projectError)
          toast({
            title: "Error",
            description: "No se pudo cargar el proyecto",
            variant: "destructive",
          })
          router.push("/dashboard/cliente/proyectos")
          return
        }

        // Verificar que el proyecto pertenezca al cliente actual
        if (projectData.client_id !== user.id) {
          toast({
            title: "Acceso denegado",
            description: "No tienes permiso para ver este proyecto.",
            variant: "destructive",
          })
          router.push("/dashboard/cliente/proyectos")
          return
        }

        setProject({
          ...projectData,
          date: new Date(projectData.created_at).toLocaleDateString(),
          designer: projectData.designer
            ? {
                id: projectData.designer.id,
                name: `${projectData.designer.first_name} ${projectData.designer.last_name}`,
                specialty: projectData.designer.specialty || "Diseñador",
                avatar: "/placeholder.svg",
              }
            : null,
        })

        // Cargar solicitudes para este proyecto
        const { data: applicationsData, error: applicationsError } = await supabase
          .from("solicitudes")
          .select(`
            *,
            professional:professional_id (
              id,
              first_name,
              last_name,
              email,
              specialty
            )
          `)
          .eq("project_id", id)
          .order("created_at", { ascending: false })

        if (applicationsError) {
          console.error("Error loading applications:", applicationsError)
        } else {
          // Formatear solicitudes
          const formattedApplications = applicationsData.map((app) => ({
            id: app.id,
            professionalId: app.professional_id,
            professionalName: app.professional
              ? `${app.professional.first_name} ${app.professional.last_name}`
              : "Profesional",
            professionalSpecialty: app.professional?.specialty || "Diseñador",
            message: app.message,
            status: app.status,
            date: new Date(app.created_at).toLocaleDateString(),
            projectId: app.project_id,
          }))

          setApplications(formattedApplications)
        }
      } catch (error) {
        console.error("Error in loadProjectDetails:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProjectDetails()
  }, [id, router, toast, user])

  // Manejar cambio de estado del proyecto
  const handleStatusChange = async () => {
    // Recargar los datos del proyecto
    const { data: updatedProject } = await supabase
      .from("proyectos")
      .select(`
        *,
        designer:designer_id (
          id,
          first_name,
          last_name,
          email,
          specialty
        )
      `)
      .eq("id", id)
      .single()

    if (updatedProject) {
      setProject({
        ...updatedProject,
        date: new Date(updatedProject.created_at).toLocaleDateString(),
        designer: updatedProject.designer
          ? {
              id: updatedProject.designer.id,
              name: `${updatedProject.designer.first_name} ${updatedProject.designer.last_name}`,
              specialty: updatedProject.designer.specialty || "Diseñador",
              avatar: "/placeholder.svg",
            }
          : null,
      })
    }

    // Recargar solicitudes
    const { data: updatedApplications } = await supabase
      .from("solicitudes")
      .select(`
        *,
        professional:professional_id (
          id,
          first_name,
          last_name,
          email,
          specialty
        )
      `)
      .eq("project_id", id)
      .order("created_at", { ascending: false })

    if (updatedApplications) {
      const formattedApplications = updatedApplications.map((app) => ({
        id: app.id,
        professionalId: app.professional_id,
        professionalName: app.professional
          ? `${app.professional.first_name} ${app.professional.last_name}`
          : "Profesional",
        professionalSpecialty: app.professional?.specialty || "Diseñador",
        message: app.message,
        status: app.status,
        date: new Date(app.created_at).toLocaleDateString(),
        projectId: app.project_id,
      }))

      setApplications(formattedApplications)
    }
  }

  if (loading) {
    return (
      <ClientDashboardLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
        </div>
      </ClientDashboardLayout>
    )
  }

  if (!project) {
    return (
      <ClientDashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Proyecto no encontrado</p>
          <Button variant="outline" className="mt-4" onClick={() => router.push("/dashboard/cliente/proyectos")}>
            Volver a proyectos
          </Button>
        </div>
      </ClientDashboardLayout>
    )
  }

  const pendingApplications = applications.filter((app) => app.status === "pending" || !app.status)

  return (
    <ClientDashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver
          </Button>

          {!project.designer && (
            <div className="flex items-center gap-2">
              <Button variant="outline" asChild>
                <Link href={`/dashboard/cliente/proyectos/${id}/editar`}>
                  <Edit className="mr-2 h-4 w-4" />
                  Editar proyecto
                </Link>
              </Button>
              <Button variant="destructive">
                <X className="mr-2 h-4 w-4" />
                Cancelar proyecto
              </Button>
            </div>
          )}
        </div>

        <Card className="bg-background/30 backdrop-blur-md border-white/20">
          <CardHeader>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    className={
                      project.status === "completado"
                        ? "bg-green-500"
                        : project.status === "en_progreso"
                          ? "bg-blue-500"
                          : "bg-yellow-500"
                    }
                  >
                    {project.status === "pendiente"
                      ? "Pendiente"
                      : project.status === "en_progreso"
                        ? "En progreso"
                        : "Completado"}
                  </Badge>
                  <Badge variant="outline" className="bg-primary/10">
                    {project.category}
                  </Badge>
                </div>
                <CardTitle className="text-2xl">{project.title}</CardTitle>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Publicado: {project.date}</span>
              </div>
            </div>
          </CardHeader>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <CardContent className="pb-0">
              <TabsList className="w-full md:w-auto">
                <TabsTrigger value="details">Detalles</TabsTrigger>
                <TabsTrigger value="professionals" className="relative">
                  Profesionales interesados
                  {pendingApplications.length > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-[10px] flex items-center justify-center">
                      {pendingApplications.length}
                    </span>
                  )}
                </TabsTrigger>
                {project.designer && <TabsTrigger value="files">Archivos</TabsTrigger>}
              </TabsList>
            </CardContent>

            <TabsContent value="details" className="mt-0">
              <CardContent className="space-y-6 pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-muted/20 p-4 rounded-lg flex flex-col items-center justify-center">
                    <DollarSign className="h-8 w-8 text-primary mb-2" />
                    <p className="text-sm text-muted-foreground">Presupuesto</p>
                    <p className="text-xl font-semibold">{project.budget}</p>
                  </div>
                  <div className="bg-muted/20 p-4 rounded-lg flex flex-col items-center justify-center">
                    <Clock className="h-8 w-8 text-primary mb-2" />
                    <p className="text-sm text-muted-foreground">Tiempo de entrega</p>
                    <p className="text-xl font-semibold">{project.deadline}</p>
                  </div>
                  <div className="bg-muted/20 p-4 rounded-lg flex flex-col items-center justify-center">
                    <Tag className="h-8 w-8 text-primary mb-2" />
                    <p className="text-sm text-muted-foreground">Categoría</p>
                    <p className="text-xl font-semibold">{project.category}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Descripción del proyecto</h3>
                  <div className="bg-muted/10 p-4 rounded-lg">
                    <p className="whitespace-pre-line">{project.description}</p>
                  </div>
                </div>

                {project.details?.additionalDetails && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Detalles adicionales</h3>
                    <div className="bg-muted/10 p-4 rounded-lg">
                      <p className="whitespace-pre-line">{project.details.additionalDetails}</p>
                    </div>
                  </div>
                )}

                {project.designer && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Profesional asignado</h3>
                      <div className="bg-muted/10 p-4 rounded-lg">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-16 w-16">
                            <AvatarImage src={project.designer.avatar} alt={project.designer.name} />
                            <AvatarFallback>{project.designer.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="text-lg font-medium">{project.designer.name}</h4>
                            <p className="text-muted-foreground">{project.designer.specialty}</p>
                            <div className="flex items-center mt-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                              <Star className="h-4 w-4 text-yellow-500" />
                              <span className="ml-2 text-sm">4.0</span>
                            </div>
                          </div>
                          <div className="ml-auto">
                            <Button asChild>
                              <Link href={`/dashboard/cliente/mensajes?project=${project.id}`}>
                                <MessageSquare className="mr-2 h-4 w-4" />
                                Enviar mensaje
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </TabsContent>

            <TabsContent value="professionals" className="mt-0">
              <CardContent className="pt-6">
                {project.designer ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Ya has seleccionado un profesional para este proyecto.</p>
                  </div>
                ) : applications.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Aún no hay profesionales interesados en tu proyecto.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold mb-4">Profesionales interesados ({applications.length})</h3>

                    {applications.map((application) => (
                      <Card
                        key={application.id}
                        className="bg-background/50 backdrop-blur-sm border-white/10 transition-all duration-300 hover:border-primary/20"
                      >
                        <CardContent className="p-4">
                          <div className="flex flex-col md:flex-row gap-4">
                            <Avatar className="h-16 w-16">
                              <AvatarImage src="/placeholder.svg" alt={application.professionalName} />
                              <AvatarFallback>{application.professionalName.charAt(0)}</AvatarFallback>
                            </Avatar>

                            <div className="flex-1">
                              <div className="flex flex-col md:flex-row justify-between">
                                <div>
                                  <h4 className="text-lg font-medium">{application.professionalName}</h4>
                                  <p className="text-muted-foreground">{application.professionalSpecialty}</p>
                                  <div className="flex items-center mt-1">
                                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                    <Star className="h-4 w-4 text-yellow-500" />
                                    <span className="ml-2 text-sm">4.0</span>
                                  </div>
                                </div>

                                <div className="mt-4 md:mt-0">
                                  <Badge className="mb-2">{application.date}</Badge>
                                </div>
                              </div>

                              <div className="mt-4">
                                <p className="text-sm font-medium mb-1">Mensaje del profesional:</p>
                                <div className="bg-muted/20 p-3 rounded-lg">
                                  <p className="text-sm">{application.message}</p>
                                </div>
                              </div>

                              <div className="mt-4 flex justify-end">
                                <ProjectActions
                                  projectId={project.id}
                                  clientId={user?.id}
                                  designerId={project.designer?.id}
                                  applicationId={application.id}
                                  status={project.status}
                                  onStatusChange={handleStatusChange}
                                />
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </TabsContent>

            {project.designer && (
              <TabsContent value="files" className="mt-0">
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No hay archivos disponibles para este proyecto.</p>
                    <Button variant="outline" className="mt-4">
                      <Download className="mr-2 h-4 w-4" />
                      Descargar todos los archivos
                    </Button>
                  </div>
                </CardContent>
              </TabsContent>
            )}
          </Tabs>

          <CardFooter>
            {!project.designer && pendingApplications.length > 0 && (
              <Button className="w-full" onClick={() => setActiveTab("professionals")}>
                Ver profesionales interesados ({pendingApplications.length})
              </Button>
            )}

            {project.designer && (
              <div className="w-full flex flex-col md:flex-row gap-4">
                <Button className="w-full md:w-auto" asChild>
                  <Link href={`/dashboard/cliente/mensajes?project=${project.id}`}>
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Contactar al profesional
                  </Link>
                </Button>
                <Button variant="outline" className="w-full md:w-auto">
                  Ver progreso del proyecto
                </Button>
              </div>
            )}
          </CardFooter>
        </Card>
      </div>
    </ClientDashboardLayout>
  )
}
