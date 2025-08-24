"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Loader2, Trash2, RefreshCw, UserPlus, CheckCircle } from "lucide-react"
import { getWhitelistEntries, addToWhitelist, removeFromWhitelist, type WhitelistEntry } from "@/lib/whitelist-service"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { UserRole } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"

export function WhitelistManager() {
  const [entries, setEntries] = useState<WhitelistEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [newEmail, setNewEmail] = useState("")
  const [newRole, setNewRole] = useState<UserRole>("cliente")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const { toast } = useToast()

  const loadEntries = async () => {
    setIsLoading(true)
    setError("")
    try {
      const data = await getWhitelistEntries()
      setEntries(data)
    } catch (error) {
      console.error("Error al cargar whitelist:", error)
      setError("No se pudieron cargar los datos de la whitelist")
      toast({
        title: "Error",
        description: "No se pudieron cargar los datos de la whitelist",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadEntries()
  }, [])

  const handleAddToWhitelist = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!newEmail) {
      setError("El email es requerido")
      toast({
        title: "Campo requerido",
        description: "El email es requerido",
        variant: "destructive",
      })
      return
    }

    setIsAdding(true)
    setError("")
    setSuccess("")

    try {
      const success = await addToWhitelist({
        email: newEmail,
        role: newRole,
        invited_by: "admin",
      })

      if (success) {
        setSuccess(`Email ${newEmail} añadido a la whitelist como ${newRole}`)
        toast({
          title: "Email añadido",
          description: `${newEmail} ha sido añadido a la whitelist como ${newRole}`,
        })
        setNewEmail("")
        loadEntries()
      } else {
        setError("No se pudo añadir el email a la whitelist")
        toast({
          title: "Error",
          description: "No se pudo añadir el email a la whitelist",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error al añadir a whitelist:", error)
      setError("Ocurrió un error al añadir el email a la whitelist")
      toast({
        title: "Error",
        description: "Ocurrió un error al añadir el email a la whitelist",
        variant: "destructive",
      })
    } finally {
      setIsAdding(false)
    }
  }

  const handleRemoveFromWhitelist = async (id: string) => {
    try {
      const success = await removeFromWhitelist(id)
      if (success) {
        setEntries(entries.filter((entry) => entry.id !== id))
        setSuccess("Email eliminado de la whitelist")
        toast({
          title: "Email eliminado",
          description: "El email ha sido eliminado de la whitelist",
        })
      } else {
        setError("No se pudo eliminar el email de la whitelist")
        toast({
          title: "Error",
          description: "No se pudo eliminar el email de la whitelist",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error al eliminar de whitelist:", error)
      setError("Ocurrió un error al eliminar el email de la whitelist")
      toast({
        title: "Error",
        description: "Ocurrió un error al eliminar el email de la whitelist",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-6">
      <Card className="bg-background/30 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle>Añadir a la Whitelist</CardTitle>
          <CardDescription>Añade emails a la whitelist para permitir el registro de usuarios</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {success && (
            <Alert className="mb-4 bg-green-500/10 text-green-500 border-green-500/20">
              <CheckCircle className="h-4 w-4 mr-2" />
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}
          <form onSubmit={handleAddToWhitelist} className="grid gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  placeholder="usuario@ejemplo.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  disabled={isAdding}
                  className="bg-background/50 backdrop-blur-sm"
                />
              </div>
              <div>
                <Label htmlFor="role">Rol</Label>
                <Select value={newRole} onValueChange={(value) => setNewRole(value as UserRole)} disabled={isAdding}>
                  <SelectTrigger id="role" className="bg-background/50 backdrop-blur-sm">
                    <SelectValue placeholder="Seleccionar rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cliente">Cliente</SelectItem>
                    <SelectItem value="disenador">Diseñador</SelectItem>
                    <SelectItem value="admin">Administrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-between mt-2">
              <Button type="button" variant="outline" onClick={loadEntries} disabled={isLoading || isAdding}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Actualizar
              </Button>
              <Button type="submit" disabled={isAdding}>
                {isAdding ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Añadiendo...
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-2 h-4 w-4" /> Añadir a Whitelist
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="bg-background/30 backdrop-blur-md border-white/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Whitelist</CardTitle>
              <CardDescription>Emails autorizados para registrarse en la plataforma</CardDescription>
            </div>
            <Badge variant="outline" className="ml-2">
              {entries.length} {entries.length === 1 ? "entrada" : "entradas"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-white/20 overflow-hidden">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : entries.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No hay emails en la whitelist</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Invitado por</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entries.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell className="font-medium">{entry.email}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            entry.role === "admin" ? "destructive" : entry.role === "disenador" ? "outline" : "default"
                          }
                        >
                          {entry.role === "cliente" ? "Cliente" : entry.role === "disenador" ? "Diseñador" : "Admin"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {entry.used ? (
                          <Badge variant="outline" className="bg-green-500/10 text-green-500">
                            Utilizado
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-blue-500/10 text-blue-500">
                            Pendiente
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>{entry.invited_by || "Sistema"}</TableCell>
                      <TableCell>{new Date(entry.created_at).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveFromWhitelist(entry.id)}
                          disabled={entry.email === "admin@arttendesign.com"}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
