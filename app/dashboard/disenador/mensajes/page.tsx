"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { MessageSquare } from "lucide-react"
import ProfessionalDashboardLayout from "@/components/layouts/designer-dashboard-layout"
import { ChatList } from "@/components/chat/chat-list"
import { ChatWindow } from "@/components/chat/chat-window"
import { useAuth } from "@/contexts/auth-context"
import { supabase } from "@/lib/supabase"

interface ChatInfo {
  projectId: string
  recipientId: string
  recipientName: string
  recipientAvatar?: string
  projectTitle: string
}

export default function DesignerMessages() {
  const { user } = useAuth()
  const searchParams = useSearchParams()
  const projectId = searchParams.get("project")

  const [selectedChat, setSelectedChat] = useState<ChatInfo | null>(null)
  const [initialLoad, setInitialLoad] = useState(true)

  // Si hay un projectId en la URL, seleccionar ese chat
  useEffect(() => {
    const loadProjectChat = async () => {
      if (projectId && initialLoad && user) {
        try {
          // Obtener información del proyecto
          const { data: project } = await supabase
            .from("proyectos")
            .select(`
              id,
              title,
              client_id,
              usuarios:client_id (
                id,
                first_name,
                last_name
              )
            `)
            .eq("id", projectId)
            .single()

          if (project && project.client_id) {
            setSelectedChat({
              projectId: project.id,
              recipientId: project.client_id,
              recipientName: `${project.usuarios.first_name} ${project.usuarios.last_name}`,
              projectTitle: project.title,
            })
          }
        } catch (error) {
          console.error("Error loading project chat:", error)
        } finally {
          setInitialLoad(false)
        }
      }
    }

    loadProjectChat()
  }, [projectId, initialLoad, user])

  const handleSelectChat = (chat: ChatInfo) => {
    setSelectedChat(chat)
  }

  return (
    <ProfessionalDashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
        <div className="md:col-span-1">
          <ChatList onSelectChat={handleSelectChat} selectedProjectId={selectedChat?.projectId} />
        </div>

        <div className="md:col-span-2">
          {selectedChat ? (
            <ChatWindow
              projectId={selectedChat.projectId}
              recipientId={selectedChat.recipientId}
              recipientName={selectedChat.recipientName}
              recipientAvatar={selectedChat.recipientAvatar}
              projectTitle={selectedChat.projectTitle}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full bg-background/30 backdrop-blur-md border border-white/20 rounded-lg p-6 text-center">
              <MessageSquare className="h-16 w-16 text-muted-foreground mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Selecciona una conversación</h2>
              <p className="text-muted-foreground max-w-md">
                Selecciona una conversación de la lista para ver los mensajes o espera a que un cliente te asigne a un
                proyecto para iniciar una conversación.
              </p>
            </div>
          )}
        </div>
      </div>
    </ProfessionalDashboardLayout>
  )
}
