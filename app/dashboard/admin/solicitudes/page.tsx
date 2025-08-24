"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, Loader2, Search, CheckCircle, XCircle } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useToast } from "@/hooks/use-toast"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SolicitudesPage() {
  const [loading, setLoading] = useState(true)
  const [solicitudes, setSolicitudes] = useState<any[]>([])
  const [filteredSolicitudes, setFilteredSolicitudes] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("todos")
  const [actionDialogOpen, setActionDialogOpen] = useState(false)
  const [selectedSolicitud, setSelectedSolicitud] = useState<any>(null)
  const [actionType, setActionType] = useState<"aprobar" | "rechazar" | null>(null)

  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    async function loadSolicitudes() {
      try {
        // Usamos join explícito en lugar de join implícito
        const { data, error } = await supabase
          .from("proyectos")
          .select(`
        id,
        title,
        description,
        status,
        created_at,
        client_id,
        cliente:client_id(
          id,
          first_name,
          last_name,
          email
        )
      `)
          .order("created_at", { ascending: false })

        if (error) throw error

        setSolicitudes(data || [])
        setFilteredSolicitudes(data || [])
      } catch (error) {
        console.error("Error al cargar solicitudes:", error)
        toast({
          title: "Error",
          description: "No se pudo cargar las solicitudes. Inténtalo de nuevo.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadSolicitudes()
  }, [toast])

  useEffect(() => {
    // Filtrar solicitudes según búsqueda y estado
    let filtered = solicitudes

    if (searchTerm) {
      filtered = filtered.filter(
        (solicitud) =>
          solicitud.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          solicitud.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          solicitud.cliente?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          solicitud.cliente?.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          solicitud.cliente?.email?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "todos") {
      filtered = filtered.filter((solicitud) => solicitud.status === statusFilter)
    }

    setFilteredSolicitudes(filtered)
  }, [searchTerm, statusFilter, solicitudes])

  const handleAction = (solicitud: any, action: "aprobar" | "rechazar") => {
    setSelectedSolicitud(solicitud)
    setActionType(action)
    setActionDialogOpen(true)
  }

  const confirmAction = async () => {
    if (!selectedSolicitud || !actionType) return

    try {
      const newStatus = actionType === "aprobar" ? "aprobado" : "rechazado"

      const { error } = await supabase
        .from("proyectos")
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq("id", selectedSolicitud.id)

      if (error) throw error

      // Actualizar la lista de solicitudes
      setSolicitudes(solicitudes.map((s) => (s.id === selectedSolicitud.id ? { ...s, status: newStatus } : s)))

      toast({
        title: actionType === "aprobar" ? "Solicitud aprobada" : "Solicitud rechazada",
        description: `La solicitud ha sido ${actionType === "aprobar" ? "aprobada" : "rechazada"} correctamente.`,
      })
    } catch (error) {
      console.error(`Error al ${actionType} solicitud:`, error)
      toast({
        title: "Error",
        description: `No se pudo ${actionType} la solicitud. Inténtalo de nuevo.`,
        variant: "destructive",
      })
    } finally {
      setSelectedSolicitud(null)
      setActionType(null)
      setActionDialogOpen(false)
    }
  }

  const viewSolicitudDetails = (id: string) => {
    router.push(`/dashboard/admin/solicitudes/${id}`)
  }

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
        <h1 className="text-3xl font-bold">Gestión de Solicitudes</h1>
        <p className="text-muted-foreground">Administra las solicitudes de proyectos</p>
      </div>

      {/* Filtros y búsqueda */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por título, descripción o cliente..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Filtrar por estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos los estados</SelectItem>
            <SelectItem value="pendiente">Pendientes</SelectItem>
            <SelectItem value="aprobado">Aprobados</SelectItem>
            <SelectItem value="rechazado">Rechazados</SelectItem>
            <SelectItem value="en_progreso">En progreso</SelectItem>
            <SelectItem value="completado">Completados</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Lista de solicitudes */}
      <Card>
        <CardHeader>
          <CardTitle>Solicitudes</CardTitle>
          <CardDescription>
            Total: {filteredSolicitudes.length} solicitudes {statusFilter !== "todos" ? `(${statusFilter})` : ""}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredSolicitudes.length === 0 ? (
            <div className="text-center py-6 text-muted-foreground">
              No se encontraron solicitudes con los filtros seleccionados
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Título</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSolicitudes.map((solicitud) => (
                  <TableRow key={solicitud.id}>
                    <TableCell className="font-medium">{solicitud.title}</TableCell>
                    <TableCell>
                      {solicitud.cliente
                        ? `${solicitud.cliente.first_name} ${solicitud.cliente.last_name}`
                        : "Desconocido"}
                    </TableCell>
                    <TableCell>{new Date(solicitud.created_at).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          solicitud.status === "aprobado" || solicitud.status === "completado"
                            ? "success"
                            : solicitud.status === "rechazado"
                              ? "destructive"
                              : solicitud.status === "en_progreso"
                                ? "default"
                                : "outline"
                        }
                      >
                        {solicitud.status === "pendiente"
                          ? "Pendiente"
                          : solicitud.status === "aprobado"
                            ? "Aprobado"
                            : solicitud.status === "rechazado"
                              ? "Rechazado"
                              : solicitud.status === "en_progreso"
                                ? "En progreso"
                                : solicitud.status === "completado"
                                  ? "Completado"
                                  : solicitud.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => viewSolicitudDetails(solicitud.id)}>
                          Ver detalles
                        </Button>
                        {solicitud.status === "pendiente" && (
                          <>
                            <Button
                              variant="default"
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => handleAction(solicitud, "aprobar")}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Aprobar
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => handleAction(solicitud, "rechazar")}>
                              <XCircle className="h-4 w-4 mr-1" />
                              Rechazar
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Diálogo de confirmación para aprobar/rechazar solicitud */}
      <Dialog open={actionDialogOpen} onOpenChange={setActionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{actionType === "aprobar" ? "Aprobar solicitud" : "Rechazar solicitud"}</DialogTitle>
            <DialogDescription>
              {actionType === "aprobar"
                ? "¿Estás seguro de que deseas aprobar esta solicitud? Se notificará al cliente y se asignará a un diseñador."
                : "¿Estás seguro de que deseas rechazar esta solicitud? Esta acción no se puede deshacer."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setActionDialogOpen(false)}>
              Cancelar
            </Button>
            <Button variant={actionType === "aprobar" ? "default" : "destructive"} onClick={confirmAction}>
              {actionType === "aprobar" ? "Aprobar" : "Rechazar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
