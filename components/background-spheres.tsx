"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface SphereProps {
  size: string
  top: string
  left: string
  color: string
  delay: number
  opacity: number
  intensity: number
}

interface BackgroundSpheresProps {
  spheres: SphereProps[]
}

export default function BackgroundSpheres({ spheres }: BackgroundSpheresProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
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

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("resize", handleResize)
    handleResize()

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
    }
  }, [windowSize.width, windowSize.height])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {spheres.map((sphere, index) => {
        const moveX = (mousePosition.x - 0.5) * 60 * sphere.intensity
        const moveY = (mousePosition.y - 0.5) * 60 * sphere.intensity

        return (
          <motion.div
            key={index}
            className="absolute rounded-full blur-[30px]"
            style={{
              width: sphere.size,
              height: sphere.size,
              top: sphere.top,
              left: sphere.left,
              background: sphere.color,
              opacity: sphere.opacity,
            }}
            animate={{
              x: moveX,
              y: moveY,
            }}
            transition={{
              type: "spring",
              stiffness: 40,
              damping: 30,
              mass: 1,
              delay: sphere.delay,
            }}
          />
        )
      })}
    </div>
  )
}
