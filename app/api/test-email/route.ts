import { NextResponse } from "next/server"
import { sendWelcomeEmail, sendAdminNotification } from "@/lib/email-service"

export async function POST(request: Request) {
  try {
    const { email, name, role } = await request.json()

    if (!email || !name || !role) {
      return NextResponse.json({ success: false, message: "Faltan campos requeridos" }, { status: 400 })
    }

    // Enviar correo de bienvenida de prueba
    const result = await sendWelcomeEmail(email, name, role)

    if (!result.success) {
      return NextResponse.json({ success: false, message: `Error al enviar correo: ${result.error}` }, { status: 500 })
    }

    // También podemos probar la notificación al admin
    // Usamos el mismo correo de prueba para la notificación al admin
    await sendAdminNotification(email, name, role).catch((error) =>
      console.error("Error al enviar notificación al admin:", error),
    )

    return NextResponse.json({
      success: true,
      message: "Correo enviado correctamente",
    })
  } catch (error) {
    console.error("Error en API de prueba de correo:", error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Error interno del servidor",
      },
      { status: 500 },
    )
  }
}
