"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Check, X, MessageSquare } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { createChat } from "@/lib/chat-service"
import { supabase } from "@/lib/supabase"

interface ProjectActionsProps {
  projectId: string
  clientId: string
  designerId: string | null
  applicationId?: string
  status: string
  onStatusChange?: () => void
}

export function ProjectActions({
  projectId,
  clientId,
  designerId,
  applicationId,
  status,
  onStatusChange,
}: ProjectActionsProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  // Aceptar solicitud de profesional
  const handleAcceptDesigner = async () => {
    if (!applicationId) return

    setIsLoading(true)
    try {
      // Actualizar estado de la solicitud
      const { error: updateError } = await supabase
        .from("solicitudes")
        .update({ status: "approved" })
        .eq("id", applicationId)

      if (updateError) throw updateError

      // Actualizar proyecto con el diseñador asignado
      const { data: application } = await supabase
        .from("solicitudes")
        .select("professional_id")
        .eq("id", applicationId)
        .single()

      if (!application) throw new Error("No se encontró la solicitud")

      const { error: projectError } = await supabase
        .from("proyectos")
        .update({
          designer_id: application.professional_id,
          status: "en_progreso",
        })
        .eq("id", projectId)

      if (projectError) throw projectError

      // Crear chat entre cliente y diseñador
      await createChat(projectId, clientId, application.professional_id)

      toast({
        title: "Profesional aceptado",
        description: "El profesional ha sido asignado al proyecto y se ha creado un chat para la comunicación.",
      })

      if (onStatusChange) onStatusChange()
    } catch (error) {
      console.error("Error accepting designer:", error)
      toast({
        title: "Error",
        description: "No se pudo aceptar al profesional. Inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Rechazar solicitud de profesional
  const handleRejectDesigner = async () => {
    if (!applicationId) return

    setIsLoading(true)
    try {
      const { error } = await supabase.from("solicitudes").update({ status: "rejected" }).eq("id", applicationId)

      if (error) throw error

      toast({
        title: "Solicitud rechazada",
        description: "La solicitud del profesional ha sido rechazada.",
      })

      if (onStatusChange) onStatusChange()
    } catch (error) {
      console.error("Error rejecting designer:", error)
      toast({
        title: "Error",
        description: "No se pudo rechazar la solicitud. Inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Ir al chat con el diseñador
  const handleGoToChat = () => {
    router.push(`/dashboard/cliente/mensajes?project=${projectId}`)
  }

  return (
    <div className="flex flex-wrap gap-2">
      {status === "pendiente" && applicationId && (
        <>
          <Button onClick={handleAcceptDesigner} disabled={isLoading} className="bg-green-600 hover:bg-green-700">
            <Check className="mr-2 h-4 w-4" />
            Aceptar
          </Button>
          <Button onClick={handleRejectDesigner} disabled={isLoading} variant="destructive">
            <X className="mr-2 h-4 w-4" />
            Rechazar
          </Button>
        </>
      )}

      {designerId && (
        <Button onClick={handleGoToChat}>
          <MessageSquare className="mr-2 h-4 w-4" />
          Ir al chat
        </Button>
      )}
    </div>
  )
}
