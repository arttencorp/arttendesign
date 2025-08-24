"use client"

import { useEffect } from "react"

export default function AdminInitializer() {
  // Inicializar el administrador en el cliente
  useEffect(() => {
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
  }, [])

  // Este componente no renderiza nada
  return null
}
