"use server"

import { supabase } from "./supabase"
import type { UserRole } from "@/contexts/auth-context"

export interface WhitelistEntry {
  id: string
  email: string
  role: UserRole
  created_at: string
  used: boolean
  invited_by: string | null
}

// Función para verificar si un email está en la whitelist para un rol específico
export async function checkWhitelist(email: string, role: UserRole): Promise<boolean> {
  try {
    // Si es gerencia@arttenlab.com, permitir siempre (para desarrollo)
    if (email === "gerencia@arttenlab.com" && role === "admin") {
      return true
    }

    // Verificar en la tabla whitelist
    const { data, error } = await supabase
      .from("whitelist")
      .select("*")
      .eq("email", email)
      .eq("role", role)
      .eq("used", false)

    // Si hay un error o no hay datos, retornar false
    if (error || !data || data.length === 0) {
      console.log("Email no encontrado en whitelist o ya utilizado:", email)
      return false
    }

    return true
  } catch (error) {
    console.error("Error al verificar whitelist:", error)
    return false
  }
}

// Función para marcar un email como utilizado en la whitelist
export async function markWhitelistAsUsed(email: string, role: UserRole): Promise<boolean> {
  try {
    const { error } = await supabase
      .from("whitelist")
      .update({ used: true, updated_at: new Date().toISOString() })
      .eq("email", email)
      .eq("role", role)

    if (error) {
      console.error("Error al marcar email como utilizado:", error)
      return false
    }

    return true
  } catch (error) {
    console.error("Error inesperado:", error)
    return false
  }
}

// Función para añadir un email a la whitelist
export async function addToWhitelist(entry: {
  email: string
  role: UserRole
  invited_by: string | null
}): Promise<boolean> {
  try {
    // Verificar si ya existe
    const { data: existingEntry } = await supabase
      .from("whitelist")
      .select("id")
      .eq("email", entry.email)
      .eq("role", entry.role)
      .single()

    if (existingEntry) {
      // Si existe pero está marcado como usado, actualizarlo a no usado
      const { error: updateError } = await supabase
        .from("whitelist")
        .update({ used: false, updated_at: new Date().toISOString() })
        .eq("id", existingEntry.id)

      if (updateError) {
        console.error("Error al actualizar whitelist:", updateError)
        return false
      }
      return true
    }

    // Si no existe, crear nueva entrada
    const { error } = await supabase.from("whitelist").insert({
      email: entry.email,
      role: entry.role,
      invited_by: entry.invited_by,
      used: false,
    })

    if (error) {
      console.error("Error al añadir a whitelist:", error)
      return false
    }

    return true
  } catch (error) {
    console.error("Error inesperado:", error)
    return false
  }
}

// Función para obtener todos los emails en la whitelist
export async function getWhitelistEntries(): Promise<WhitelistEntry[]> {
  try {
    const { data, error } = await supabase.from("whitelist").select("*").order("created_at", { ascending: false })

    if (error) {
      console.error("Error al obtener whitelist:", error)
      return []
    }

    return (data || []) as WhitelistEntry[]
  } catch (error) {
    console.error("Error inesperado:", error)
    return []
  }
}

// Función para eliminar un email de la whitelist
export async function removeFromWhitelist(id: string): Promise<boolean> {
  try {
    const { error } = await supabase.from("whitelist").delete().eq("id", id)

    if (error) {
      console.error("Error al eliminar de whitelist:", error)
      return false
    }

    return true
  } catch (error) {
    console.error("Error inesperado:", error)
    return false
  }
}
