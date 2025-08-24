"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { hashPassword } from "@/lib/auth-service"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react"

export default function ResetAdminPassword() {
  const [email, setEmail] = useState("admin@arttendesign.com")
  const [password, setPassword] = useState("admin123")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const resetPassword = async () => {
    try {
      setStatus("loading")
      setMessage("Actualizando contraseña...")

      // Verificar si el usuario existe
      const { data: users, error: findError } = await supabase
        .from("usuarios")
        .select("*")
        .eq("email", email)
        .eq("role", "admin")

      if (findError) {
        throw new Error(`Error al buscar usuario: ${findError.message}`)
      }

      if (!users || users.length === 0) {
        throw new Error(`No se encontró un administrador con el email ${email}`)
      }

      const userId = users[0].id

      // Hashear la nueva contraseña
      const hashedPassword = await hashPassword(password)

      // Actualizar la contraseña
      const { error: updateError } = await supabase
        .from("usuarios")
        .update({ password: hashedPassword })
        .eq("id", userId)

      if (updateError) {
        throw new Error(`Error al actualizar contraseña: ${updateError.message}`)
      }

      setStatus("success")
      setMessage(
        `Contraseña actualizada exitosamente para ${email}. Ahora puedes iniciar sesión con la nueva contraseña.`,
      )
    } catch (error) {
      setStatus("error")
      setMessage(error instanceof Error ? error.message : "Error desconocido")
      console.error("Error al resetear contraseña:", error)
    }
  }

  const resetPasswordDirectSQL = async () => {
    try {
      setStatus("loading")
      setMessage("Actualizando contraseña directamente...")

      // Hashear la contraseña
      const hashedPassword = await hashPassword(password)

      // Actualizar directamente con SQL
      const { error } = await supabase.rpc("update_admin_password", {
        admin_email: email,
        new_password: hashedPassword,
      })

      if (error) {
        throw new Error(`Error al actualizar contraseña: ${error.message}`)
      }

      setStatus("success")
      setMessage(
        `Contraseña actualizada exitosamente para ${email}. Ahora puedes iniciar sesión con la nueva contraseña.`,
      )
    } catch (error) {
      setStatus("error")
      setMessage(error instanceof Error ? error.message : "Error desconocido")
      console.error("Error al resetear contraseña:", error)
    }
  }

  return (
    <div className="container mx-auto py-10">
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Resetear Contraseña de Administrador</CardTitle>
          <CardDescription>Actualiza la contraseña del administrador para poder iniciar sesión</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email del Administrador</Label>
            <Input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@arttendesign.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Nueva Contraseña</Label>
            <Input
              id="password"
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña"
            />
            <p className="text-xs text-gray-500">Esta será la nueva contraseña para el administrador.</p>
          </div>

          {status === "success" && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertTitle>¡Éxito!</AlertTitle>
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}

          {status === "error" && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex flex-col space-y-2">
          <Button className="w-full" onClick={resetPassword} disabled={status === "loading"}>
            {status === "loading" ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Actualizando...
              </>
            ) : (
              "Actualizar Contraseña"
            )}
          </Button>
          <Button variant="outline" className="w-full" onClick={resetPasswordDirectSQL} disabled={status === "loading"}>
            Método Alternativo
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
