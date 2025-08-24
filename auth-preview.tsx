"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, EyeOff } from "lucide-react"

export default function AuthPreview() {
  const [activeTab, setActiveTab] = useState<"cliente" | "disenador">("cliente")
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-black p-4">
      <div className="w-full max-w-md">
        <Card className="border-white/10 bg-black/50 backdrop-blur-md shadow-xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center text-white">Iniciar sesión</CardTitle>
            <CardDescription className="text-center text-gray-400">
              Ingresa tus credenciales para acceder a tu cuenta
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs
              value={activeTab}
              onValueChange={(value) => setActiveTab(value as "cliente" | "disenador")}
              className="w-full mb-4"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="cliente">Cliente</TabsTrigger>
                <TabsTrigger value="disenador">Diseñador</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Correo electrónico</label>
                <Input placeholder="tu@email.com" className="bg-black/30 border-white/20 text-white" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Contraseña</label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="bg-black/30 border-white/20 text-white pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 py-2 text-gray-400 hover:text-white"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    <span className="sr-only">{showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}</span>
                  </Button>
                </div>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Iniciar sesión como {activeTab === "cliente" ? "Cliente" : "Diseñador"}
              </Button>

              <div className="text-center text-sm text-gray-400">
                ¿No tienes una cuenta?{" "}
                <a href="#" className="text-blue-400 hover:underline">
                  Regístrate aquí
                </a>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Button variant="link" className="text-blue-400 hover:text-blue-300">
              Contactar por WhatsApp
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
