"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

interface Step2Props {
  formData: {
    description: string
    [key: string]: any
  }
  updateFormData: (data: { description: string }) => void
  nextStep: () => void
  prevStep: () => void
}

export function Step2Description({ formData, updateFormData, nextStep, prevStep }: Step2Props) {
  const [error, setError] = useState("")
  const [charCount, setCharCount] = useState(0)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const MIN_CHARS = 50
  const MAX_CHARS = 1000

  useEffect(() => {
    // Enfocar el textarea al cargar el componente
    if (textareaRef.current) {
      textareaRef.current.focus()
    }

    // Actualizar el contador de caracteres
    setCharCount(formData.description.length)
  }, [formData.description])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.description.trim().length < MIN_CHARS) {
      setError(`La descripción debe tener al menos ${MIN_CHARS} caracteres`)
      return
    }

    nextStep()
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between p-6 border-b border-white/10">
        <Button variant="ghost" size="icon" onClick={prevStep}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary"></div>
          <div className="h-2 w-2 rounded-full bg-primary"></div>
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
          <h1 className="text-4xl font-bold mb-4">Describe tu proyecto</h1>
          <p className="text-muted-foreground text-lg">
            Cuéntanos en detalle qué necesitas para que los diseñadores puedan entender tu visión.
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
            <Textarea
              ref={textareaRef}
              placeholder="Describe tu proyecto con el mayor detalle posible. Incluye objetivos, estilo, referencias, etc."
              value={formData.description}
              onChange={(e) => {
                const value = e.target.value
                if (value.length <= MAX_CHARS) {
                  updateFormData({ description: value })
                  if (error) setError("")
                }
              }}
              className="min-h-[200px] text-lg p-4 bg-background/50 backdrop-blur-sm border-white/20 focus:border-primary/50"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{error ? <span className="text-red-500">{error}</span> : `Mínimo ${MIN_CHARS} caracteres`}</span>
              <span>
                {charCount}/{MAX_CHARS}
              </span>
            </div>
          </div>

          <div className="flex gap-4">
            <Button type="button" variant="outline" size="lg" onClick={prevStep} className="flex-1 py-6 text-lg">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Atrás
            </Button>
            <Button
              type="submit"
              size="lg"
              className="flex-1 py-6 text-lg"
              disabled={formData.description.trim().length < MIN_CHARS}
            >
              Continuar
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </motion.form>
      </div>
    </div>
  )
}
