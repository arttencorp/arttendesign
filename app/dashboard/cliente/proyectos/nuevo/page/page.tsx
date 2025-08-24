"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight, DollarSign, FileText, Upload } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/contexts/auth-context"
import { supabase } from "@/lib/supabase"

// Categorías de proyectos
const projectCategories = [
  { id: "web", name: "Diseño Web" },
  { id: "graphic", name: "Diseño Gráfico" },
  { id: "logo", name: "Diseño de Logo" },
  { id: "ui", name: "Diseño UI/UX" },
  { id: "illustration", name: "Ilustración" },
  { id: "3d", name: "Modelado 3D" },
  { id: "other", name: "Otro" },
]

// Opciones de tiempo de entrega
const deliveryTimeOptions = [
  { id: "urgent", name: "Urgente (1-3 días)", value: "urgent" },
  { id: "standard", name: "Estándar (1-2 semanas)", value: "standard" },
  { id: "relaxed", name: "Sin prisa (2-4 semanas)", value: "relaxed" },
]

export default function NewProject() {
  const router = useRouter()
  const { toast } = useToast()
  const { user } = useAuth()

  // Estado para controlar el paso actual
  const [step, setStep] = useState(1)

  // Estado para el formulario
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    budget: "", // Cambiado a string para entrada manual
    deliveryTime: "",
    additionalDetails: "",
    attachments: [] as File[],
  })

  // Estado para errores de validación
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Estado para la pantalla de carga
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingMessage, setLoadingMessage] = useState("Subiendo tu propuesta")
  const [isCompleted, setIsCompleted] = useState(false)

  // Validación para habilitar/deshabilitar el botón de continuar
  const canContinue = () => {
    if (step === 1) return formData.title.trim().length > 0
    if (step === 2) return formData.description.trim().length > 0
    if (step === 3) {
      // Validar que los campos obligatorios estén completos
      const budgetValid = formData.budget.trim() !== "" && !isNaN(Number(formData.budget))
      return formData.category && formData.deliveryTime && budgetValid
    }
    return true
  }

  // Manejar cambios en los campos del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    // Validación específica para el campo de presupuesto
    if (name === "budget") {
      // Permitir solo números y punto decimal
      if (value === "" || /^\d*\.?\d*$/.test(value)) {
        setFormData((prev) => ({ ...prev, [name]: value }))

        // Limpiar error si existe
        if (errors.budget) {
          setErrors((prev) => ({ ...prev, budget: "" }))
        }
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))

      // Limpiar error si existe
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: "" }))
      }
    }
  }

  // Manejar cambios en los selectores
  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Limpiar error si existe
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  // Manejar la carga de archivos
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFormData((prev) => ({
        ...prev,
        attachments: [...prev.attachments, ...newFiles],
      }))
    }
  }

  // Eliminar un archivo adjunto
  const removeAttachment = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }))
  }

  // Validar el formulario antes de avanzar
  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (step === 3) {
      if (!formData.category) {
        newErrors.category = "Selecciona una categoría"
      }

      if (!formData.deliveryTime) {
        newErrors.deliveryTime = "Selecciona un tiempo de entrega"
      }

      if (!formData.budget) {
        newErrors.budget = "Ingresa un presupuesto"
      } else if (isNaN(Number(formData.budget))) {
        newErrors.budget = "El presupuesto debe ser un número"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Avanzar al siguiente paso
  const nextStep = () => {
    if (step < 3) {
      setStep((prev) => prev + 1)
    } else {
      if (validateForm()) {
        handleSubmit()
      }
    }
  }

  // Retroceder al paso anterior
  const prevStep = () => {
    if (step > 1) {
      setStep((prev) => prev - 1)
    }
  }

  // Enviar el formulario a la base de datos
  const handleSubmit = async () => {
    if (!user) {
      toast({
        title: "Error",
        description: "Debes iniciar sesión para crear un proyecto",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    let interval: NodeJS.Timeout

    try {
      // Simular progreso de carga
      let progress = 0
      interval = setInterval(() => {
        progress += 5
        setLoadingProgress(progress)

        if (progress === 50) {
          setLoadingMessage("Ya casi diseñamos tu futuro")
        }

        if (progress >= 100) {
          clearInterval(interval)
          setIsCompleted(true)
        }
      }, 100)

      // Obtener la categoría seleccionada
      const selectedCategory = projectCategories.find((c) => c.id === formData.category)?.name || formData.category

      // Obtener el tiempo de entrega seleccionado
      const selectedDeadline =
        formData.deliveryTime === "urgent"
          ? "Urgente (1-3 días)"
          : formData.deliveryTime === "standard"
            ? "Estándar (1-2 semanas)"
            : "Sin prisa (2-4 semanas)"

      // Crear el proyecto en Supabase
      const { data: newProject, error } = await supabase.from("proyectos").insert({
        title: formData.title,
        description: formData.description,
        client_id: user.id,
        status: "pendiente",
        budget: `€${formData.budget}`,
        category: selectedCategory,
        deadline: selectedDeadline,
        progress: 0, // Añadir campo progress
        details: {
          additionalDetails: formData.additionalDetails,
        },
      })

      if (error) {
        console.error("Error details:", error)
        throw error
      }

      // Añadir log para verificar
      console.log("Proyecto creado:", newProject)

      // Redirigir después de 2 segundos
      setTimeout(() => {
        router.push("/dashboard/cliente/proyectos")
        toast({
          title: "Proyecto creado",
          description: "Tu proyecto ha sido publicado correctamente.",
        })
      }, 2000)
    } catch (error) {
      console.error("Error creating project:", error)

      // Detener la animación de carga
      clearInterval(interval)

      toast({
        title: "Error",
        description:
          error instanceof Error
            ? `No se pudo crear el proyecto: ${error.message}`
            : "No se pudo crear el proyecto. Inténtalo de nuevo.",
        variant: "destructive",
      })
      setIsSubmitting(false)
      setLoadingProgress(0)
      setIsCompleted(false)
    }
  }

  // Renderizar el contenido según el paso actual
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6 max-w-xl mx-auto"
          >
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold">Comienza tu proyecto</h1>
              <p className="text-muted-foreground">
                Primero, dale un nombre a tu proyecto para que los diseñadores puedan identificarlo fácilmente.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Nombre del proyecto</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Ej: Rediseño de sitio web para mi empresa"
                  value={formData.title}
                  onChange={handleChange}
                  className="text-lg py-6"
                  autoFocus
                />
              </div>
            </div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6 max-w-xl mx-auto"
          >
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold">Describe tu proyecto</h1>
              <p className="text-muted-foreground">
                Cuéntanos más sobre lo que necesitas. Cuanto más detallado seas, mejores propuestas recibirás.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="description">Descripción del proyecto</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe lo que necesitas, objetivos, referencias, etc."
                  value={formData.description}
                  onChange={handleChange}
                  className="min-h-[200px] resize-none"
                  autoFocus
                />
              </div>
            </div>
          </motion.div>
        )

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6 max-w-xl mx-auto"
          >
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold">Detalles finales</h1>
              <p className="text-muted-foreground">
                Completa los detalles adicionales para que los diseñadores puedan entender mejor tus necesidades.
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Categoría del proyecto</Label>
                <RadioGroup
                  value={formData.category}
                  onValueChange={(value) => handleSelectChange("category", value)}
                  className="grid grid-cols-2 gap-2"
                >
                  {projectCategories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <RadioGroupItem value={category.id} id={`category-${category.id}`} />
                      <Label htmlFor={`category-${category.id}`} className="cursor-pointer">
                        {category.name}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget">Presupuesto (€)</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="budget"
                    name="budget"
                    placeholder="Ingresa tu presupuesto"
                    value={formData.budget}
                    onChange={handleChange}
                    className="pl-10"
                  />
                </div>
                {errors.budget && <p className="text-red-500 text-sm mt-1">{errors.budget}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="deliveryTime">Tiempo de entrega</Label>
                <Select
                  value={formData.deliveryTime}
                  onValueChange={(value) => handleSelectChange("deliveryTime", value)}
                >
                  <SelectTrigger id="deliveryTime">
                    <SelectValue placeholder="Selecciona el tiempo de entrega" />
                  </SelectTrigger>
                  <SelectContent>
                    {deliveryTimeOptions.map((option) => (
                      <SelectItem key={option.id} value={option.value}>
                        {option.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.deliveryTime && <p className="text-red-500 text-sm mt-1">{errors.deliveryTime}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalDetails">Detalles adicionales (opcional)</Label>
                <Textarea
                  id="additionalDetails"
                  name="additionalDetails"
                  placeholder="Cualquier información adicional que pueda ser útil"
                  value={formData.additionalDetails}
                  onChange={handleChange}
                  className="resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label>Archivos adjuntos (opcional)</Label>
                <div className="border-2 border-dashed border-muted-foreground/20 rounded-lg p-6 text-center">
                  <input type="file" id="file-upload" multiple onChange={handleFileChange} className="hidden" />
                  <label htmlFor="file-upload" className="flex flex-col items-center justify-center cursor-pointer">
                    <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                    <p className="text-sm font-medium">Arrastra archivos aquí o haz clic para seleccionar</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Soporta imágenes, PDFs y documentos (máx. 10MB)
                    </p>
                  </label>
                </div>

                {formData.attachments.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <p className="text-sm font-medium">Archivos seleccionados:</p>
                    <div className="space-y-2">
                      {formData.attachments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between bg-muted/50 p-2 rounded-md">
                          <div className="flex items-center">
                            <FileText className="h-4 w-4 mr-2 text-primary" />
                            <span className="text-sm truncate max-w-[200px]">{file.name}</span>
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => removeAttachment(index)}>
                            Eliminar
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  // Si está en proceso de envío, mostrar pantalla de carga
  if (isSubmitting) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-background via-background/95 to-background/90">
        <div className="w-full max-w-md mx-auto text-center space-y-8">
          {isCompleted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="space-y-6"
            >
              <div className="h-24 w-24 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto">
                <FileText className="h-12 w-12" />
              </div>
              <h1 className="text-4xl font-bold">¡Tu proyecto fue publicado!</h1>
              <p className="text-muted-foreground">
                Los diseñadores ya pueden ver tu proyecto y pronto recibirás propuestas.
              </p>
            </motion.div>
          ) : (
            <>
              <h2 className="text-2xl font-bold">{loadingMessage}</h2>
              <Progress value={loadingProgress} className="h-2 w-full" />
              <p className="text-muted-foreground">
                Estamos preparando todo para que los mejores diseñadores vean tu proyecto
              </p>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background/95 to-background/90">
      {/* Barra de progreso */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <div className="relative h-1 bg-muted">
          <div
            className="absolute h-full bg-primary transition-all duration-300 ease-in-out"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col p-6">
        {/* Botón para volver */}
        <div className="mb-6">
          {step > 1 ? (
            <Button variant="ghost" onClick={prevStep} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Button>
          ) : (
            <Button variant="ghost" onClick={() => router.push("/dashboard/cliente")} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Cancelar
            </Button>
          )}
        </div>

        {/* Contenido del paso actual */}
        <div className="flex-1 flex items-center justify-center py-10">
          <AnimatePresence mode="wait">{renderStepContent()}</AnimatePresence>
        </div>

        {/* Botones de navegación */}
        <div className="mt-auto flex justify-end">
          <Button onClick={nextStep} disabled={!canContinue()} className="min-w-[150px] gap-2">
            {step === 3 ? "Publicar proyecto" : "Continuar"}
            {step === 3 ? null : <ArrowRight className="h-4 w-4" />}
          </Button>
        </div>

        {/* Indicador de pasos */}
        <div className="mt-6 flex justify-center gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full transition-colors ${i === step ? "bg-primary" : "bg-muted"}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
