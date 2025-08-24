"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface InteractiveSphereProps {
  className?: string
  intensity?: number
  opacity?: number
  color?: string
}

export default function InteractiveSphere({
  className = "",
  intensity = 1,
  opacity = 0.7,
  color,
}: InteractiveSphereProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate mouse position as percentage of window size
      const x = e.clientX / windowSize.width
      const y = e.clientY / windowSize.height
      setMousePosition({ x, y })
    }

    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    // Add event listeners
    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("resize", handleResize)

    // Initialize window size
    handleResize()

    // Clean up event listeners
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
    }
  }, [windowSize.width, windowSize.height])

  // Calculate movement based on mouse position
  // Increased movement range by multiplying by intensity factor
  const moveX = (mousePosition.x - 0.5) * 300 * intensity // -150px to 150px * intensity
  const moveY = (mousePosition.y - 0.5) * 300 * intensity // -150px to 150px * intensity

  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      animate={{
        x: moveX,
        y: moveY,
      }}
      transition={{
        type: "spring",
        stiffness: 60,
        damping: 20,
        mass: 0.8,
      }}
    >
      <div className="relative w-full h-full">
        {/* Main sphere with gradient */}
        <div
          className="absolute inset-0 rounded-full blur-[40px]"
          style={{
            opacity: opacity,
            background: color || "radial-gradient(circle at 30% 30%, rgba(31, 41, 55, 0.7), rgba(17, 24, 39, 0.5))",
          }}
        ></div>

        {/* Highlight effect */}
        <div
          className="absolute w-[60%] h-[60%] top-[10%] left-[10%] rounded-full blur-[20px]"
          style={{
            opacity: opacity * 0.4,
            background: color ? "rgba(75, 85, 99, 0.5)" : "rgba(59, 130, 246, 0.3)",
          }}
        ></div>

        {/* Core of the sphere */}
        <div
          className="absolute w-[80%] h-[80%] top-[10%] left-[10%] rounded-full blur-[15px]"
          style={{
            opacity: opacity * 0.9,
            background: color || "radial-gradient(circle at 30% 30%, rgba(31, 41, 55, 0.8), rgba(17, 24, 39, 0.6))",
          }}
        ></div>
      </div>
    </motion.div>
  )
}
