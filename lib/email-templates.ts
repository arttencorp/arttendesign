// Plantilla base para todos los correos
export function baseTemplate(content: string, footerText = ""): string {
  return `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>ArttenDesign</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; background-color: #f4f4f4; color: #333333;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td style="padding: 20px 0; text-align: center; background-color: #1a1a2e;">
            <img src="https://arttendesign.com/logo.png" alt="ArttenDesign Logo" width="180" style="max-width: 180px; height: auto;">
          </td>
        </tr>
        <tr>
          <td style="padding: 30px 20px; background-color: #ffffff;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; margin: 0 auto; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <tr>
                <td style="padding: 30px;">
                  ${content}
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding: 20px; text-align: center; background-color: #f4f4f4; color: #666666; font-size: 12px;">
            <p>${footerText || "© " + new Date().getFullYear() + " ArttenDesign. Todos los derechos reservados."}</p>
            <p>Si no solicitaste este correo, puedes ignorarlo de forma segura.</p>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `
}

// Plantilla para botón de acción
export function actionButton(text: string, url: string): string {
  return `
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 30px auto;">
      <tr>
        <td style="border-radius: 4px; background-color: #4a90e2; text-align: center;">
          <a href="${url}" target="_blank" style="display: inline-block; padding: 12px 24px; font-family: Arial, sans-serif; font-size: 16px; color: #ffffff; text-decoration: none; border-radius: 4px; font-weight: bold;">
            ${text}
          </a>
        </td>
      </tr>
    </table>
  `
}

// Plantilla para Registro Exitoso
export function welcomeEmailTemplate(firstName: string, role: string, dashboardUrl: string): string {
  let roleSpecificContent = ""

  if (role === "cliente") {
    roleSpecificContent = `
      <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Como cliente, ahora puedes:</p>
      <ul style="color: #555555; line-height: 1.6;">
        <li>Crear nuevos proyectos de diseño</li>
        <li>Comunicarte con diseñadores profesionales</li>
        <li>Revisar propuestas y dar feedback</li>
      </ul>
    `
  } else if (role === "disenador") {
    roleSpecificContent = `
      <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Como diseñador, ahora puedes:</p>
      <ul style="color: #555555; line-height: 1.6;">
        <li>Revisar proyectos disponibles</li>
        <li>Enviar propuestas a clientes</li>
        <li>Comunicarte directamente con los clientes</li>
      </ul>
    `
  } else if (role === "admin") {
    roleSpecificContent = `
      <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Como administrador, tienes acceso a todas las funcionalidades de la plataforma:</p>
      <ul style="color: #555555; line-height: 1.6;">
        <li>Gestionar usuarios y proyectos</li>
        <li>Supervisar las comunicaciones</li>
        <li>Configurar parámetros del sistema</li>
      </ul>
    `
  }

  const content = `
    <h1 style="color: #1a1a2e; text-align: center; margin-bottom: 30px;">¡Bienvenido a ArttenDesign, ${firstName}!</h1>
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Gracias por registrarte en nuestra plataforma. Estamos emocionados de tenerte como parte de nuestra comunidad.</p>
    
    ${roleSpecificContent}
    
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Accede a tu dashboard para comenzar a utilizar todos nuestros servicios.</p>
    
    ${actionButton("Ir a mi Dashboard", dashboardUrl)}
    
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Si tienes alguna pregunta, no dudes en contactarnos a <a href="mailto:soporte@arttendesign.com" style="color: #4a90e2; text-decoration: none;">soporte@arttendesign.com</a></p>
  `

  return baseTemplate(content)
}

// Plantilla para Confirmar Correo
export function confirmEmailTemplate(firstName: string, confirmationUrl: string): string {
  const content = `
    <h1 style="color: #1a1a2e; text-align: center; margin-bottom: 30px;">Confirma tu dirección de correo</h1>
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Hola ${firstName},</p>
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Gracias por registrarte en ArttenDesign. Para completar tu registro y verificar tu cuenta, por favor haz clic en el botón de abajo:</p>
    
    ${actionButton("Confirmar mi correo electrónico", confirmationUrl)}
    
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Este enlace expirará en 24 horas. Si no has solicitado esta verificación, puedes ignorar este correo.</p>
    
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Si tienes problemas con el botón, también puedes copiar y pegar el siguiente enlace en tu navegador:</p>
    <p style="margin: 20px 0; line-height: 1.6; color: #555555; word-break: break-all; font-size: 12px;">
      <a href="${confirmationUrl}" style="color: #4a90e2; text-decoration: none;">${confirmationUrl}</a>
    </p>
  `

  return baseTemplate(content)
}

// Plantilla para Cambio de Contraseña
export function passwordResetTemplate(firstName: string, resetUrl: string): string {
  const content = `
    <h1 style="color: #1a1a2e; text-align: center; margin-bottom: 30px;">Restablecimiento de contraseña</h1>
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Hola ${firstName},</p>
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Hemos recibido una solicitud para restablecer la contraseña de tu cuenta en ArttenDesign. Haz clic en el botón de abajo para crear una nueva contraseña:</p>
    
    ${actionButton("Restablecer mi contraseña", resetUrl)}
    
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Este enlace expirará en 1 hora. Si no has solicitado este cambio, te recomendamos revisar la seguridad de tu cuenta o contactar a nuestro soporte.</p>
    
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Si tienes problemas con el botón, también puedes copiar y pegar el siguiente enlace en tu navegador:</p>
    <p style="margin: 20px 0; line-height: 1.6; color: #555555; word-break: break-all; font-size: 12px;">
      <a href="${resetUrl}" style="color: #4a90e2; text-decoration: none;">${resetUrl}</a>
    </p>
  `

  return baseTemplate(content)
}

// Plantilla para Confirmación de Cambio de Contraseña
export function passwordChangedTemplate(firstName: string, loginUrl: string): string {
  const content = `
    <h1 style="color: #1a1a2e; text-align: center; margin-bottom: 30px;">Contraseña actualizada</h1>
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Hola ${firstName},</p>
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Tu contraseña ha sido actualizada exitosamente. Ya puedes iniciar sesión con tu nueva contraseña.</p>
    
    ${actionButton("Iniciar sesión", loginUrl)}
    
    <p style="margin: 20px 0; line-height: 1.6; color: #555555;">Si no realizaste este cambio, por favor contacta inmediatamente a nuestro equipo de soporte a <a href="mailto:soporte@arttendesign.com" style="color: #4a90e2; text-decoration: none;">soporte@arttendesign.com</a></p>
  `

  return baseTemplate(content)
}
