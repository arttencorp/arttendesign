import { supabase } from "@/lib/supabase"

export async function debugSolicitudes() {
  try {
    // Verificar la estructura de la tabla
    const { data: tableInfo, error: tableError } = await supabase
      .from("information_schema.columns")
      .select("column_name, data_type")
      .eq("table_name", "solicitudes")

    if (tableError) {
      console.error("Error al obtener información de la tabla:", tableError)
      return { tableInfo: null, solicitudes: null, error: tableError }
    }

    // Obtener todas las solicitudes
    const { data: solicitudes, error: solicitudesError } = await supabase.from("solicitudes").select("*")

    if (solicitudesError) {
      console.error("Error al obtener solicitudes:", solicitudesError)
      return { tableInfo, solicitudes: null, error: solicitudesError }
    }

    return { tableInfo, solicitudes, error: null }
  } catch (error) {
    console.error("Error en debugSolicitudes:", error)
    return { tableInfo: null, solicitudes: null, error }
  }
}

export async function testInsertSolicitud() {
  try {
    const { data, error } = await supabase
      .from("solicitudes")
      .insert({
        project_id: "00000000-0000-0000-0000-000000000000", // ID de prueba
        professional_id: "00000000-0000-0000-0000-000000000000", // ID de prueba
        message: "Mensaje de prueba",
        status: "pending",
      })
      .select()

    return { data, error }
  } catch (error) {
    console.error("Error en testInsertSolicitud:", error)
    return { data: null, error }
  }
}
