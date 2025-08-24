import { supabase } from "./supabase"

export async function setupChatTables() {
  try {
    // Verificar si la tabla mensajes existe
    const { data: tableExists, error: checkError } = await supabase.from("mensajes").select("id").limit(1)

    // Si hay error o la tabla no existe, crearla
    if (checkError) {
      // Crear tabla de mensajes
      await supabase.rpc("create_chat_tables", {})
    }

    return { success: true }
  } catch (error) {
    console.error("Error setting up chat tables:", error)
    return { success: false, error }
  }
}

// Crear stored procedure en Supabase para inicializar las tablas
/*
-- Esta función debe ser creada en la consola SQL de Supabase
CREATE OR REPLACE FUNCTION create_chat_tables()
RETURNS void AS $$
BEGIN
  -- Crear tabla de chats si no existe
  CREATE TABLE IF NOT EXISTS chats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES proyectos(id) ON DELETE CASCADE,
    client_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    designer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    last_message TEXT,
    last_message_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT unique_project_chat UNIQUE (project_id)
  );

  -- Crear tabla de mensajes si no existe
  CREATE TABLE IF NOT EXISTS mensajes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES proyectos(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    recipient_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );

  -- Crear índices para optimizar consultas
  CREATE INDEX IF NOT EXISTS idx_mensajes_project ON mensajes(project_id);
  CREATE INDEX IF NOT EXISTS idx_mensajes_recipient_read ON mensajes(recipient_id, read) WHERE read = FALSE;
  CREATE INDEX IF NOT EXISTS idx_chats_client ON chats(client_id);
  CREATE INDEX IF NOT EXISTS idx_chats_designer ON chats(designer_id);
END;
$$ LANGUAGE plpgsql;
*/
