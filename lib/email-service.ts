import { Resend } from "resend"
import {
  welcomeEmailTemplate,
  confirmEmailTemplate,
  passwordResetTemplate,
  passwordChangedTemplate,
} from "./email-templates"

// Inicializar el cliente de Resend con tu API key
const resend = new Resend(process.env.RESEND_API_KEY)
const FROM_EMAIL = "ArttenDesign <no-reply@noreply.arttencorp.com>"
const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://arttendesign.com"

// Función para enviar correo de bienvenida
export async function sendWelcomeEmail(
  email: string,
  firstName: string,
  role: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const dashboardUrl = `${BASE_URL}/dashboard/${role}`
    const htmlContent = welcomeEmailTemplate(firstName, role, dashboardUrl)

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "¡Bienvenido a ArttenDesign!",
      html: htmlContent,
    })

    if (error) {
      console.error("Error al enviar correo de bienvenida:", error)
      return { success: false, error: error.message }
    }

    console.log("Correo de bienvenida enviado:", data)
    return { success: true }
  } catch (error) {
    console.error("Error inesperado al enviar correo:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}

// Función para enviar correo de confirmación
export async function sendConfirmationEmail(
  email: string,
  firstName: string,
  token: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const confirmationUrl = `${BASE_URL}/confirmar-email?token=${token}`
    const htmlContent = confirmEmailTemplate(firstName, confirmationUrl)

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "Confirma tu correo electrónico - ArttenDesign",
      html: htmlContent,
    })

    if (error) {
      console.error("Error al enviar correo de confirmación:", error)
      return { success: false, error: error.message }
    }

    console.log("Correo de confirmación enviado:", data)
    return { success: true }
  } catch (error) {
    console.error("Error inesperado al enviar correo:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}

// Función para enviar correo de restablecimiento de contraseña
export async function sendPasswordResetEmail(
  email: string,
  firstName: string,
  token: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const resetUrl = `${BASE_URL}/restablecer-contrasena?token=${token}`
    const htmlContent = passwordResetTemplate(firstName, resetUrl)

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "Restablecimiento de contraseña - ArttenDesign",
      html: htmlContent,
    })

    if (error) {
      console.error("Error al enviar correo de restablecimiento:", error)
      return { success: false, error: error.message }
    }

    console.log("Correo de restablecimiento enviado:", data)
    return { success: true }
  } catch (error) {
    console.error("Error inesperado al enviar correo:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}

// Función para enviar confirmación de cambio de contraseña
export async function sendPasswordChangedEmail(
  email: string,
  firstName: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const loginUrl = `${BASE_URL}/login`
    const htmlContent = passwordChangedTemplate(firstName, loginUrl)

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "Contraseña actualizada - ArttenDesign",
      html: htmlContent,
    })

    if (error) {
      console.error("Error al enviar confirmación de cambio de contraseña:", error)
      return { success: false, error: error.message }
    }

    console.log("Correo de confirmación de cambio enviado:", data)
    return { success: true }
  } catch (error) {
    console.error("Error inesperado al enviar correo:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}

// Función para enviar notificación al administrador
export async function sendAdminNotification(
  newUserEmail: string,
  newUserName: string,
  role: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: "admin@arttendesign.com", // Cambia esto por tu correo real para pruebas
      subject: "Nuevo usuario registrado en ArttenDesign",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
          <h1 style="color: #333;">Nuevo usuario registrado</h1>
          <p style="color: #666; line-height: 1.6;">Se ha registrado un nuevo usuario en la plataforma:</p>
          
          <ul style="color: #666; line-height: 1.6;">
            <li><strong>Nombre:</strong> ${newUserName}</li>
            <li><strong>Email:</strong> ${newUserEmail}</li>
            <li><strong>Rol:</strong> ${role}</li>
            <li><strong>Fecha:</strong> ${new Date().toLocaleString()}</li>
          </ul>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="${BASE_URL}/dashboard/admin/usuarios" style="background-color: #4a90e2; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Ver detalles del usuario</a>
          </div>
        </div>
      `,
    })

    if (error) {
      console.error("Error al enviar notificación al administrador:", error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error("Error inesperado al enviar notificación:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}
