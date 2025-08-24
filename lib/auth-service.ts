import bcrypt from "bcryptjs"
import { supabase } from "./supabase"
import type { User, UserRole } from "@/contexts/auth-context"
import { checkWhitelist } from "./whitelist-service"

// Importar el servicio de correo electrónico
import { sendWelcomeEmail, sendAdminNotification } from "./email-service"

// Número de rondas de salt para bcrypt (10-12 es un buen equilibrio entre seguridad y rendimiento)
const SALT_ROUNDS = 10

// Función para hashear una contraseña
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS)
}

// Función para comparar una contraseña con un hash
export async function comparePassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Modificar la función registerUser para enviar correo después del registro exitoso
export async function registerUser(userData: Omit<User, "id"> & { password: string }): Promise<User | null> {
  try {
    // Verificar si el email ya existe
    const { data: existingUser } = await supabase.from("usuarios").select("id").eq("email", userData.email)

    if (existingUser && existingUser.length > 0) {
      console.error("Email ya registrado:", userData.email)
      return null
    }

    // Para administradores, verificar si está en la whitelist
    if (userData.role === "admin") {
      const isWhitelisted = await checkWhitelist(userData.email, userData.role)

      // Si no está en la whitelist y no es el admin predeterminado, rechazar
      if (!isWhitelisted && userData.email !== "gerencia@arttenlab.com") {
        console.error("Email no autorizado para registro como admin:", userData.email)
        return null
      }
    }

    // Hashear la contraseña
    const hashedPassword = await hashPassword(userData.password)

    // Insertar nuevo usuario con contraseña hasheada
    const { data, error } = await supabase
      .from("usuarios")
      .insert({
        email: userData.email,
        first_name: userData.firstName,
        last_name: userData.lastName,
        password: hashedPassword, // Guardar la contraseña hasheada
        role: userData.role,
        specialty: userData.specialty || null,
        portfolio: userData.portfolio || null,
        company: userData.company || null,
      })
      .select()

    if (error || !data || data.length === 0) {
      console.error("Error al registrar:", error)
      return null
    }

    // Transformar el usuario de Supabase al formato de la aplicación
    const newUser: User = {
      id: data[0].id,
      email: data[0].email,
      firstName: data[0].first_name,
      lastName: data[0].last_name,
      role: data[0].role as UserRole,
      specialty: data[0].specialty || undefined,
      portfolio: data[0].portfolio || undefined,
      company: data[0].company || undefined,
    }

    // Enviar correo de bienvenida al usuario
    sendWelcomeEmail(newUser.email, newUser.firstName, newUser.role).catch((error) =>
      console.error("Error al enviar correo de bienvenida:", error),
    )

    // Enviar notificación al administrador
    sendAdminNotification(newUser.email, `${newUser.firstName} ${newUser.lastName}`, newUser.role).catch((error) =>
      console.error("Error al enviar notificación al administrador:", error),
    )

    return newUser
  } catch (error) {
    console.error("Error inesperado:", error)
    return null
  }
}

// Función para iniciar sesión sin especificar rol
export async function loginUser(email: string, password: string): Promise<User | null> {
  try {
    console.log(`Intentando iniciar sesión con email: ${email}`)

    // Buscar usuario por email sin filtrar por rol
    const { data, error } = await supabase.from("usuarios").select("*").eq("email", email)

    if (error) {
      console.error(`Error al buscar usuario con email ${email}:`, error)
      return null
    }

    if (!data || data.length === 0) {
      console.error(`No se encontró usuario con email ${email}`)
      return null
    }

    console.log(`Se encontraron ${data.length} usuarios con email ${email}`)

    // Verificar la contraseña para cada usuario encontrado (normalmente solo debería haber uno)
    for (const user of data) {
      console.log(`Verificando contraseña para usuario con rol: ${user.role}`)

      try {
        // Verificar si la contraseña está hasheada
        const isHashed = user.password.startsWith("$2a$") || user.password.startsWith("$2b$")
        console.log(`¿Contraseña hasheada?: ${isHashed}`)

        let passwordMatch = false

        if (isHashed) {
          // Si está hasheada, usar bcrypt para comparar
          passwordMatch = await comparePassword(password, user.password)
        } else {
          // Si no está hasheada, comparar directamente (temporal, para migración)
          passwordMatch = password === user.password

          // Si coincide, actualizar a versión hasheada
          if (passwordMatch) {
            const hashedPassword = await hashPassword(password)
            await supabase.from("usuarios").update({ password: hashedPassword }).eq("id", user.id)
            console.log(`Contraseña actualizada a formato hasheado para usuario ${user.id}`)
          }
        }

        console.log(`Resultado de verificación de contraseña: ${passwordMatch}`)

        if (passwordMatch) {
          console.log(`Inicio de sesión exitoso como ${user.role}`)

          // Transformar el usuario de Supabase al formato de la aplicación
          const loggedUser: User = {
            id: user.id,
            email: user.email,
            firstName: user.first_name,
            lastName: user.last_name,
            role: user.role as UserRole,
            specialty: user.specialty || undefined,
            portfolio: user.portfolio || undefined,
            company: user.company || undefined,
          }

          return loggedUser
        }
      } catch (compareError) {
        console.error(`Error al comparar contraseñas:`, compareError)
      }
    }

    console.error("Contraseña incorrecta para todos los usuarios encontrados")
    return null
  } catch (error) {
    console.error("Error inesperado en loginUser:", error)
    return null
  }
}

// Función para crear un usuario administrador directamente
export async function createAdminUser(
  email: string,
  firstName: string,
  lastName: string,
  password: string,
): Promise<boolean> {
  try {
    // Verificar si el email ya existe
    const { data: existingUser } = await supabase.from("usuarios").select("id").eq("email", email)

    if (existingUser && existingUser.length > 0) {
      console.error("Email ya registrado:", email)
      return false
    }

    // Hashear la contraseña
    const hashedPassword = await hashPassword(password)

    // Insertar nuevo usuario administrador
    const { error } = await supabase.from("usuarios").insert({
      email: email,
      first_name: firstName,
      last_name: lastName,
      password: hashedPassword,
      role: "admin",
    })

    if (error) {
      console.error("Error al crear administrador:", error)
      return false
    }

    return true
  } catch (error) {
    console.error("Error inesperado:", error)
    return false
  }
}

// Función para actualizar la contraseña de un usuario
export async function updateUserPassword(userId: string, newPassword: string): Promise<boolean> {
  try {
    // Hashear la nueva contraseña
    const hashedPassword = await hashPassword(newPassword)

    // Actualizar la contraseña en la base de datos
    const { error } = await supabase.from("usuarios").update({ password: hashedPassword }).eq("id", userId)

    if (error) {
      console.error("Error al actualizar contraseña:", error)
      return false
    }

    return true
  } catch (error) {
    console.error("Error inesperado:", error)
    return false
  }
}

// Función para migrar contraseñas a formato hasheado
export async function migratePasswordsToHashed(): Promise<{ success: boolean; migrated: number }> {
  let migratedCount = 0
  try {
    // Obtener todos los usuarios
    const { data: users, error: usersError } = await supabase.from("usuarios").select("*")

    if (usersError) {
      console.error("Error al obtener usuarios:", usersError)
      return { success: false, migrated: migratedCount }
    }

    // Iterar sobre cada usuario y hashear la contraseña si no está ya hasheada
    for (const user of users) {
      if (!user.password.startsWith("$2a$") && !user.password.startsWith("$2b$")) {
        const hashedPassword = await hashPassword(user.password)

        const { error: updateError } = await supabase
          .from("usuarios")
          .update({ password: hashedPassword })
          .eq("id", user.id)

        if (updateError) {
          console.error(`Error al actualizar contraseña para usuario ${user.id}:`, updateError)
        } else {
          migratedCount++
        }
      }
    }

    return { success: true, migrated: migratedCount }
  } catch (error) {
    console.error("Error durante la migración de contraseñas:", error)
    return { success: false, migrated: migratedCount }
  }
}
