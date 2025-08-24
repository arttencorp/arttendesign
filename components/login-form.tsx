"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/contexts/auth-context"

const formSchema = z.object({
  email: z.string().email({
    message: "Por favor ingresa un correo electrónico válido.",
  }),
  password: z.string().min(6, {
    message: "La contraseña debe tener al menos 6 caracteres.",
  }),
})

export function LoginForm() {
  const router = useRouter()
  const { login, user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  // Si el usuario ya está autenticado, redirigir al dashboard correspondiente
  useEffect(() => {
    // Solo redirigir si hay un usuario y no estamos ya en proceso de redirección
    if (user && !isLoading && !redirectUrl) {
      console.log("Usuario ya autenticado, redirigiendo a:", `/dashboard/${user.role}`)
      router.push(`/dashboard/${user.role}`)
    }
  }, [user, router, isLoading, redirectUrl])

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setError("")

    try {
      console.log("Iniciando proceso de login con:", values.email)
      // Intentar iniciar sesión sin especificar un rol
      const result = await login(values.email, values.password)

      if (result.success && result.role) {
        // Guardar la URL de redirección
        const url = `/dashboard/${result.role}`
        console.log("Login exitoso, redirigiendo a:", url)

        // Redirigir según el rol del usuario - usar push en lugar de setTimeout
        router.push(url)
        return
      }

      // Si no funciona, mostrar error
      setError("Credenciales incorrectas. Por favor, verifica tu email y contraseña.")
    } catch (error) {
      console.error("Error de inicio de sesión:", error)
      setError("Ha ocurrido un error al iniciar sesión. Por favor, inténtalo de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  // Si hay una URL de redirección, mostrar mensaje
  if (redirectUrl) {
    return (
      <div className="text-center p-4">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-500" />
        <p className="mt-2 text-white">Redirigiendo a {redirectUrl}...</p>
        <Button onClick={() => router.push(redirectUrl)} className="mt-4 bg-blue-600 hover:bg-blue-700">
          Haz clic aquí si no eres redirigido automáticamente
        </Button>
      </div>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <Alert variant="destructive" className="bg-red-900/20 border-red-800 text-red-100">
            <AlertCircle className="h-4 w-4 text-red-400" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-white">Correo electrónico</FormLabel>
              <FormControl>
                <Input
                  placeholder="tu@email.com"
                  {...field}
                  className="bg-black/30 border-white/20 text-white"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-white">Contraseña</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    {...field}
                    className="bg-black/30 border-white/20 text-white pr-10"
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 py-2 text-gray-400 hover:text-white"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    <span className="sr-only">{showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}</span>
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Iniciando sesión...
            </>
          ) : (
            "Iniciar sesión"
          )}
        </Button>

        <div className="text-center text-sm text-gray-400">
          ¿No tienes una cuenta?{" "}
          <Link href="/register" className="text-blue-400 hover:underline">
            Regístrate aquí
          </Link>
        </div>
      </form>
    </Form>
  )
}
