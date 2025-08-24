"use client"

import { useEffect, useRef } from "react"

export default function SocialCardGenerator() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Configurar el tamaño del canvas (dimensiones recomendadas para OG Image)
    canvas.width = 1200
    canvas.height = 630

    // Dibujar fondo
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
    gradient.addColorStop(0, "#000000")
    gradient.addColorStop(1, "#1a1a2e")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Añadir elementos decorativos (círculos/esferas)
    for (let i = 0; i < 15; i++) {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height
      const radius = Math.random() * 50 + 10

      const circleGradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
      circleGradient.addColorStop(0, "rgba(64, 93, 230, 0.8)")
      circleGradient.addColorStop(1, "rgba(64, 93, 230, 0)")

      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fillStyle = circleGradient
      ctx.fill()
    }

    // Dibujar logo
    const logo = new Image()
    logo.crossOrigin = "anonymous"
    logo.src =
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ARTTENLOGOPNG-aKFKENDEI6HRNKJYsilR99a5pAu2Sv.png"

    logo.onload = () => {
      // Centrar el logo
      const logoWidth = 200
      const logoHeight = 200
      const logoX = (canvas.width - logoWidth) / 2
      const logoY = 120

      ctx.drawImage(logo, logoX, logoY, logoWidth, logoHeight)

      // Añadir título
      ctx.font = "bold 60px Poppins, sans-serif"
      ctx.fillStyle = "#ffffff"
      ctx.textAlign = "center"
      ctx.fillText("Soluciones Digitales a tu Precio", canvas.width / 2, 400)

      // Añadir descripción
      ctx.font = "30px Poppins, sans-serif"
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)"
      ctx.fillText("Diseño web, desarrollo y servicios digitales profesionales", canvas.width / 2, 470)
      ctx.fillText("con precios flexibles que tú eliges", canvas.width / 2, 510)

      // Exportar como imagen
      const dataUrl = canvas.toDataURL("image/png")

      // Mostrar instrucciones para guardar la imagen
      const instructions = document.createElement("div")
      instructions.innerHTML = `
        <p class="mt-4 text-sm text-gray-400">
          1. Haz clic derecho en la imagen y selecciona "Guardar imagen como..."<br>
          2. Guarda la imagen como "arttendesign-social-card.png"<br>
          3. Sube la imagen a tu almacenamiento de Vercel o a tu servidor<br>
          4. Actualiza la URL en los metadatos
        </p>
      `
      canvas.parentNode?.appendChild(instructions)
    }
  }, [])

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h2 className="text-xl font-bold mb-4">Generador de Tarjeta Social</h2>
      <p className="mb-4 text-sm text-gray-400">
        Esta imagen se mostrará cuando compartas el enlace de tu sitio en redes sociales.
      </p>
      <canvas ref={canvasRef} className="border border-gray-700 max-w-full" style={{ aspectRatio: "1200/630" }} />
    </div>
  )
}
