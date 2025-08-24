"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Database } from "@/lib/database.types"

export default function DatabaseAccess() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [proyectos, setProyectos] = useState<Database["public"]["Tables"]["proyectos"]["Row"][]>([])
  const [usuarios, setUsuarios] = useState<Database["public"]["Tables"]["usuarios"]["Row"][]>([])
  const [activeTab, setActiveTab] = useState("proyectos")
  const [query, setQuery] = useState("")

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        if (activeTab === "proyectos") {
          const { data, error } = await supabase
            .from("proyectos")
            .select("*")
            .ilike("nombre", `%${query}%`)
            .order("created_at", { ascending: false })

          if (error) throw error
          setProyectos(data || [])
        } else {
          const { data, error } = await supabase
            .from("usuarios")
            .select("*")
            .ilike("nombre", `%${query}%`)
            .order("created_at", { ascending: false })

          if (error) throw error
          setUsuarios(data || [])
        }
      } catch (err) {
        console.error("Error fetching data:", err)
        setError(err instanceof Error ? err.message : "Error desconocido al cargar datos")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [activeTab, query])

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Acceso a Base de Datos</CardTitle>
        <CardDescription>Administra y visualiza los datos de ArttenDesign</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Label htmlFor="search">Buscar</Label>
              <Input
                id="search"
                placeholder="Buscar por nombre..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" onClick={() => setQuery("")}>
              Limpiar
            </Button>
          </div>

          <Tabs defaultValue="proyectos" onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="proyectos">Proyectos</TabsTrigger>
              <TabsTrigger value="usuarios">Usuarios</TabsTrigger>
            </TabsList>

            <TabsContent value="proyectos" className="space-y-4">
              {loading ? (
                <div className="text-center py-4">Cargando proyectos...</div>
              ) : error ? (
                <div className="text-center py-4 text-red-500">{error}</div>
              ) : proyectos.length === 0 ? (
                <div className="text-center py-4">No se encontraron proyectos</div>
              ) : (
                <div className="border rounded-md">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-muted/50">
                        <th className="p-2 text-left">Nombre</th>
                        <th className="p-2 text-left">Estado</th>
                        <th className="p-2 text-left">Cliente</th>
                        <th className="p-2 text-left">Fecha</th>
                      </tr>
                    </thead>
                    <tbody>
                      {proyectos.map((proyecto) => (
                        <tr key={proyecto.id} className="border-b hover:bg-muted/50">
                          <td className="p-2">{proyecto.nombre}</td>
                          <td className="p-2">
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${
                                proyecto.estado === "completado"
                                  ? "bg-green-100 text-green-800"
                                  : proyecto.estado === "en_proceso"
                                    ? "bg-blue-100 text-blue-800"
                                    : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {proyecto.estado === "completado"
                                ? "Completado"
                                : proyecto.estado === "en_proceso"
                                  ? "En proceso"
                                  : "Pendiente"}
                            </span>
                          </td>
                          <td className="p-2">{proyecto.cliente_id}</td>
                          <td className="p-2">{new Date(proyecto.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </TabsContent>

            <TabsContent value="usuarios" className="space-y-4">
              {loading ? (
                <div className="text-center py-4">Cargando usuarios...</div>
              ) : error ? (
                <div className="text-center py-4 text-red-500">{error}</div>
              ) : usuarios.length === 0 ? (
                <div className="text-center py-4">No se encontraron usuarios</div>
              ) : (
                <div className="border rounded-md">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-muted/50">
                        <th className="p-2 text-left">Nombre</th>
                        <th className="p-2 text-left">Email</th>
                        <th className="p-2 text-left">Rol</th>
                        <th className="p-2 text-left">Fecha</th>
                      </tr>
                    </thead>
                    <tbody>
                      {usuarios.map((usuario) => (
                        <tr key={usuario.id} className="border-b hover:bg-muted/50">
                          <td className="p-2">{usuario.nombre}</td>
                          <td className="p-2">{usuario.email}</td>
                          <td className="p-2">
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${
                                usuario.rol === "admin"
                                  ? "bg-purple-100 text-purple-800"
                                  : usuario.rol === "disenador"
                                    ? "bg-indigo-100 text-indigo-800"
                                    : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {usuario.rol === "admin"
                                ? "Administrador"
                                : usuario.rol === "disenador"
                                  ? "Diseñador"
                                  : "Cliente"}
                            </span>
                          </td>
                          <td className="p-2">{new Date(usuario.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Exportar datos</Button>
        <Button>Añadir nuevo</Button>
      </CardFooter>
    </Card>
  )
}
