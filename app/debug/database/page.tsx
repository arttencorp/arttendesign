"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { usersApi, projectsApi, applicationsApi, testConnection } from "@/lib/api-service"

export default function DebugDatabasePage() {
  const [users, setUsers] = useState<any[]>([])
  const [projects, setProjects] = useState<any[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [testResult, setTestResult] = useState<string | null>(null)
  const [connectionStatus, setConnectionStatus] = useState<{ success: boolean; message: string } | null>(null)

  useEffect(() => {
    async function checkConnection() {
      const result = await testConnection()
      setConnectionStatus(result)

      if (result.success) {
        loadData()
      } else {
        setLoading(false)
        setError(`Error de conexión: ${result.message}`)
      }
    }

    checkConnection()
  }, [])

  async function loadData() {
    try {
      setLoading(true)
      setError(null)

      // Cargar usuarios
      const { data: usersData, error: usersError } = await usersApi.getAll()

      if (usersError) throw new Error(`Error al cargar usuarios: ${usersError}`)
      setUsers(usersData || [])

      // Cargar proyectos
      const { data: projectsData, error: projectsError } = await projectsApi.getAll()

      if (projectsError) throw new Error(`Error al cargar proyectos: ${projectsError}`)
      setProjects(projectsData || [])

      // Cargar solicitudes
      const { data: applicationsData, error: applicationsError } = await applicationsApi.getAll()

      if (applicationsError) throw new Error(`Error al cargar solicitudes: ${applicationsError}`)
      setApplications(applicationsData || [])
    } catch (err) {
      console.error("Error al cargar datos:", err)
      setError(err instanceof Error ? err.message : "Error desconocido")
    } finally {
      setLoading(false)
    }
  }

  async function testInsertApplication() {
    try {
      setTestResult(null)

      // Verificar que haya al menos un usuario y un proyecto
      if (users.length === 0 || projects.length === 0) {
        setTestResult("Error: No hay usuarios o proyectos disponibles para la prueba")
        return
      }

      // Tomar el primer usuario y proyecto para la prueba
      const userId = users[0].id
      const projectId = projects[0].id

      // Intentar insertar una solicitud
      const { data, error } = await applicationsApi.create({
        project_id: projectId,
        professional_id: userId,
        message: "Solicitud de prueba desde la página de depuración",
        status: "pending",
      })

      if (error) {
        setTestResult(`Error al insertar: ${error}`)
      } else {
        setTestResult(`Inserción exitosa. ID: ${data?.[0]?.id || "Creado"}`)

        // Recargar las solicitudes
        const { data: refreshedData } = await applicationsApi.getAll()

        if (refreshedData) {
          setApplications(refreshedData)
        }
      }
    } catch (err) {
      setTestResult(`Error: ${err instanceof Error ? err.message : "Error desconocido"}`)
    }
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Depuración de Base de Datos</h1>

      {connectionStatus && (
        <div
          className={`p-4 rounded ${connectionStatus.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
        >
          <p className="font-medium">Estado de conexión: {connectionStatus.message}</p>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p>{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Usuarios */}
        <Card>
          <CardHeader>
            <CardTitle>Usuarios ({users.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Cargando usuarios...</p>
            ) : users.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th className="px-4 py-2">ID</th>
                      <th className="px-4 py-2">Email</th>
                      <th className="px-4 py-2">Rol</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td className="border px-4 py-2 text-xs truncate max-w-[100px]">{user.id}</td>
                        <td className="border px-4 py-2">{user.email}</td>
                        <td className="border px-4 py-2">{user.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>No hay usuarios</p>
            )}
          </CardContent>
        </Card>

        {/* Proyectos */}
        <Card>
          <CardHeader>
            <CardTitle>Proyectos ({projects.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Cargando proyectos...</p>
            ) : projects.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th className="px-4 py-2">ID</th>
                      <th className="px-4 py-2">Título</th>
                      <th className="px-4 py-2">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((project) => (
                      <tr key={project.id}>
                        <td className="border px-4 py-2 text-xs truncate max-w-[100px]">{project.id}</td>
                        <td className="border px-4 py-2">{project.title}</td>
                        <td className="border px-4 py-2">{project.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>No hay proyectos</p>
            )}
          </CardContent>
        </Card>

        {/* Solicitudes */}
        <Card>
          <CardHeader>
            <CardTitle>Solicitudes ({applications.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Cargando solicitudes...</p>
            ) : applications.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th className="px-4 py-2">ID</th>
                      <th className="px-4 py-2">Proyecto ID</th>
                      <th className="px-4 py-2">Profesional ID</th>
                      <th className="px-4 py-2">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((app) => (
                      <tr key={app.id}>
                        <td className="border px-4 py-2 text-xs truncate max-w-[100px]">{app.id}</td>
                        <td className="border px-4 py-2 text-xs truncate max-w-[100px]">{app.project_id}</td>
                        <td className="border px-4 py-2 text-xs truncate max-w-[100px]">{app.professional_id}</td>
                        <td className="border px-4 py-2">{app.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>No hay solicitudes</p>
            )}
          </CardContent>
        </Card>

        {/* Prueba de inserción */}
        <Card>
          <CardHeader>
            <CardTitle>Prueba de Inserción</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={testInsertApplication} disabled={loading || users.length === 0 || projects.length === 0}>
              Probar Inserción de Solicitud
            </Button>

            {testResult && (
              <div
                className={`mt-4 p-3 rounded ${testResult.includes("Error") ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}
              >
                {testResult}
              </div>
            )}

            <div className="mt-4">
              <p className="text-sm text-gray-500">
                Esta prueba intentará insertar una solicitud usando el primer usuario y el primer proyecto de las listas
                anteriores.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
