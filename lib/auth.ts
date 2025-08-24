// Archivo de autenticación sin dependencia de Supabase

// Tipos
type User = {
  id: string
  email: string
  role: string
  first_name?: string
  last_name?: string
  [key: string]: any
}

type AuthResponse = {
  success: boolean
  user?: User
  error?: string
}

// Función para verificar credenciales (simulada)
export async function verifyCredentials(email: string, password: string): Promise<AuthResponse> {
  try {
    // En un entorno real, esto sería una llamada a la API
    // Simulación de usuarios
    const mockUsers = [
      {
        id: "1",
        email: "cliente@example.com",
        password: "password123",
        role: "cliente",
        first_name: "Cliente",
        last_name: "Demo",
      },
      {
        id: "2",
        email: "disenador@example.com",
        password: "password123",
        role: "disenador",
        first_name: "Diseñador",
        last_name: "Demo",
      },
      {
        id: "3",
        email: "admin@example.com",
        password: "password123",
        role: "admin",
        first_name: "Admin",
        last_name: "Demo",
      },
    ]

    // Buscar usuario por email
    const user = mockUsers.find((u) => u.email === email)

    // Verificar si el usuario existe y la contraseña es correcta
    if (!user || user.password !== password) {
      return {
        success: false,
        error: "Credenciales inválidas",
      }
    }

    // Eliminar la contraseña del objeto de usuario antes de devolverlo
    const { password: _, ...userWithoutPassword } = user

    return {
      success: true,
      user: userWithoutPassword,
    }
  } catch (error) {
    console.error("Error en verificación de credenciales:", error)
    return {
      success: false,
      error: "Error al verificar credenciales",
    }
  }
}

// Función para crear un nuevo usuario (simulada)
export async function createUser(userData: any): Promise<AuthResponse> {
  try {
    // En un entorno real, esto sería una llamada a la API
    // Simulación de creación de usuario
    const newUser = {
      id: Math.random().toString(36).substring(2, 11),
      email: userData.email,
      role: userData.role,
      first_name: userData.first_name || userData.firstName,
      last_name: userData.last_name || userData.lastName,
    }

    return {
      success: true,
      user: newUser,
    }
  } catch (error) {
    console.error("Error en creación de usuario:", error)
    return {
      success: false,
      error: "Error al crear usuario",
    }
  }
}

// Función para obtener el usuario actual (simulada)
export async function getCurrentUser(): Promise<User | null> {
  try {
    // En un entorno real, esto sería una verificación de sesión
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      return JSON.parse(storedUser)
    }
    return null
  } catch (error) {
    console.error("Error al obtener usuario actual:", error)
    return null
  }
}

// Función para cerrar sesión (simulada)
export async function signOut(): Promise<boolean> {
  try {
    // En un entorno real, esto sería una llamada a la API
    localStorage.removeItem("currentUser")
    return true
  } catch (error) {
    console.error("Error al cerrar sesión:", error)
    return false
  }
}
