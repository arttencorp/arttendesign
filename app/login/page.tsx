"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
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
            <Alert className="mb-4 bg-blue-900/20 border-blue-800 text-blue-100">
              <AlertCircle className="h-4 w-4 text-blue-400" />
              <AlertDescription className="text-xs">
                Inicia sesión con tus credenciales. Si no tienes una cuenta, puedes{" "}
                <Button asChild variant="link" className="text-blue-400 hover:text-blue-300 p-0 h-auto">
                  <Link href="/register">registrarte aquí</Link>
                </Button>{" "}
                o contactarnos por WhatsApp.
              </AlertDescription>
            </Alert>

            <LoginForm />
          </CardContent>
          <CardFooter className="flex justify-center">
            <Button asChild variant="link" className="text-blue-400 hover:text-blue-300">
              <a href="https://wa.me/51972728663" target="_blank" rel="noopener noreferrer">
                Contactar por WhatsApp
              </a>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
