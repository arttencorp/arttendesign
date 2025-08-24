"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from "@/components/ui/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TestEmailTemplatesPage() {
  const [email, setEmail] = useState("")
  const [firstName, setFirstName] = useState("")
  const [role, setRole] = useState("cliente")
  const [loading, setLoading] = useState(false)
  const [templateType, setTemplateType] = useState("welcome")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/test-email-templates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          firstName,
          role,
          templateType,
        }),
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Correo enviado",
          description: `Se ha enviado un correo de prueba a ${email}`,
        })
      } else {
        toast({
          title: "Error",
          description: data.error || "No se pudo enviar el correo",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error al enviar correo:", error)
      toast({
        title: "Error",
        description: "Ocurrió un error al enviar el correo",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-10">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Probar Plantillas de Correo</CardTitle>
          <CardDescription>Envía correos de prueba para verificar las diferentes plantillas</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico de destino</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="correo@ejemplo.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="firstName">Nombre</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Nombre del usuario"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Tipo de plantilla</Label>
                <Tabs value={templateType} onValueChange={setTemplateType} className="w-full">
                  <TabsList className="grid grid-cols-4 w-full">
                    <TabsTrigger value="welcome">Bienvenida</TabsTrigger>
                    <TabsTrigger value="confirm">Confirmar</TabsTrigger>
                    <TabsTrigger value="reset">Restablecer</TabsTrigger>
                    <TabsTrigger value="changed">Actualizada</TabsTrigger>
                  </TabsList>
                  <TabsContent value="welcome" className="pt-4">
                    <p className="text-sm text-gray-500">Correo de bienvenida enviado después del registro exitoso.</p>
                    <div className="mt-4">
                      <Label>Rol del usuario</Label>
                      <RadioGroup value={role} onValueChange={setRole} className="flex flex-col space-y-1 mt-2">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="cliente" id="cliente" />
                          <Label htmlFor="cliente">Cliente</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="disenador" id="disenador" />
                          <Label htmlFor="disenador">Diseñador</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="admin" id="admin" />
                          <Label htmlFor="admin">Administrador</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </TabsContent>
                  <TabsContent value="confirm" className="pt-4">
                    <p className="text-sm text-gray-500">Correo para confirmar la dirección de email del usuario.</p>
                  </TabsContent>
                  <TabsContent value="reset" className="pt-4">
                    <p className="text-sm text-gray-500">Correo para restablecer la contraseña olvidada.</p>
                  </TabsContent>
                  <TabsContent value="changed" className="pt-4">
                    <p className="text-sm text-gray-500">Confirmación de que la contraseña ha sido cambiada.</p>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            <div className="mt-6">
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Enviando..." : "Enviar Correo de Prueba"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
