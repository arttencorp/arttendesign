"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, Loader2, Database, TableIcon, FileText, Settings } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useToast } from "@/hooks/use-toast"

export default function DatabasePage() {
  const [loading, setLoading] = useState(true)
  const [dbStats, setDbStats] = useState({
    tables: 0,
    totalRows: 0,
    lastBackup: "Nunca",
  })

  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    async function loadDatabaseStats() {
      try {
        // Obtener lista de tablas
        const { data: tables, error: tablesError } = await supabase
          .from("information_schema.tables")
          .select("table_name")
          .eq("table_schema", "public")

        if (tablesError) throw tablesError

        // Contar filas en cada tabla
        let totalRows = 0
        for (const table of tables || []) {
          const { count, error: countError } = await supabase
            .from(table.table_name)
            .select("*", { count: "exact", head: true })

          if (!countError) {
            totalRows += count || 0
          }
        }

        setDbStats({
          tables: tables?.length || 0,
          totalRows,
          lastBackup: "Nunca", // Esto debería venir de algún registro de backups
        })
      } catch (error) {
        console.error("Error al cargar estadísticas de la base de datos:", error)
        toast({
          title: "Error",
          description: "No se pudieron cargar las estadísticas de la base de datos.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadDatabaseStats()
  }, [toast])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6">
      {/* Botón de volver al dashboard - AÑADIDO DIRECTAMENTE EN LA PÁGINA */}
      <Button
        variant="outline"
        size="sm"
        className="mb-6 flex items-center gap-2"
        onClick={() => router.push("/dashboard/admin")}
      >
        <ChevronLeft className="h-4 w-4" />
        Volver al Dashboard
      </Button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold">Gestión de Base de Datos</h1>
        <p className="text-muted-foreground">Administra y visualiza la información de la base de datos</p>
      </div>

      {/* Estadísticas de la base de datos */}
      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Tablas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{dbStats.tables}</div>
            <div className="text-sm text-muted-foreground mt-1">Tablas en la base de datos</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Registros</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{dbStats.totalRows}</div>
            <div className="text-sm text-muted-foreground mt-1">Total de registros</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Último Backup</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{dbStats.lastBackup}</div>
            <div className="text-sm text-muted-foreground mt-1">Fecha del último respaldo</div>
          </CardContent>
        </Card>
      </div>

      {/* Acciones de la base de datos */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:bg-accent cursor-pointer transition-colors">
          <CardContent
            className="flex flex-col items-center justify-center p-6"
            onClick={() => router.push("/admin/database/tables")}
          >
            <TableIcon className="h-12 w-12 mb-4 text-primary" />
            <h3 className="font-medium text-center text-lg mb-2">Explorar Tablas</h3>
            <p className="text-sm text-center text-muted-foreground">Visualiza y edita los datos de las tablas</p>
          </CardContent>
        </Card>

        <Card className="hover:bg-accent cursor-pointer transition-colors">
          <CardContent
            className="flex flex-col items-center justify-center p-6"
            onClick={() => router.push("/admin/backup")}
          >
            <Database className="h-12 w-12 mb-4 text-primary" />
            <h3 className="font-medium text-center text-lg mb-2">Backup y Restauración</h3>
            <p className="text-sm text-center text-muted-foreground">Crea y restaura copias de seguridad</p>
          </CardContent>
        </Card>

        <Card className="hover:bg-accent cursor-pointer transition-colors">
          <CardContent
            className="flex flex-col items-center justify-center p-6"
            onClick={() => router.push("/admin/database/queries")}
          >
            <FileText className="h-12 w-12 mb-4 text-primary" />
            <h3 className="font-medium text-center text-lg mb-2">Consultas SQL</h3>
            <p className="text-sm text-center text-muted-foreground">Ejecuta consultas SQL personalizadas</p>
          </CardContent>
        </Card>

        <Card className="hover:bg-accent cursor-pointer transition-colors">
          <CardContent
            className="flex flex-col items-center justify-center p-6"
            onClick={() => router.push("/admin/database/settings")}
          >
            <Settings className="h-12 w-12 mb-4 text-primary" />
            <h3 className="font-medium text-center text-lg mb-2">Configuración</h3>
            <p className="text-sm text-center text-muted-foreground">Configura los parámetros de la base de datos</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
