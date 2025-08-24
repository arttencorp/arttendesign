"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Send, Paperclip, ImageIcon, MoreVertical } from "@/components/icons"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/contexts/auth-context"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import {
  getChatMessages,
  sendMessage,
  markMessagesAsRead,
  subscribeToMessages,
  subscribeToMessageUpdates,
} from "@/lib/chat-service"

interface Message {
  id: string
  sender_id: string
  content: string
  created_at: string
  read: boolean
  sender?: {
    id: string
    first_name: string
    last_name: string
    email: string
    role: string
  }
  project_id?: string
  recipient_id?: string
}

interface ChatWindowProps {
  projectId: string
  recipientId: string
  recipientName: string
  recipientAvatar?: string
  projectTitle: string
}

export function ChatWindow({ projectId, recipientId, recipientName, recipientAvatar, projectTitle }: ChatWindowProps) {
  const { user } = useAuth()
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  // Referencias para las suscripciones
  const messageSubscriptionRef = useRef<{ unsubscribe: () => void } | null>(null)
  const messageUpdateSubscriptionRef = useRef<{ unsubscribe: () => void } | null>(null)
  // Referencia para los IDs de mensajes locales
  const localMessageIdsRef = useRef<string[]>([])

  // Cargar mensajes
  useEffect(() => {
    const loadMessages = async () => {
      if (!user) return

      setIsLoading(true)
      try {
        const messagesData = await getChatMessages(projectId)
        setMessages(messagesData)

        // Marcar mensajes como leídos
        await markMessagesAsRead(projectId, user.id)
      } catch (error) {
        console.error("Error loading messages:", error)
      } finally {
        setIsLoading(false)
      }
    }

    // Limpiar suscripciones anteriores
    if (messageSubscriptionRef.current) {
      messageSubscriptionRef.current.unsubscribe()
      messageSubscriptionRef.current = null
    }

    if (messageUpdateSubscriptionRef.current) {
      messageUpdateSubscriptionRef.current.unsubscribe()
      messageUpdateSubscriptionRef.current = null
    }

    loadMessages()

    // Suscribirse a nuevos mensajes
    if (user) {
      // Crear canales con IDs únicos para evitar conflictos
      const newMsgChannelId = `messages_${projectId}_${user.id}_${Date.now()}`
      const updateMsgChannelId = `message_updates_${projectId}_${user.id}_${Date.now()}`

      messageSubscriptionRef.current = subscribeToMessages(projectId, async (newMessage) => {
        // Evitar duplicación de mensajes enviados localmente
        if (localMessageIdsRef.current.includes(newMessage.id)) {
          localMessageIdsRef.current = localMessageIdsRef.current.filter((id) => id !== newMessage.id)
          return
        }

        // Si el mensaje es para este usuario, marcarlo como leído inmediatamente
        if (newMessage.recipient_id === user.id) {
          await markMessagesAsRead(projectId, user.id)
        }

        // Enriquecer el mensaje con datos del remitente si no los tiene
        let enrichedMessage = newMessage
        if (!newMessage.sender) {
          const sender =
            newMessage.sender_id === user.id
              ? {
                  id: user.id,
                  first_name: user.firstName,
                  last_name: user.lastName,
                  email: user.email,
                  role: user.role,
                }
              : {
                  id: recipientId,
                  first_name: recipientName.split(" ")[0],
                  last_name: recipientName.split(" ")[1] || "",
                  email: "",
                  role: user.role === "cliente" ? "disenador" : "cliente",
                }

          enrichedMessage = { ...newMessage, sender }
        }

        // Actualizar la lista de mensajes
        setMessages((prev) => {
          // Evitar duplicados
          if (prev.some((msg) => msg.id === enrichedMessage.id)) return prev
          return [...prev, enrichedMessage as Message]
        })
      })

      messageUpdateSubscriptionRef.current = subscribeToMessageUpdates(projectId, (updatedMessage) => {
        setMessages((prev) => prev.map((msg) => (msg.id === updatedMessage.id ? { ...msg, ...updatedMessage } : msg)))
      })
    }

    // Limpieza al desmontar
    return () => {
      if (messageSubscriptionRef.current) {
        messageSubscriptionRef.current.unsubscribe()
        messageSubscriptionRef.current = null
      }

      if (messageUpdateSubscriptionRef.current) {
        messageUpdateSubscriptionRef.current.unsubscribe()
        messageUpdateSubscriptionRef.current = null
      }
    }
  }, [projectId, user, recipientId, recipientName])

  // Scroll al último mensaje
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Enviar mensaje
  const handleSendMessage = async () => {
    if (!newMessage.trim() || !user) return

    try {
      setIsTyping(true)

      // ID temporal para actualización optimista
      const tempId = `temp_${Date.now()}`

      // Optimistic update - añadir mensaje inmediatamente a la UI
      const optimisticMessage: Message = {
        id: tempId,
        project_id: projectId,
        sender_id: user.id,
        recipient_id: recipientId,
        content: newMessage.trim(),
        created_at: new Date().toISOString(),
        read: false,
        sender: {
          id: user.id,
          first_name: user.firstName,
          last_name: user.lastName,
          email: user.email,
          role: user.role,
        },
      }

      // Actualizar UI inmediatamente
      setMessages((prev) => [...prev, optimisticMessage])
      setNewMessage("")

      // Enviar mensaje a la base de datos
      const savedMessage = await sendMessage(projectId, user.id, recipientId, newMessage.trim())

      // Guardar el ID del mensaje real para evitar duplicación
      if (savedMessage && savedMessage.id) {
        localMessageIdsRef.current.push(savedMessage.id)
      }

      // Reemplazar mensaje optimista con el real
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === tempId
            ? {
                ...savedMessage,
                sender: optimisticMessage.sender,
              }
            : msg,
        ),
      )
    } catch (error) {
      console.error("Error sending message:", error)
      // Mostrar error al usuario
      alert("Error al enviar el mensaje. Por favor intenta de nuevo.")
    } finally {
      setIsTyping(false)
    }
  }

  // Manejar tecla Enter
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex flex-col h-full bg-background/30 backdrop-blur-md border border-white/20 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-background/50">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={recipientAvatar || "/placeholder.svg"} alt={recipientName} />
            <AvatarFallback>{recipientName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-medium">{recipientName}</h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Proyecto:</span>
              <Badge variant="outline" className="text-xs bg-primary/10">
                {projectTitle}
              </Badge>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <MoreVertical className="h-5 w-5" />
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {isLoading ? (
          <div className="flex justify-center items-center h-full">
            <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Send className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-medium mb-2">Inicia la conversación</h3>
            <p className="text-muted-foreground max-w-md">
              Este es el inicio de tu conversación con {recipientName}. Envía un mensaje para comenzar a colaborar en tu
              proyecto.
            </p>
          </div>
        ) : (
          <>
            {messages.map((message) => {
              const isMine = message.sender_id === user?.id
              const senderName = message.sender
                ? `${message.sender.first_name} ${message.sender.last_name}`
                : isMine
                  ? `${user.firstName} ${user.lastName}`
                  : recipientName

              return (
                <div key={message.id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
                  <div className="flex gap-3 max-w-[80%]">
                    {!isMine && (
                      <Avatar className="h-8 w-8 mt-1">
                        <AvatarImage src={recipientAvatar || "/placeholder.svg"} alt={senderName} />
                        <AvatarFallback>{senderName.charAt(0)}</AvatarFallback>
                      </Avatar>
                    )}
                    <div>
                      <div
                        className={`p-3 rounded-lg ${
                          isMine
                            ? "bg-primary text-primary-foreground rounded-tr-none"
                            : "bg-muted/50 backdrop-blur-sm rounded-tl-none"
                        }`}
                      >
                        <p className="whitespace-pre-wrap break-words">{message.content}</p>
                      </div>
                      <div
                        className={`flex items-center mt-1 text-xs text-muted-foreground ${isMine ? "justify-end" : "justify-start"}`}
                      >
                        <span>
                          {formatDistanceToNow(new Date(message.created_at), {
                            addSuffix: true,
                            locale: es,
                          })}
                        </span>
                        {isMine && <span className="ml-2">{message.read ? "Leído" : "Enviado"}</span>}
                      </div>
                    </div>
                    {isMine && (
                      <Avatar className="h-8 w-8 mt-1">
                        <AvatarImage src="/placeholder.svg" alt={senderName} />
                        <AvatarFallback>{senderName.charAt(0)}</AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                </div>
              )
            })}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-white/10 bg-background/50">
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="rounded-full">
            <Paperclip className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-full">
            <ImageIcon className="h-5 w-5" />
          </Button>
          <Textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribe un mensaje..."
            className="flex-1 min-h-[40px] max-h-[120px] bg-background/50 backdrop-blur-sm resize-none"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!newMessage.trim() || isTyping}
            size="icon"
            className="rounded-full bg-primary hover:bg-primary/90"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
