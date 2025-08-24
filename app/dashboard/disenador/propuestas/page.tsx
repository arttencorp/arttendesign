"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import ProfessionalDashboardLayout from "@/components/layouts/designer-dashboard-layout"
import { useToast } from "@/hooks/use-toast"
import { projectsApi, applicationsApi } from "@/lib/api-service"
import { Calendar, Clock, DollarSign, Eye, Filter, Search, Tag, CheckCircle, Loader2 } from "@/components/ui/icons"

export default function AvailableProjects() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [budgetFilter, setBudgetFilter] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [projects, setProjects] = useState<any[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Cargar proyectos disponibles
  useEffect(() => {
    async function loadProjects() {
      if (!user) return

      try {
        setLoading(true)

        // Cargar proyectos disponibles
        const { data: availableProjects, error: projectsError } = await projectsApi.getAll()

        if (projectsError) {
          console.error("Error loading available projects:", projectsError)
          return
        }

        // Filtrar proyectos pendientes sin diseñador asignado
        const pendingProjects = (availableProjects || []).filter(
          (project) => project.status === "pendiente" && !project.designer_id,
        )

        // Formatear proyectos
        const formattedProjects = pendingProjects.map((project) => ({
          id: project.id,
          title: project.title,
          description: project.description,
          status: project.status,
          date: new Date(project.created_at).toLocaleDateString(),
          deadline: project.deadline || "No definida",
          budget: project.budget || "No definido",
          category: project.category || "General",
          client: project.client
            ? {
                id: project.client.id,
                name: `${project.client.first_name} ${project.client.last_name}`,
              }
            : null,
        }))

        setProjects(formattedProjects)

        // Cargar solicitudes del profesional
        if (user.id) {
          const { data: userApplications, error: applicationsError } = await applicationsApi.getByProfessionalId(
            user.id,
          )

          if (applicationsError) {
            console.error("Error loading applications:", applicationsError)
            return
          }

          setApplications(userApplications || [])
        }

        // Mostrar notificación si hay nuevos proyectos
        if (formattedProjects.length > 0) {
          toast({
            title: "Proyectos disponibles",
            description: `Hay ${formattedProjects.length} proyectos disponibles para solicitar.`,
            duration: 5000,
          })
        }
      } catch (error) {
        console.error("Error in loadProjects:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [user, toast])

  // Verificar si el profesional ya ha solicitado un proyecto
  const hasApplied = (projectId: string) => {
    return applications.some((app) => app.project_id.toString() === projectId.toString())
  }

  // Obtener el estado de la aplicación
  const getApplicationStatus = (projectId: string) => {
    const application = applications.find((app) => app.project_id.toString() === projectId.toString())
    return application ? application.status : null
  }

  // Filtrar proyectos según búsqueda y filtros
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = categoryFilter === "all" || project.category === categoryFilter

    const matchesBudget =
      budgetFilter === "all" ||
      (budgetFilter === "high" && Number.parseInt(project.budget.replace(/[^\d]/g, "")) >= 5000) ||
      (budgetFilter === "medium" &&
        Number.parseInt(project.budget.replace(/[^\d]/g, "")) >= 1000 &&
        Number.parseInt(project.budget.replace(/[^\d]/g, "")) < 5000) ||
      (budgetFilter === "low" && Number.parseInt(project.budget.replace(/[^\d]/g, "")) < 1000)

    return matchesSearch && matchesCategory && matchesBudget
  })

  // Obtener categorías únicas para el filtro
  const categories = Array.from(new Set(projects.map((project) => project.category).filter(Boolean)))

  return (
    <ProfessionalDashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold">Proyectos Disponibles</h1>
            <p className="text-muted-foreground">Explora proyectos publicados por clientes y solicita participar</p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Input
                placeholder="Buscar proyectos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background/50 backdrop-blur-sm"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-40 bg-background/50 backdrop-blur-sm">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={budgetFilter} onValueChange={setBudgetFilter}>
              <SelectTrigger className="w-full md:w-40 bg-background/50 backdrop-blur-sm">
                <DollarSign className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Presupuesto" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los presupuestos</SelectItem>
                <SelectItem value="high">Alto ({">"}$5000)</SelectItem>
                <SelectItem value="medium">Medio ($1000-$5000)</SelectItem>
                <SelectItem value="low">Bajo ({"<"}$1000)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs defaultValue="grid" className="w-full">
          <div className="flex justify-end mb-4">
            <TabsList>
              <TabsTrigger value="grid">Cuadrícula</TabsTrigger>
              <TabsTrigger value="list">Lista</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="grid" className="mt-0">
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No hay proyectos disponibles en este momento</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => {
                  const applicationStatus = getApplicationStatus(project.id)
                  const isApproved = applicationStatus === "approved"
                  const isPending = applicationStatus === "pending"
                  const isRejected = applicationStatus === "rejected"

                  return (
                    <Card
                      key={project.id}
                      className="bg-background/30 backdrop-blur-md border-white/20 transition-all duration-300 hover:shadow-lg hover:border-primary/30"
                    >
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <Badge className="bg-yellow-500">Nuevo</Badge>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{project.date}</span>
                          </div>
                        </div>
                        <CardTitle className="mt-2">{project.title}</CardTitle>
                        <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                            <span>{project.budget}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span>Entrega: {project.deadline}</span>
                          </div>
                          <div className="flex items-center gap-1 col-span-2">
                            <Tag className="h-4 w-4 text-muted-foreground" />
                            <span>{project.category}</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-between">
                        <Button variant={hasApplied(project.id) ? "secondary" : "outline"} size="sm" asChild>
                          <Link href={`/dashboard/disenador/propuestas/${project.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver detalles
                          </Link>
                        </Button>

                        {isApproved ? (
                          <Button variant="default" size="sm" className="bg-green-600">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Aprobado
                          </Button>
                        ) : isPending ? (
                          <Button variant="secondary" size="sm" disabled>
                            Solicitud enviada
                          </Button>
                        ) : isRejected ? (
                          <Button variant="destructive" size="sm" disabled>
                            Rechazado
                          </Button>
                        ) : (
                          <Button variant="default" size="sm" asChild>
                            <Link href={`/dashboard/disenador/propuestas/${project.id}`}>Solicitar ahora</Link>
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  )
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="list" className="mt-0">
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No hay proyectos disponibles en este momento</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProjects.map((project) => {
                  const applicationStatus = getApplicationStatus(project.id)
                  const isApproved = applicationStatus === "approved"
                  const isPending = applicationStatus === "pending"
                  const isRejected = applicationStatus === "rejected"

                  return (
                    <Card
                      key={project.id}
                      className="bg-background/30 backdrop-blur-md border-white/20 transition-all duration-300 hover:shadow-lg hover:border-primary/30"
                    >
                      <CardHeader className="pb-2">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge className="bg-yellow-500">Nuevo</Badge>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>{project.date}</span>
                              </div>
                            </div>
                            <CardTitle>{project.title}</CardTitle>
                            <CardDescription className="mt-1">{project.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Presupuesto</p>
                            <p className="font-medium">{project.budget}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Fecha de publicación</p>
                            <p className="font-medium">{project.date}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Fecha de entrega</p>
                            <p className="font-medium">{project.deadline}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Categoría</p>
                            <p className="font-medium">{project.category}</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-end gap-2">
                        <Button variant="outline" asChild>
                          <Link href={`/dashboard/disenador/propuestas/${project.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver detalles
                          </Link>
                        </Button>

                        {isApproved ? (
                          <Button variant="default" className="bg-green-600">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Aprobado
                          </Button>
                        ) : isPending ? (
                          <Button variant="secondary" disabled>
                            Solicitud enviada
                          </Button>
                        ) : isRejected ? (
                          <Button variant="destructive" disabled>
                            Rechazado
                          </Button>
                        ) : (
                          <Button variant="default" asChild>
                            <Link href={`/dashboard/disenador/propuestas/${project.id}`}>Solicitar ahora</Link>
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  )
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </ProfessionalDashboardLayout>
  )
}
