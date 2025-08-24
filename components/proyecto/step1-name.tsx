"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { ArrowRight, X } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Step1Props {
  formData: {
    name: string
    [key: string]: any
  }
  updateFormData: (data: { name: string }) => void
  nextStep: () => void
}

export function Step1NameInput({ formData, updateFormData, nextStep }: Step1Props) {
  const [error, setError] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Enfocar el input al cargar el componente
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      setError("Por favor, ingresa un nombre para tu proyecto")
      return
    }

    nextStep()
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between p-6 border-b border-white/10">
        <Link href="/dashboard/cliente">
          <Button variant="ghost" size="icon">
            <X className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary"></div>
          <div className="h-2 w-2 rounded-full bg-muted"></div>
          <div className="h-2 w-2 rounded-full bg-muted"></div>
        </div>
        <div className="w-10"></div> {/* Espacio para equilibrar el header */}
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 max-w-3xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">¿Cómo se llamará tu proyecto?</h1>
          <p className="text-muted-foreground text-lg">
            Dale un nombre descriptivo que ayude a los diseñadores a entender tu visión.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="w-full space-y-6"
        >
          <div className="space-y-2">
            <Input
              ref={inputRef}
              type="text"
              placeholder="Ej: Rediseño de sitio web para mi empresa"
              value={formData.name}
              onChange={(e) => {
                updateFormData({ name: e.target.value })
                if (error) setError("")
              }}
              className="text-lg py-6 px-4 bg-background/50 backdrop-blur-sm border-white/20 focus:border-primary/50"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </div>

          <Button type="submit" size="lg" className="w-full py-6 text-lg">
            Continuar
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.form>
      </div>
    </div>
  )
}
