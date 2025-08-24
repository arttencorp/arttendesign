"use client"

import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { AuthProvider } from "@/contexts/auth-context"
import { useEffect } from "react"

const inter = Inter({ subsets: ["latin"] })

function initializeAdmin() {
  // Verificar si hay usuarios en localStorage
  const users = JSON.parse(localStorage.getItem("users") || "[]")

  // Verificar si el administrador ya existe
  const adminExists = users.some((user: any) => user.email === "gerencia@arttenlab.com")

  if (!adminExists) {
    // Crear el administrador
    const adminUser = {
      id: "admin-1",
      firstName: "Admin",
      lastName: "ArttenLab",
      email: "gerencia@arttenlab.com",
      password: "Nariz_041",
      role: "admin",
    }

    // Añadir el administrador a la lista de usuarios
    users.push(adminUser)
    localStorage.setItem("users", JSON.stringify(users))
  }
}

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Inicializar el administrador en el cliente
  useEffect(() => {
    initializeAdmin()
  }, [])

  return (
    <html lang="es" className="scroll-smooth dark">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
