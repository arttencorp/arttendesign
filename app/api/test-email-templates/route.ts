import { NextResponse } from "next/server"
import {
  sendWelcomeEmail,
  sendConfirmationEmail,
  sendPasswordResetEmail,
  sendPasswordChangedEmail,
} from "@/lib/email-service"

export async function POST(request: Request) {
  try {
    const { email, firstName, role, templateType } = await request.json()

    if (!email || !firstName || !templateType) {
      return NextResponse.json({ success: false, error: "Faltan campos requeridos" }, { status: 400 })
    }

    let result = { success: false, error: "Tipo de plantilla no válido" }

    // Token de prueba
    const mockToken = "test-token-" + Math.random().toString(36).substring(2, 15)

    switch (templateType) {
      case "welcome":
        result = await sendWelcomeEmail(email, firstName, role || "cliente")
        break
      case "confirm":
        result = await sendConfirmationEmail(email, firstName, mockToken)
        break
      case "reset":
        result = await sendPasswordResetEmail(email, firstName, mockToken)
        break
      case "changed":
        result = await sendPasswordChangedEmail(email, firstName)
        break
    }

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error || "Error al enviar el correo" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error en API de prueba de correos:", error)
    return NextResponse.json({ success: false, error: "Error interno del servidor" }, { status: 500 })
  }
}
