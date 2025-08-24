"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2 } from "lucide-react"

interface DbStatus {
  connected: boolean
  message?: string
  error?: string
  users?: any[]
}

export default function CheckDbPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [status, setStatus] = useState<DbStatus>({ connected: false })
  const [isCreatingAdmin, setIsCreatingAdmin] = useState(false)

  useEffect(() => {
    checkDatabase()
  }, [])

  async function checkDatabase() {
    setIsLoading(true)
    try {
      // Verificar conexión
      const { data, error } = await supabase.from("usuarios").select("*")

      if (error) {
        setStatus({
          connected: false,
          error: error.message,
        })
        return
      }

      setStatus({
        connected: true,
        message: `Conexión exitosa. ${data.length} usuarios encontrados.`,
        users: data,
      })
    } catch (error) {
      setStatus({
        connected: false,
        error: error instanceof Error ? error.message : "Error desconocido",
      })
    } finally {
      setIsLoading(false)
    }
  }

  async function createDefaultAdmin() {
    setIsCreatingAdmin(true)
    try {
      // Verificar si ya existe
      const { data: existingAdmin } = await supabase
        .from("usuarios")
        .select("id")
        .eq("email", "admin@arttendesign.com")
        .eq("role", "admin")

      if (existingAdmin && existingAdmin.length > 0) {
        // Actualizar contraseña
        await supabase.from("usuarios").update({ password: "admin123" }).eq("id", existingAdmin[0].id)
      } else {
        // Crear nuevo admin
        await supabase.from("usuarios").insert({
          email: "admin@arttendesign.com",
          first_name: "Administrador",
          last_name: "Sistema",
          password: "admin123",
          role: "admin",
        })
      }

      // Recargar datos
      await checkDatabase()
    } catch (error) {
      console.error("Error al crear admin:", error)
    } finally {
      setIsCreatingAdmin(false)
    }
  }

  return (
    <div className="container mx-auto py-10">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Estado de la Base de Datos</CardTitle>
          <CardDescription>Verifica la conexión y los usuarios en la base de datos</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
            <div className="flex justify-center py-4">
              <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            </div>
          ) : (
            <>
              <Alert
                className={
                  status.connected
                    ? "bg-green-100 border-green-500 text-green-800"
                    : "bg-red-100 border-red-500 text-red-800"
                }
              >
                <AlertDescription>{status.connected ? status.message : `Error: ${status.error}`}</AlertDescription>
              </Alert>

              {status.connected && status.users && (
                <div className="mt-4">
                  <h3 className="text-lg font-medium mb-2">Usuarios ({status.users.length})</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Email
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Nombre
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Rol
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Contraseña
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {status.users.map((user) => (
                          <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {user.first_name} {user.last_name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.role}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {user.password ? (
                                user.password.startsWith("$2") ? (
                                  <span className="text-green-600">Hasheada</span>
                                ) : (
                                  <span className="text-red-600">No hasheada</span>
                                )
                              ) : (
                                <span className="text-gray-400">Vacía</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="flex space-x-4 mt-4">
                <Button onClick={checkDatabase} disabled={isLoading}>
                  Actualizar
                </Button>
                <Button onClick={createDefaultAdmin} disabled={isCreatingAdmin} variant="outline">
                  {isCreatingAdmin ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creando...
                    </>
                  ) : (
                    "Crear Admin Predeterminado"
                  )}
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
