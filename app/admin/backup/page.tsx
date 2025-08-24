"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Download, Upload, RefreshCw, AlertTriangle, CheckCircle, Database, FileJson } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import RouteGuard from "@/components/route-guard"

export default function BackupPage() {
  const { toast } = useToast()
  const [users, setUsers] = useState<any[]>([])
  const [projects, setProjects] = useState<any[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [importData, setImportData] = useState("")
  const [exportData, setExportData] = useState("")
  const [lastBackup, setLastBackup] = useState<string | null>(null)

  // Cargar datos al iniciar
  useEffect(() => {
    loadData()
    const lastBackupTime = localStorage.getItem("lastBackupTime")
    if (lastBackupTime) {
      setLastBackup(new Date(lastBackupTime).toLocaleString())
    }
  }, [])

  // Función para cargar datos desde localStorage
  const loadData = () => {
    try {
      const storedUsers = JSON.parse(localStorage.getItem("users") || "[]")
      const storedProjects = JSON.parse(localStorage.getItem("projects") || "[]")
      const storedApplications = JSON.parse(localStorage.getItem("projectApplications") || "[]")

      setUsers(storedUsers)
      setProjects(storedProjects)
      setApplications(storedApplications)

      toast({
        title: "Datos cargados",
        description: "Los datos se han cargado correctamente desde localStorage",
      })
    } catch (error) {
      toast({
        title: "Error al cargar datos",
        description: "Ocurrió un error al cargar los datos desde localStorage",
        variant: "destructive",
      })
    }
  }

  // Función para exportar datos
  const handleExport = () => {
    try {
      const dataToExport = {
        users: JSON.parse(localStorage.getItem("users") || "[]"),
        projects: JSON.parse(localStorage.getItem("projects") || "[]"),
        projectApplications: JSON.parse(localStorage.getItem("projectApplications") || "[]"),
        timestamp: new Date().toISOString(),
      }

      const jsonData = JSON.stringify(dataToExport, null, 2)
      setExportData(jsonData)

      // Guardar en localStorage la fecha de la última copia de seguridad
      localStorage.setItem("lastBackupTime", new Date().toISOString())
      setLastBackup(new Date().toLocaleString())

      toast({
        title: "Exportación exitosa",
        description: "Los datos se han exportado correctamente",
      })

      // Descargar automáticamente como archivo
      const blob = new Blob([jsonData], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `arttendesign_backup_${new Date().toISOString().split("T")[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      toast({
        title: "Error al exportar",
        description: "Ocurrió un error al exportar los datos",
        variant: "destructive",
      })
    }
  }

  // Función para importar datos
  const handleImport = () => {
    try {
      if (!importData.trim()) {
        toast({
          title: "Error al importar",
          description: "No hay datos para importar",
          variant: "destructive",
        })
        return
      }

      const parsedData = JSON.parse(importData)

      // Validar estructura básica
      if (!parsedData.users || !Array.isArray(parsedData.users)) {
        throw new Error("Formato de datos inválido: falta la propiedad 'users' o no es un array")
      }

      // Guardar en localStorage
      if (parsedData.users) localStorage.setItem("users", JSON.stringify(parsedData.users))
      if (parsedData.projects) localStorage.setItem("projects", JSON.stringify(parsedData.projects))
      if (parsedData.projectApplications)
        localStorage.setItem("projectApplications", JSON.stringify(parsedData.projectApplications))

      // Actualizar estado
      setUsers(parsedData.users || [])
      setProjects(parsedData.projects || [])
      setApplications(parsedData.projectApplications || [])

      toast({
        title: "Importación exitosa",
        description: "Los datos se han importado correctamente",
      })

      // Limpiar textarea
      setImportData("")
    } catch (error) {
      toast({
        title: "Error al importar",
        description: error instanceof Error ? error.message : "Formato de datos inválido",
        variant: "destructive",
      })
    }
  }

  return (
    <RouteGuard allowedRoles={["admin"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-background/90 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold">Copia de Seguridad</h1>
              <p className="text-muted-foreground">Gestiona las copias de seguridad de los datos de la aplicación</p>
            </div>
            <Button variant="outline" onClick={loadData}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Actualizar datos
            </Button>
          </div>

          {lastBackup && (
            <Alert className="mb-6 bg-green-500/10 border-green-500/20">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <AlertTitle>Última copia de seguridad</AlertTitle>
              <AlertDescription>Se realizó una copia de seguridad el {lastBackup}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-background/30 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="mr-2 h-5 w-5" />
                  Datos Actuales
                </CardTitle>
                <CardDescription>Información almacenada actualmente en el localStorage del navegador</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">Usuarios</h3>
                    <Badge variant="outline">{users.length}</Badge>
                  </div>
                  <div className="rounded-md border border-white/10 bg-background/50 p-2 h-32 overflow-y-auto">
                    <pre className="text-xs">{JSON.stringify(users, null, 2)}</pre>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">Proyectos</h3>
                    <Badge variant="outline">{projects.length}</Badge>
                  </div>
                  <div className="rounded-md border border-white/10 bg-background/50 p-2 h-32 overflow-y-auto">
                    <pre className="text-xs">{JSON.stringify(projects, null, 2)}</pre>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">Solicitudes</h3>
                    <Badge variant="outline">{applications.length}</Badge>
                  </div>
                  <div className="rounded-md border border-white/10 bg-background/50 p-2 h-32 overflow-y-auto">
                    <pre className="text-xs">{JSON.stringify(applications, null, 2)}</pre>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={handleExport}>
                  <Download className="mr-2 h-4 w-4" />
                  Exportar Copia de Seguridad
                </Button>
              </CardFooter>
            </Card>

            <div className="space-y-6">
              <Card className="bg-background/30 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Upload className="mr-2 h-5 w-5" />
                    Importar Datos
                  </CardTitle>
                  <CardDescription>Restaura una copia de seguridad previa</CardDescription>
                </CardHeader>
                <CardContent>
                  <Alert className="mb-4 bg-yellow-500/10 border-yellow-500/20">
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    <AlertTitle>Precaución</AlertTitle>
                    <AlertDescription>
                      Importar datos sobrescribirá toda la información actual. Asegúrate de tener una copia de seguridad
                      antes de continuar.
                    </AlertDescription>
                  </Alert>
                  <Textarea
                    placeholder="Pega aquí el JSON de la copia de seguridad..."
                    className="min-h-[200px] bg-background/50"
                    value={importData}
                    onChange={(e) => setImportData(e.target.value)}
                  />
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full" onClick={handleImport} disabled={!importData.trim()}>
                    <FileJson className="mr-2 h-4 w-4" />
                    Importar Datos
                  </Button>
                </CardFooter>
              </Card>

              <Card className="bg-background/30 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle>Instrucciones</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>
                    <strong>Exportar datos:</strong> Haz clic en "Exportar Copia de Seguridad" para descargar un archivo
                    JSON con todos los datos.
                  </p>
                  <p>
                    <strong>Importar datos:</strong> Pega el contenido de un archivo de copia de seguridad en el área de
                    texto y haz clic en "Importar Datos".
                  </p>
                  <p>
                    <strong>Nota importante:</strong> Esta herramienta es temporal hasta que se implemente una base de
                    datos real. Los datos se almacenan localmente en tu navegador.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </RouteGuard>
  )
}
