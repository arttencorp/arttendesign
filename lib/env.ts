// Validación de variables de entorno
export function validateEnv() {
  const requiredEnvVars = ["SUPABASE_URL", "SUPABASE_ANON_KEY", "RESEND_API_KEY"]

  const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar])

  if (missingEnvVars.length > 0) {
    console.warn(`⚠️ Faltan las siguientes variables de entorno: ${missingEnvVars.join(", ")}`)
    return false
  }

  return true
}

// Función para obtener una variable de entorno con validación
export function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] || defaultValue

  if (!value) {
    console.warn(`⚠️ Variable de entorno ${key} no encontrada`)
  }

  return value || ""
}
