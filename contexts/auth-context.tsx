"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"

// Actualizar el tipo UserRole para incluir el rol de administrador
export type UserRole = "cliente" | "disenador" | "admin"

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  specialty?: string
  portfolio?: string
  company?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; role?: UserRole }>
  register: (userData: Omit<User, "id"> & { password: string }) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Mejorar el useEffect inicial para cargar el usuario de forma más robusta
  useEffect(() => {
    const loadUser = () => {
      try {
        const storedUser = localStorage.getItem("currentUser")
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser)
          console.log("Usuario cargado desde localStorage:", parsedUser)
          setUser(parsedUser)
        }
      } catch (error) {
        console.error("Error al cargar usuario desde localStorage:", error)
        // En caso de error, limpiar el localStorage para evitar problemas futuros
        localStorage.removeItem("currentUser")
      } finally {
        setIsLoading(false)
      }
    }

    // Pequeño retraso para asegurar que el DOM esté listo
    const timer = setTimeout(loadUser, 100)
    return () => clearTimeout(timer)
  }, [])

  // Simulación de login sin Supabase
  const login = async (email: string, password: string): Promise<{ success: boolean; role?: UserRole }> => {
    setIsLoading(true)

    try {
      console.log(`Intentando iniciar sesión con email: ${email}`)

      // Simulación de autenticación
      // En un entorno real, esto sería una llamada a la API
      const mockUsers = [
        {
          id: "1",
          email: "cliente@example.com",
          firstName: "Cliente",
          lastName: "Demo",
          role: "cliente" as UserRole,
        },
        {
          id: "2",
          email: "disenador@example.com",
          firstName: "Diseñador",
          lastName: "Demo",
          role: "disenador" as UserRole,
        },
        {
          id: "3",
          email: "admin@example.com",
          firstName: "Admin",
          lastName: "Demo",
          role: "admin" as UserRole,
        },
      ]

      // Buscar usuario por email
      const loggedUser = mockUsers.find((u) => u.email === email)

      if (!loggedUser) {
        console.log(`Inicio de sesión fallido`)
        return { success: false }
      }

      // Guardar en estado y localStorage
      console.log("Guardando usuario en estado y localStorage:", loggedUser)
      setUser(loggedUser)
      localStorage.setItem("currentUser", JSON.stringify(loggedUser))

      console.log(`Usuario autenticado como ${loggedUser.role}`)
      return { success: true, role: loggedUser.role }
    } catch (error) {
      console.error(`Error en login:`, error)
      return { success: false }
    } finally {
      setIsLoading(false)
    }
  }

  // Simulación de registro sin Supabase
  const register = async (userData: Omit<User, "id"> & { password: string }): Promise<boolean> => {
    setIsLoading(true)

    try {
      // Simulación de registro
      // En un entorno real, esto sería una llamada a la API
      const newUser = {
        id: Math.random().toString(36).substring(2, 11),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: userData.role,
      }

      // Guardar en estado y localStorage
      setUser(newUser)
      localStorage.setItem("currentUser", JSON.stringify(newUser))

      // Redirigir según el rol
      router.push(`/dashboard/${userData.role}`)
      return true
    } catch (error) {
      console.error(`Error en registro:`, error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // Función para cerrar sesión
  const logout = () => {
    setUser(null)
    localStorage.removeItem("currentUser")
    router.push("/")
  }

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>{children}</AuthContext.Provider>
}

// Hook personalizado para usar el contexto
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider")
  }
  return context
}
