import { createUser } from "@/lib/auth"
import { NextResponse } from "next/server"
import { sendWelcomeEmail, sendAdminNotification } from "@/lib/email-service"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, role, firstName, lastName } = body

    if (!email || !password || !role) {
      return NextResponse.json({ success: false, message: "Faltan campos requeridos" }, { status: 400 })
    }

    const userData = {
      email,
      password,
      role,
      first_name: firstName,
      last_name: lastName,
    }

    const result = await createUser(userData)

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: result.error || "Error al registrar usuario" },
        { status: 400 },
      )
    }

    // Enviar correo de bienvenida
    if (result.user) {
      try {
        await sendWelcomeEmail(result.user.email, result.user.first_name, result.user.role)
        await sendAdminNotification(
          result.user.email,
          `${result.user.first_name} ${result.user.last_name}`,
          result.user.role,
        )
      } catch (emailError) {
        console.error("Error al enviar correos de notificación:", emailError)
        // No fallamos el registro si el correo falla
      }
    }

    return NextResponse.json({
      success: true,
      user: result.user,
      message: "Usuario registrado exitosamente",
    })
  } catch (error) {
    console.error("Error en API de registro:", error)
    return NextResponse.json({ success: false, message: "Error interno del servidor" }, { status: 500 })
  }
}
