"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronLeft, Loader2, Plus, Trash2 } from "lucide-react"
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

export default function WhitelistPage() {
  const [loading, setLoading] = useState(true)
  const [whitelist, setWhitelist] = useState<any[]>([])
  const [newEmail, setNewEmail] = useState("")
  const [isAddingEmail, setIsAddingEmail] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [emailToDelete, setEmailToDelete] = useState<string | null>(null)

  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    async function loadWhitelist() {
      try {
        const { data, error } = await supabase.from("whitelist").select("*").order("created_at", { ascending: false })

        if (error) throw error

        setWhitelist(data || [])
      } catch (error) {
        console.error("Error al cargar la whitelist:", error)
        toast({
          title: "Error",
          description: "No se pudo cargar la whitelist. Inténtalo de nuevo.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadWhitelist()
  }, [toast])

  const handleAddEmail = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!newEmail || !newEmail.includes("@")) {
      toast({
        title: "Email inválido",
        description: "Por favor, introduce un email válido.",
        variant: "destructive",
      })
      return
    }

    try {
      setIsAddingEmail(true)

      // Verificar si el email ya existe
      const { data: existingEmail } = await supabase.from("whitelist").select("email").eq("email", newEmail).single()

      if (existingEmail) {
        toast({
          title: "Email duplicado",
          description: "Este email ya está en la whitelist.",
          variant: "destructive",
        })
        return
      }

      // Añadir el nuevo email
      const { data, error } = await supabase
        .from("whitelist")
        .insert([{ email: newEmail }])
        .select()

      if (error) throw error

      setWhitelist([...(data || []), ...whitelist])
      setNewEmail("")

      toast({
        title: "Email añadido",
        description: "El email ha sido añadido a la whitelist correctamente.",
      })
    } catch (error) {
      console.error("Error al añadir email:", error)
      toast({
        title: "Error",
        description: "No se pudo añadir el email. Inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsAddingEmail(false)
    }
  }

  const confirmDeleteEmail = async () => {
    if (!emailToDelete) return

    try {
      const { error } = await supabase.from("whitelist").delete().eq("email", emailToDelete)

      if (error) throw error

      setWhitelist(whitelist.filter((item) => item.email !== emailToDelete))

      toast({
        title: "Email eliminado",
        description: "El email ha sido eliminado de la whitelist correctamente.",
      })
    } catch (error) {
      console.error("Error al eliminar email:", error)
      toast({
        title: "Error",
        description: "No se pudo eliminar el email. Inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setEmailToDelete(null)
      setDeleteDialogOpen(false)
    }
  }

  const handleDeleteClick = (email: string) => {
    setEmailToDelete(email)
    setDeleteDialogOpen(true)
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
        <h1 className="text-3xl font-bold">Gestión de Whitelist</h1>
        <p className="text-muted-foreground">Administra los emails autorizados para registrarse como diseñadores</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Formulario para añadir emails */}
        <Card>
          <CardHeader>
            <CardTitle>Añadir Email</CardTitle>
            <CardDescription>Añade un nuevo email a la whitelist</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddEmail} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="flex gap-2">
                  <Input
                    id="email"
                    placeholder="ejemplo@dominio.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    type="email"
                    required
                  />
                  <Button type="submit" disabled={isAddingEmail}>
                    {isAddingEmail ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                    <span className="ml-2">Añadir</span>
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Lista de emails en la whitelist */}
        <Card>
          <CardHeader>
            <CardTitle>Emails en Whitelist</CardTitle>
            <CardDescription>Total: {whitelist.length} emails</CardDescription>
          </CardHeader>
          <CardContent>
            {whitelist.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground">No hay emails en la whitelist</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead className="w-[100px]">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {whitelist.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.email}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteClick(item.email)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Diálogo de confirmación para eliminar email */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar eliminación</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas eliminar el email {emailToDelete} de la whitelist? Los diseñadores con este
              email ya no podrán registrarse.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDeleteEmail}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
