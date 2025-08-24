import { supabase } from "../lib/supabase"

async function initializeWhitelist() {
  console.log("Inicializando whitelist...")

  try {
    // Verificar si la tabla whitelist existe
    const { error: checkError } = await supabase.from("whitelist").select("id").limit(1)

    if (checkError && checkError.message.includes("relation") && checkError.message.includes("does not exist")) {
      console.log("La tabla whitelist no existe. Creándola...")

      // Crear la tabla whitelist
      const { error: createError } = await supabase.rpc("create_whitelist_table")

      if (createError) {
        console.error("Error al crear la tabla whitelist:", createError)
        return
      }

      console.log("Tabla whitelist creada exitosamente")
    } else if (checkError) {
      console.error("Error al verificar la tabla whitelist:", checkError)
      return
    } else {
      console.log("La tabla whitelist ya existe")
    }

    // Añadir emails de prueba a la whitelist
    const emails = [
      { email: "cliente@ejemplo.com", role: "cliente", invited_by: "system" },
      { email: "disenador@ejemplo.com", role: "disenador", invited_by: "system" },
      { email: "admin@arttendesign.com", role: "admin", invited_by: "system" },
    ]

    for (const entry of emails) {
      const { error: insertError } = await supabase.from("whitelist").insert(entry).select()

      if (insertError && !insertError.message.includes("duplicate key")) {
        console.error(`Error al añadir ${entry.email} a la whitelist:`, insertError)
      } else {
        console.log(`Email ${entry.email} añadido a la whitelist como ${entry.role}`)
      }
    }

    console.log("Inicialización de whitelist completada")
  } catch (error) {
    console.error("Error inesperado:", error)
  }
}

// Ejecutar la función
initializeWhitelist()
