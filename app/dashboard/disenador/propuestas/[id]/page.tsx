"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/contexts/auth-context"
import { projectsApi, applicationsApi } from "@/lib/api-service"
import { Loader2, ArrowLeft } from "@/components/ui/icons"

export default function ProjectDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [project, setProject] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [applicationMessage, setApplicationMessage] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [applicationStatus, setApplicationStatus] = useState<"none" | "pending" | "approved" | "rejected">("none")
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null)

  useEffect(() => {
    async function loadProject() {
      try {
        setLoading(true)
        setError(null)

        if (!id) {
          throw new Error("ID del proyecto no proporcionado")
        }

        // Cargar el proyecto
        const { data: projectData, error: projectError } = await projectsApi.getById(id as string)

        if (projectError) {
          throw new Error(`Error al cargar el proyecto: ${projectError}`)
        }

        if (!projectData || projectData.length === 0) {
          throw new Error("Proyecto no encontrado")
        }

        setProject(projectData[0])

        // Verificar si el diseñador ya ha aplicado a este proyecto
        if (user && user.id) {
          const { data: applicationData, error: applicationError } = await applicationsApi.getByIds(
            id as string,
            user.id,
          )

          if (applicationError) {
            console.error("Error al verificar solicitud:", applicationError)
          }

          if (applicationData && applicationData.length > 0) {
            setApplicationStatus(applicationData[0].status as any)
          }
        }
      } catch (err) {
        console.error("Error:", err)
        setError(err instanceof Error ? err.message : "Error desconocido")
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      loadProject()
    }
  }, [id, user])

  async function handleSubmitApplication() {
    try {
      setSubmitting(true)
      setSubmitError(null)
      setSubmitSuccess(null)

      if (!user) {
        throw new Error("Debes iniciar sesión para aplicar a este proyecto")
      }

      if (!user.id) {
        throw new Error("ID de usuario no válido")
      }

      if (!id) {
        throw new Error("ID del proyecto no proporcionado")
      }

      if (!applicationMessage.trim()) {
        throw new Error("Por favor, escribe un mensaje para el cliente")
      }

      console.log("Enviando solicitud con los siguientes datos:")
      console.log("- project_id:", id)
      console.log("- professional_id:", user.id)
      console.log("- message:", applicationMessage)

      // Insertar la solicitud
      const { data, error } = await applicationsApi.create({
        project_id: id as string,
        professional_id: user.id,
        message: applicationMessage,
        status: "pending",
      })

      if (error) {
        console.error("Error al enviar solicitud:", error)
        throw new Error(`Error al enviar solicitud: ${error}`)
      }

      console.log("Solicitud enviada exitosamente:", data)
      setSubmitSuccess("Tu solicitud ha sido enviada exitosamente")
      setApplicationStatus("pending")
      setApplicationMessage("")
    } catch (err) {
      console.error("Error en handleSubmitApplication:", err)
      setSubmitError(err instanceof Error ? err.message : "Error desconocido")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
            <Button className="mt-4" onClick={() => router.push("/dashboard/disenador/propuestas")}>
              Volver a proyectos
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="container mx-auto p-4">
        <Card>
          <CardHeader>
            <CardTitle>Proyecto no encontrado</CardTitle>
          </CardHeader>
          <CardContent>
            <p>No se pudo encontrar el proyecto solicitado.</p>
            <Button className="mt-4" onClick={() => router.push("/dashboard/disenador/propuestas")}>
              Volver a proyectos
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      <Button variant="outline" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Volver
      </Button>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{project.title}</CardTitle>
          <CardDescription>
            Categoría: {project.category} | Presupuesto: {project.budget}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">Descripción</h3>
              <p>{project.description}</p>
            </div>

            <div>
              <h3 className="font-semibold">Detalles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div>
                  <span className="font-medium">Cliente:</span>{" "}
                  {project.client ? `${project.client.first_name} ${project.client.last_name}` : "No especificado"}
                </div>
                <div>
                  <span className="font-medium">Fecha límite:</span>{" "}
                  {project.deadline ? new Date(project.deadline).toLocaleDateString() : "No especificada"}
                </div>
                <div>
                  <span className="font-medium">Estado:</span> <span className="capitalize">{project.status}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {user?.role === "disenador" && (
        <Card>
          <CardHeader>
            <CardTitle>Aplicar a este proyecto</CardTitle>
          </CardHeader>
          <CardContent>
            {applicationStatus === "none" ? (
              <>
                <p className="mb-4">
                  Escribe un mensaje para el cliente explicando por qué eres la mejor opción para este proyecto.
                </p>
                <Textarea
                  placeholder="Tu mensaje..."
                  value={applicationMessage}
                  onChange={(e) => setApplicationMessage(e.target.value)}
                  rows={5}
                  disabled={submitting}
                />

                {submitError && <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">{submitError}</div>}

                {submitSuccess && <div className="mt-4 p-3 bg-green-100 text-green-700 rounded">{submitSuccess}</div>}
              </>
            ) : (
              <div className="p-4 bg-gray-100 rounded">
                {applicationStatus === "pending" && (
                  <p>Ya has enviado una solicitud para este proyecto. El cliente está revisando tu propuesta.</p>
                )}
                {applicationStatus === "approved" && (
                  <p className="text-green-600">
                    ¡Tu solicitud ha sido aprobada! Puedes comenzar a trabajar en este proyecto.
                  </p>
                )}
                {applicationStatus === "rejected" && (
                  <p className="text-red-600">Lo sentimos, tu solicitud para este proyecto ha sido rechazada.</p>
                )}
              </div>
            )}
          </CardContent>
          {applicationStatus === "none" && (
            <CardFooter>
              <Button onClick={handleSubmitApplication} disabled={submitting || !applicationMessage.trim()}>
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Enviar solicitud"
                )}
              </Button>
            </CardFooter>
          )}
        </Card>
      )}
    </div>
  )
}
