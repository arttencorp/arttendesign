"use client"

import { useState, useEffect, useRef } from "react"
import { Search, MessageSquare } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import { getUserChats, countUnreadMessages, subscribeToChats } from "@/lib/chat-service"
import { supabase } from "@/lib/supabase"

interface ChatPreview {
  id: string
  project_id: string
  client_id: string
  designer_id: string
  last_message: string | null
  last_message_at: string | null
  proyectos: {
    id: string
    title: string
  }
  client: {
    id: string
    first_name: string
    last_name: string
    email: string
  }
  designer: {
    id: string
    first_name: string
    last_name: string
    email: string
    specialty: string | null
  }
  unreadCount: number
}

interface ChatListProps {
  onSelectChat: (chat: {
    projectId: string
    recipientId: string
    recipientName: string
    recipientAvatar?: string
    projectTitle: string
  }) => void
  selectedProjectId?: string
}

export function ChatList({ onSelectChat, selectedProjectId }: ChatListProps) {
  const { user } = useAuth()
  const [chats, setChats] = useState<ChatPreview[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  // Usar refs para mantener referencias a las suscripciones
  const chatSubscriptionRef = useRef<{ unsubscribe: () => void } | null>(null)
  const messageChannelRef = useRef<{ unsubscribe: () => void } | null>(null)

  // Cargar chats
  useEffect(() => {
    const loadChats = async () => {
      if (!user) return

      setIsLoading(true)
      try {
        const userRole = user.role === "admin" ? "cliente" : user.role
        const chatsData = await getUserChats(user.id, userRole as "cliente" | "disenador")

        // Verificar que los datos tengan la estructura esperada
        const validChats = chatsData.filter((chat) => chat.proyectos && chat.client && chat.designer)

        // Obtener conteo de mensajes no leídos para cada chat
        const chatsWithUnreadCount = await Promise.all(
          validChats.map(async (chat) => {
            const unreadCount = await countUnreadMessages(chat.project_id, user.id)
            return { ...chat, unreadCount }
          }),
        )

        setChats(chatsWithUnreadCount)
      } catch (error) {
        console.error("Error loading chats:", error)
      } finally {
        setIsLoading(false)
      }
    }

    // Limpiar suscripciones anteriores antes de crear nuevas
    if (chatSubscriptionRef.current) {
      chatSubscriptionRef.current.unsubscribe()
      chatSubscriptionRef.current = null
    }

    if (messageChannelRef.current) {
      messageChannelRef.current.unsubscribe()
      messageChannelRef.current = null
    }

    loadChats()

    // Suscribirse a actualizaciones de chats y mensajes
    if (user) {
      const userRole = user.role === "admin" ? "cliente" : user.role
      const userId = user.id

      // Suscripción para actualizaciones de lista de chats con un ID único
      chatSubscriptionRef.current = subscribeToChats(userId, userRole as "cliente" | "disenador", () => {
        loadChats()
      })

      // Crear un canal para escuchar todos los mensajes nuevos con un ID único
      const channelId = `new_messages_${userId}_${Date.now()}`
      messageChannelRef.current = supabase
        .channel(channelId)
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "mensajes",
            filter: `recipient_id=eq.${userId}`,
          },
          () => {
            // Actualizar contadores al recibir un nuevo mensaje
            loadChats()
          },
        )
        .subscribe()
    }

    // Limpieza al desmontar
    return () => {
      if (chatSubscriptionRef.current) {
        chatSubscriptionRef.current.unsubscribe()
        chatSubscriptionRef.current = null
      }

      if (messageChannelRef.current) {
        messageChannelRef.current.unsubscribe()
        messageChannelRef.current = null
      }
    }
  }, [user])

  // Filtrar chats por búsqueda
  const filteredChats = chats.filter((chat) => {
    const isClient = user?.role === "disenador"
    const recipientName = isClient
      ? `${chat.client.first_name} ${chat.client.last_name}`
      : `${chat.designer.first_name} ${chat.designer.last_name}`

    return (
      recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chat.proyectos.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  const handleSelectChat = (chat: ChatPreview) => {
    const isClient = user?.role === "disenador"

    onSelectChat({
      projectId: chat.project_id,
      recipientId: isClient ? chat.client.id : chat.designer.id,
      recipientName: isClient
        ? `${chat.client.first_name} ${chat.client.last_name}`
        : `${chat.designer.first_name} ${chat.designer.last_name}`,
      projectTitle: chat.proyectos.title,
    })
  }

  return (
    <div className="h-full flex flex-col bg-background/30 backdrop-blur-md border border-white/20 rounded-lg overflow-hidden">
      <div className="p-4 border-b border-white/10">
        <h2 className="text-xl font-semibold mb-4">Mensajes</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar conversaciones..."
            className="pl-10 bg-background/50 backdrop-blur-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex justify-center items-center h-32">
            <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
          </div>
        ) : filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center p-4">
            {searchTerm ? (
              <>
                <Search className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No se encontraron resultados</h3>
                <p className="text-muted-foreground">No hay conversaciones que coincidan con "{searchTerm}"</p>
              </>
            ) : (
              <>
                <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No hay conversaciones</h3>
                <p className="text-muted-foreground">
                  {user?.role === "cliente"
                    ? "Cuando un profesional sea asignado a tu proyecto, podrás iniciar una conversación."
                    : "Cuando seas asignado a un proyecto, podrás iniciar una conversación con el cliente."}
                </p>
              </>
            )}
          </div>
        ) : (
          <div className="divide-y divide-white/10">
            {filteredChats.map((chat) => {
              const isClient = user?.role === "disenador"
              const recipientName = isClient
                ? `${chat.client.first_name} ${chat.client.last_name}`
                : `${chat.designer.first_name} ${chat.designer.last_name}`

              return (
                <div
                  key={chat.id}
                  className={`p-4 cursor-pointer transition-colors duration-200 hover:bg-muted/20 ${
                    selectedProjectId === chat.project_id ? "bg-muted/30" : ""
                  }`}
                  onClick={() => handleSelectChat(chat)}
                >
                  <div className="flex gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/placeholder.svg" alt={recipientName} />
                      <AvatarFallback>{recipientName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h3 className="font-medium truncate">{recipientName}</h3>
                        {chat.last_message_at && (
                          <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                            {formatDistanceToNow(new Date(chat.last_message_at), {
                              addSuffix: false,
                              locale: es,
                            })}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs bg-primary/10 truncate max-w-[120px]">
                          {chat.proyectos.title}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        {chat.last_message ? (
                          <p className="text-sm text-muted-foreground truncate">{chat.last_message}</p>
                        ) : (
                          <p className="text-sm text-muted-foreground italic">No hay mensajes aún</p>
                        )}
                        {chat.unreadCount > 0 && <Badge className="ml-2 bg-primary">{chat.unreadCount}</Badge>}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
