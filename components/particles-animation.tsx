"use client"

import { useEffect, useRef, useState } from "react"

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  color: string
  opacity: number
}

interface ParticlesAnimationProps {
  className?: string
  particleCount?: number
  particleColors?: string[]
  interactive?: boolean
  maxSpeed?: number
  connectParticles?: boolean
}

export default function ParticlesAnimation({
  className = "",
  particleCount = 50,
  particleColors = ["#ffffff", "#f0f0f0", "#e0e0e0"],
  interactive = true,
  maxSpeed = 0.5,
  connectParticles = true,
}: ParticlesAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMouseInCanvas, setIsMouseInCanvas] = useState(false)
  const particlesRef = useRef<Particle[]>([])
  const animationFrameRef = useRef<number>(0)

  // Initialize particles
  const initParticles = () => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const width = canvas.width
    const height = canvas.height
    const particles: Particle[] = []

    for (let i = 0; i < particleCount; i++) {
      const size = Math.random() * 3 + 1
      const x = Math.random() * width
      const y = Math.random() * height
      const speedX = (Math.random() - 0.5) * maxSpeed
      const speedY = (Math.random() - 0.5) * maxSpeed
      const color = particleColors[Math.floor(Math.random() * particleColors.length)]
      const opacity = Math.random() * 0.5 + 0.2

      particles.push({ x, y, size, speedX, speedY, color, opacity })
    }

    particlesRef.current = particles
  }

  // Draw particles
  const drawParticles = () => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    particlesRef.current.forEach((particle) => {
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      ctx.fillStyle = particle.color
      ctx.globalAlpha = particle.opacity
      ctx.fill()

      // Update particle position
      particle.x += particle.speedX
      particle.y += particle.speedY

      // Bounce off edges
      if (particle.x > canvas.width || particle.x < 0) {
        particle.speedX = -particle.speedX
      }
      if (particle.y > canvas.height || particle.y < 0) {
        particle.speedY = -particle.speedY
      }

      // Interactive effect with mouse
      if (interactive && isMouseInCanvas) {
        const dx = mousePosition.x - particle.x
        const dy = mousePosition.y - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const maxDistance = 100

        if (distance < maxDistance) {
          const force = (maxDistance - distance) / maxDistance
          particle.x -= dx * force * 0.03
          particle.y -= dy * force * 0.03
        }
      }
    })

    // Connect particles with lines
    if (connectParticles) {
      particlesRef.current.forEach((particleA, i) => {
        particlesRef.current.slice(i + 1).forEach((particleB) => {
          const dx = particleA.x - particleB.x
          const dy = particleA.y - particleB.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          const maxDistance = 100

          if (distance < maxDistance) {
            ctx.beginPath()
            ctx.strokeStyle = particleA.color
            ctx.globalAlpha = ((maxDistance - distance) / maxDistance) * 0.2
            ctx.lineWidth = 0.5
            ctx.moveTo(particleA.x, particleA.y)
            ctx.lineTo(particleB.x, particleB.y)
            ctx.stroke()
          }
        })
      })
    }

    animationFrameRef.current = requestAnimationFrame(drawParticles)
  }

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return

      const canvas = canvasRef.current
      const container = canvas.parentElement

      if (container) {
        const { width, height } = container.getBoundingClientRect()
        setDimensions({ width, height })
        canvas.width = width
        canvas.height = height

        // Reinitialize particles when canvas size changes
        initParticles()
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  // Handle mouse interaction
  useEffect(() => {
    if (!canvasRef.current || !interactive) return

    const canvas = canvasRef.current

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    const handleMouseEnter = () => {
      setIsMouseInCanvas(true)
    }

    const handleMouseLeave = () => {
      setIsMouseInCanvas(false)
    }

    canvas.addEventListener("mousemove", handleMouseMove)
    canvas.addEventListener("mouseenter", handleMouseEnter)
    canvas.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      canvas.removeEventListener("mousemove", handleMouseMove)
      canvas.removeEventListener("mouseenter", handleMouseEnter)
      canvas.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [interactive])

  // Start animation
  useEffect(() => {
    if (dimensions.width > 0 && dimensions.height > 0) {
      initParticles()
      drawParticles()
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [dimensions])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ width: "100%", height: "100%" }}
    />
  )
}
