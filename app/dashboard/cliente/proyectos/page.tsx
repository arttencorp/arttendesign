"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Eye, MessageSquare, Clock, Calendar, DollarSign, Tag, Filter, Plus, Search, Loader2 } from "lucide-react"
import ClientDashboardLayout from "@/components/layouts/client-dashboard-layout"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { supabase } from "@/lib/supabase"
import { Progress } from "@/components/ui/progress"

export default function ClientProjects() {
  const { user } = useAuth()
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState<string[]>([])

  // Cargar proyectos del cliente desde Supabase
  useEffect(() => {
    async function loadProjects() {
      if (!user) return

      try {
        setLoading(true)

        const { data, error } = await supabase
          .from("proyectos")
          .select(`
            id, 
            title,
            description, 
            status, 
            created_at,
            deadline,
            budget,
            category,
            designer_id,
            usuarios:designer_id (
              id,
              first_name,
              last_name
            )
          `)
          .eq("client_id", user.id)
          .order("created_at", { ascending: false })

        if (error) {
          console.error("Error loading projects:", error)
          return
        }

        // Formatear proyectos
        const formattedProjects = data.map((project) => ({
          id: project.id,
          title: project.title,
          description: project.description,
          status: project.status,
          date: new Date(project.created_at).toLocaleDateString(),
          deadline: project.deadline || "No definida",
          budget: project.budget || "No definido",
          category: project.category || "General",
          // Calcular progreso basado en el estado en lugar de usar una columna
          progress:
            project.status === "completado"
              ? 100
              : project.status === "en_progreso"
                ? 50
                : project.status === "en_revision"
                  ? 75
                  : 0,
          designer: project.usuarios
            ? {
                id: project.usuarios.id,
                name: `${project.usuarios.first_name} ${project.usuarios.last_name}`,
                avatar: "/placeholder.svg", // Usar placeholder por defecto
              }
            : null,
          unreadMessages: 0, // Esto se podría cargar desde la base de datos
        }))

        setProjects(formattedProjects)

        // Extraer categorías únicas
        const uniqueCategories = Array.from(new Set(formattedProjects.map((p) => p.category)))
        setCategories(uniqueCategories)

        // Cargar conteo de mensajes no leídos para cada proyecto
        if (user) {
          for (const project of formattedProjects) {
            if (project.designer) {
              const { count } = await supabase
                .from("mensajes")
                .select("*", { count: "exact" })
                .eq("project_id", project.id)
                .eq("recipient_id", user.id)
                .eq("read", false)

              project.unreadMessages = count || 0
            }
          }
          setProjects([...formattedProjects])
        }
      } catch (error) {
        console.error("Error in loadProjects:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [user])

  // Filtrar proyectos según búsqueda y filtros
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || project.status === statusFilter
    const matchesCategory = categoryFilter === "all" || project.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  return (
    <ClientDashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold">Mis Proyectos</h1>
            <p className="text-muted-foreground">Gestiona tus proyectos de diseño</p>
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
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-40 bg-background/50 backdrop-blur-sm">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="en_progreso">En progreso</SelectItem>
                <SelectItem value="completado">Completados</SelectItem>
                <SelectItem value="pendiente">Pendientes</SelectItem>
                <SelectItem value="en_revision">En revisión</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-40 bg-background/50 backdrop-blur-sm">
                <Tag className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button asChild>
              <Link href="/dashboard/cliente/nuevo-proyecto">
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Proyecto
              </Link>
            </Button>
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
                <p className="text-muted-foreground">No se encontraron proyectos</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <Card
                    key={project.id}
                    className="bg-background/30 backdrop-blur-md border-white/20 transition-all duration-300 hover:shadow-lg hover:border-primary/30"
                  >
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <Badge
                          className={
                            project.status === "completado"
                              ? "bg-green-500"
                              : project.status === "en_progreso"
                                ? "bg-blue-500"
                                : project.status === "en_revision"
                                  ? "bg-yellow-500"
                                  : "bg-muted"
                          }
                        >
                          {project.status === "pendiente"
                            ? "Pendiente"
                            : project.status === "en_progreso"
                              ? "En Progreso"
                              : project.status === "completado"
                                ? "Completado"
                                : project.status === "en_revision"
                                  ? "En Revisión"
                                  : project.status}
                        </Badge>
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

                      <div className="mt-3 mb-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progreso</span>
                          <span>{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>

                      <div className="mt-4 pt-4 border-t border-border/50">
                        {project.designer ? (
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={project.designer.avatar} alt={project.designer.name} />
                                <AvatarFallback>{project.designer.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <span className="text-sm">{project.designer.name}</span>
                            </div>
                            {project.unreadMessages > 0 && (
                              <Badge variant="outline" className="bg-primary/10 text-primary">
                                <MessageSquare className="h-3 w-3 mr-1" />
                                {project.unreadMessages}
                              </Badge>
                            )}
                          </div>
                        ) : (
                          <div className="text-sm text-muted-foreground italic">Sin diseñador asignado</div>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/cliente/proyectos/${project.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          Ver detalles
                        </Link>
                      </Button>
                      {project.designer && (
                        <Button size="sm" asChild>
                          <Link href={`/dashboard/cliente/mensajes?project=${project.id}`}>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Mensajes
                          </Link>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                ))}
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
                <p className="text-muted-foreground">No se encontraron proyectos</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProjects.map((project) => (
                  <Card
                    key={project.id}
                    className="bg-background/30 backdrop-blur-md border-white/20 transition-all duration-300 hover:shadow-lg hover:border-primary/30"
                  >
                    <CardHeader className="pb-2">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <CardTitle>{project.title}</CardTitle>
                          <CardDescription className="mt-1">{project.description}</CardDescription>
                        </div>
                        <Badge
                          className={
                            project.status === "completado"
                              ? "bg-green-500 w-fit"
                              : project.status === "en_progreso"
                                ? "bg-blue-500 w-fit"
                                : project.status === "en_revision"
                                  ? "bg-yellow-500 w-fit"
                                  : "bg-muted w-fit"
                          }
                        >
                          {project.status === "pendiente"
                            ? "Pendiente"
                            : project.status === "en_progreso"
                              ? "En Progreso"
                              : project.status === "completado"
                                ? "Completado"
                                : project.status === "en_revision"
                                  ? "En Revisión"
                                  : project.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Presupuesto</p>
                          <p className="font-medium">{project.budget}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Fecha de inicio</p>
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

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progreso</span>
                          <span>{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>

                      <div className="mt-4 pt-4 border-t border-border/50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {project.designer ? (
                              <>
                                <Avatar className="h-8 w-8">
                                  <AvatarImage src={project.designer.avatar} alt={project.designer.name} />
                                  <AvatarFallback>{project.designer.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span>{project.designer.name}</span>
                              </>
                            ) : (
                              <span className="text-muted-foreground italic">Sin diseñador asignado</span>
                            )}
                          </div>
                          {project.unreadMessages > 0 && (
                            <Badge variant="outline" className="bg-primary/10 text-primary">
                              <MessageSquare className="h-3 w-3 mr-1" />
                              {project.unreadMessages} mensajes sin leer
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                      <Button variant="outline" asChild>
                        <Link href={`/dashboard/cliente/proyectos/${project.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          Ver detalles
                        </Link>
                      </Button>
                      {project.designer && (
                        <Button asChild>
                          <Link href={`/dashboard/cliente/mensajes?project=${project.id}`}>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Mensajes
                          </Link>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </ClientDashboardLayout>
  )
}
