import { verifyCredentials } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json({ success: false, message: "Email y contraseña son requeridos" }, { status: 400 })
    }

    const result = await verifyCredentials(email, password)

    if (!result.success) {
      return NextResponse.json({ success: false, message: result.error || "Credenciales inválidas" }, { status: 401 })
    }

    return NextResponse.json({
      success: true,
      user: result.user,
      message: "Inicio de sesión exitoso",
    })
  } catch (error) {
    console.error("Error en API de login:", error)
    return NextResponse.json({ success: false, message: "Error interno del servidor" }, { status: 500 })
  }
}
