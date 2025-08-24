"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import { useRouter } from "next/navigation"
import { Loader2, Search, UserPlus, Edit, Trash2, Check, X, ChevronLeft } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export default function GestionUsuarios() {
  const [loading, setLoading] = useState(true)
  const [usuarios, setUsuarios] = useState<any[]>([])
  const [filteredUsuarios, setFilteredUsuarios] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState("todos")
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [editForm, setEditForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    rol: "",
    activo: true,
  })

  const supabase = createClientComponentClient()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    async function cargarDatos() {
      try {
        // Verificar sesión
        const {
          data: { session },
        } = await supabase.auth.getSession()
        if (!session) {
          router.push("/login")
          return
        }

        // Verificar si es admin
        const { data: userData, error: userError } = await supabase
          .from("usuarios")
          .select("role")
          .eq("email", session.user.email)
          .single()

        if (userError || !userData || userData.role !== "admin") {
          router.push("/dashboard/cliente")
          return
        }

        // Cargar usuarios
        const { data, error } = await supabase.from("usuarios").select("*").order("created_at", { ascending: false })

        if (error) {
          console.error("Error al cargar usuarios:", error)
          return
        }

        setUsuarios(data || [])
        setFilteredUsuarios(data || [])
      } catch (error) {
        console.error("Error en cargarDatos:", error)
      } finally {
        setLoading(false)
      }
    }

    cargarDatos()
  }, [supabase, router])

  useEffect(() => {
    // Filtrar usuarios según búsqueda y rol
    let filtered = usuarios

    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.apellido?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (filterRole !== "todos") {
      filtered = filtered.filter((user) => user.role === filterRole)
    }

    setFilteredUsuarios(filtered)
  }, [searchTerm, filterRole, usuarios])

  const handleEditUser = (user: any) => {
    setSelectedUser(user)
    setEditForm({
      nombre: user.nombre || "",
      apellido: user.apellido || "",
      email: user.email || "",
      rol: user.role || "",
      activo: user.activo !== false,
    })
    setIsEditDialogOpen(true)
  }

  const handleDeleteUser = (user: any) => {
    setSelectedUser(user)
    setIsDeleteDialogOpen(true)
  }

  const confirmDeleteUser = async () => {
    try {
      if (!selectedUser) return

      const { error } = await supabase.from("usuarios").update({ activo: false }).eq("id", selectedUser.id)

      if (error) throw error

      // Actualizar la lista de usuarios
      setUsuarios((prev) => prev.map((user) => (user.id === selectedUser.id ? { ...user, activo: false } : user)))

      toast({
        title: "Usuario desactivado",
        description: `El usuario ${selectedUser.email} ha sido desactivado.`,
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "No se pudo desactivar el usuario",
        variant: "destructive",
      })
    } finally {
      setIsDeleteDialogOpen(false)
      setSelectedUser(null)
    }
  }

  const saveUserChanges = async () => {
    try {
      if (!selectedUser) return

      const { error } = await supabase
        .from("usuarios")
        .update({
          nombre: editForm.nombre,
          apellido: editForm.apellido,
          role: editForm.rol,
          activo: editForm.activo,
          updated_at: new Date().toISOString(),
        })
        .eq("id", selectedUser.id)

      if (error) throw error

      // Actualizar la lista de usuarios
      setUsuarios((prev) =>
        prev.map((user) =>
          user.id === selectedUser.id
            ? {
                ...user,
                nombre: editForm.nombre,
                apellido: editForm.apellido,
                role: editForm.rol,
                activo: editForm.activo,
              }
            : user,
        ),
      )

      toast({
        title: "Usuario actualizado",
        description: `La información de ${editForm.email} ha sido actualizada.`,
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "No se pudo actualizar el usuario",
        variant: "destructive",
      })
    } finally {
      setIsEditDialogOpen(false)
      setSelectedUser(null)
    }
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
        <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
        <p className="text-muted-foreground">Administra los usuarios de la plataforma</p>
      </div>

      {/* Filtros y búsqueda */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o email..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Select value={filterRole} onValueChange={setFilterRole}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Filtrar por rol" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos los roles</SelectItem>
            <SelectItem value="cliente">Clientes</SelectItem>
            <SelectItem value="disenador">Diseñadores</SelectItem>
            <SelectItem value="admin">Administradores</SelectItem>
          </SelectContent>
        </Select>

        <Button className="w-full md:w-auto">
          <UserPlus className="mr-2 h-4 w-4" />
          Nuevo Usuario
        </Button>
      </div>

      {/* Lista de usuarios */}
      <Card>
        <CardHeader>
          <CardTitle>Usuarios</CardTitle>
          <CardDescription>
            Total: {filteredUsuarios.length} usuarios {filterRole !== "todos" ? `(${filterRole}s)` : ""}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="grid grid-cols-12 border-b bg-muted/50 p-2 font-medium">
              <div className="col-span-4 md:col-span-3">Nombre</div>
              <div className="col-span-4 md:col-span-4 hidden md:block">Email</div>
              <div className="col-span-2 md:col-span-2 text-center">Rol</div>
              <div className="col-span-2 md:col-span-2 text-center">Estado</div>
              <div className="col-span-2 md:col-span-1 text-right">Acciones</div>
            </div>

            {filteredUsuarios.length === 0 ? (
              <div className="p-4 text-center text-muted-foreground">
                No se encontraron usuarios con los filtros seleccionados.
              </div>
            ) : (
              filteredUsuarios.map((user) => (
                <div key={user.id} className="grid grid-cols-12 border-b p-3 items-center">
                  <div className="col-span-4 md:col-span-3 font-medium">
                    {user.nombre} {user.apellido}
                  </div>
                  <div className="col-span-4 md:col-span-4 text-sm text-muted-foreground hidden md:block truncate">
                    {user.email}
                  </div>
                  <div className="col-span-2 md:col-span-2 text-center">
                    <Badge
                      variant={
                        user.role === "admin" ? "destructive" : user.role === "disenador" ? "default" : "outline"
                      }
                    >
                      {user.role === "cliente"
                        ? "Cliente"
                        : user.role === "disenador"
                          ? "Diseñador"
                          : user.role === "admin"
                            ? "Admin"
                            : user.role}
                    </Badge>
                  </div>
                  <div className="col-span-2 md:col-span-2 text-center">
                    {user.activo !== false ? (
                      <Badge variant="success">Activo</Badge>
                    ) : (
                      <Badge variant="secondary">Inactivo</Badge>
                    )}
                  </div>
                  <div className="col-span-2 md:col-span-1 flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => handleEditUser(user)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDeleteUser(user)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Diálogo de confirmación para eliminar usuario */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar desactivación</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas desactivar al usuario {selectedUser?.email}? Esta acción no eliminará al
              usuario, solo lo desactivará.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDeleteUser}>
              Desactivar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo para editar usuario */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Usuario</DialogTitle>
            <DialogDescription>Modifica la información del usuario {selectedUser?.email}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  value={editForm.nombre}
                  onChange={(e) => setEditForm({ ...editForm, nombre: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apellido">Apellido</Label>
                <Input
                  id="apellido"
                  value={editForm.apellido}
                  onChange={(e) => setEditForm({ ...editForm, apellido: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" value={editForm.email} disabled />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rol">Rol</Label>
              <Select value={editForm.rol} onValueChange={(value) => setEditForm({ ...editForm, rol: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar rol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cliente">Cliente</SelectItem>
                  <SelectItem value="disenador">Diseñador</SelectItem>
                  <SelectItem value="admin">Administrador</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Estado</Label>
              <div className="flex items-center space-x-4">
                <Button
                  type="button"
                  variant={editForm.activo ? "default" : "outline"}
                  className="flex items-center"
                  onClick={() => setEditForm({ ...editForm, activo: true })}
                >
                  <Check className="mr-2 h-4 w-4" />
                  Activo
                </Button>
                <Button
                  type="button"
                  variant={!editForm.activo ? "default" : "outline"}
                  className="flex items-center"
                  onClick={() => setEditForm({ ...editForm, activo: false })}
                >
                  <X className="mr-2 h-4 w-4" />
                  Inactivo
                </Button>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={saveUserChanges}>Guardar Cambios</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
