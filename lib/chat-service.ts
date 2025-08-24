import { supabase } from "./supabase"
import type { Database } from "./database.types"

type Message = Database["public"]["Tables"]["mensajes"]["Row"]
type Chat = Database["public"]["Tables"]["chats"]["Row"]

// Crear un nuevo chat
export async function createChat(projectId: string, clientId: string, designerId: string) {
  try {
    // Verificar si ya existe un chat para este proyecto
    const { data: existingChat } = await supabase.from("chats").select("id").eq("project_id", projectId).single()

    if (existingChat) {
      return { id: existingChat.id }
    }

    // Crear nuevo chat
    const { data, error } = await supabase
      .from("chats")
      .insert({
        project_id: projectId,
        client_id: clientId,
        designer_id: designerId,
        last_message_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error("Error creating chat:", error)
    throw error
  }
}

// Obtener chats para un usuario
export async function getUserChats(userId: string, userRole: "cliente" | "disenador") {
  try {
    const column = userRole === "cliente" ? "client_id" : "designer_id"

    // Modificamos la consulta para usar correctamente las relaciones
    const { data, error } = await supabase
      .from("chats")
      .select(`
        *,
        proyectos:project_id (
          id,
          title,
          client_id,
          designer_id
        ),
        client:client_id (
          id,
          first_name,
          last_name,
          email
        ),
        designer:designer_id (
          id,
          first_name,
          last_name,
          email,
          specialty
        )
      `)
      .eq(column, userId)
      .order("last_message_at", { ascending: false })

    if (error) throw error
    return data
  } catch (error) {
    console.error("Error fetching user chats:", error)
    return []
  }
}

// Obtener mensajes de un chat
export async function getChatMessages(projectId: string) {
  try {
    const { data, error } = await supabase
      .from("mensajes")
      .select(`
        *,
        sender:sender_id (
          id,
          first_name,
          last_name,
          email,
          role
        )
      `)
      .eq("project_id", projectId)
      .order("created_at", { ascending: true })

    if (error) throw error
    return data
  } catch (error) {
    console.error("Error fetching chat messages:", error)
    return []
  }
}

// Enviar un mensaje
export async function sendMessage(projectId: string, senderId: string, recipientId: string, content: string) {
  try {
    // Insertar mensaje
    const { data: message, error: messageError } = await supabase
      .from("mensajes")
      .insert({
        project_id: projectId,
        sender_id: senderId,
        recipient_id: recipientId,
        content,
        read: false,
      })
      .select()
      .single()

    if (messageError) throw messageError

    // Actualizar último mensaje en el chat
    const { error: chatError } = await supabase
      .from("chats")
      .update({
        last_message: content,
        last_message_at: new Date().toISOString(),
      })
      .eq("project_id", projectId)

    if (chatError) throw chatError

    return message
  } catch (error) {
    console.error("Error sending message:", error)
    throw error
  }
}

// Marcar mensajes como leídos
export async function markMessagesAsRead(projectId: string, recipientId: string) {
  try {
    const { data, error } = await supabase
      .from("mensajes")
      .update({ read: true })
      .eq("project_id", projectId)
      .eq("recipient_id", recipientId)
      .eq("read", false)
      .select()

    if (error) throw error
    return data
  } catch (error) {
    console.error("Error marking messages as read:", error)
    return []
  }
}

// Contar mensajes no leídos
export async function countUnreadMessages(projectId: string, userId: string) {
  try {
    const { count, error } = await supabase
      .from("mensajes")
      .select("*", { count: "exact", head: true })
      .eq("project_id", projectId)
      .eq("recipient_id", userId)
      .eq("read", false)

    if (error) throw error
    return count || 0
  } catch (error) {
    console.error("Error counting unread messages:", error)
    return 0
  }
}

// Suscribirse a nuevos mensajes con ID de canal único
export function subscribeToMessages(projectId: string, callback: (message: Message & { sender?: any }) => void) {
  // Crear un ID único para el canal
  const channelId = `messages_${projectId}_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`

  return supabase
    .channel(channelId)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "mensajes",
        filter: `project_id=eq.${projectId}`,
      },
      async (payload) => {
        const message = payload.new as Message

        // Obtener datos del remitente para nuevos mensajes
        const { data: sender } = await supabase
          .from("usuarios")
          .select("id, first_name, last_name, email, role")
          .eq("id", message.sender_id)
          .single()

        // Incluir datos del remitente en el callback
        callback({ ...message, sender })
      },
    )
    .subscribe()
}

// Suscribirse a actualizaciones de mensajes con ID de canal único
export function subscribeToMessageUpdates(projectId: string, callback: (message: Message) => void) {
  // Crear un ID único para el canal
  const channelId = `message_updates_${projectId}_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`

  return supabase
    .channel(channelId)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "mensajes",
        filter: `project_id=eq.${projectId}`,
      },
      (payload) => {
        callback(payload.new as Message)
      },
    )
    .subscribe()
}

// Suscribirse a actualizaciones de chats con ID de canal único
export function subscribeToChats(userId: string, userRole: "cliente" | "disenador", callback: (chat: Chat) => void) {
  const column = userRole === "cliente" ? "client_id" : "designer_id"

  // Crear un ID único para el canal
  const channelId = `chats_${userId}_${userRole}_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`

  return supabase
    .channel(channelId)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "chats",
        filter: `${column}=eq.${userId}`,
      },
      (payload) => {
        callback(payload.new as Chat)
      },
    )
    .subscribe()
}

// Agregar una función para verificar si un usuario está en línea
export async function isUserOnline(userId: string) {
  try {
    const { data, error } = await supabase.from("user_status").select("online").eq("user_id", userId).single()

    if (error) return false
    return data?.online || false
  } catch {
    return false
  }
}
