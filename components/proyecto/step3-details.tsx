"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Calendar, DollarSign, FileUp, Plus, Tag, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"

interface Step3Props {
  formData: {
    category: string
    deadline: string
    budget: string
    files: any[]
    additionalInfo: string
    [key: string]: any
  }
  updateFormData: (
    data: Partial<{
      category: string
      deadline: string
      budget: string
      files: any[]
      additionalInfo: string
      [key: string]: any
    }>,
  ) => void
  submitForm: () => void
  prevStep: () => void
}

export function Step3Details({ formData, updateFormData, submitForm, prevStep }: Step3Props) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

  const categories = [
    "Diseño Web",
    "Diseño Gráfico",
    "Diseño UI/UX",
    "Ilustración",
    "Modelado 3D",
    "Animación",
    "Branding",
    "Otro",
  ]

  const budgetRanges = [
    "Menos de €500",
    "€500 - €1,000",
    "€1,000 - €2,000",
    "€2,000 - €5,000",
    "Más de €5,000",
    "A definir",
  ]

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      const newFiles = Array.from(files)
      setUploadedFiles((prev) => [...prev, ...newFiles])
      updateFormData({ files: [...formData.files, ...newFiles] })
    }
  }

  const removeFile = (index: number) => {
    const newFiles = [...uploadedFiles]
    newFiles.splice(index, 1)
    setUploadedFiles(newFiles)
    updateFormData({ files: newFiles })
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.category) {
      newErrors.category = "Selecciona una categoría"
    }

    if (!formData.deadline) {
      newErrors.deadline = "Selecciona una fecha de entrega"
    }

    if (!formData.budget) {
      newErrors.budget = "Selecciona un presupuesto"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      submitForm()
    }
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
          <div className="h-2 w-2 rounded-full bg-primary"></div>
        </div>
        <div className="w-10"></div> {/* Espacio para equilibrar el header */}
      </header>

      {/* Content */}
      <div className="flex-1 p-6 max-w-3xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Detalles del proyecto</h1>
          <p className="text-muted-foreground text-lg">
            Proporciona información adicional para ayudar a los diseñadores a entender mejor tus necesidades.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="w-full space-y-8"
        >
          {/* Categoría */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-primary" />
              <Label htmlFor="category" className="text-lg font-medium">
                Categoría
              </Label>
            </div>
            <Select
              value={formData.category}
              onValueChange={(value) => {
                updateFormData({ category: value })
                if (errors.category) {
                  setErrors({ ...errors, category: "" })
                }
              }}
            >
              <SelectTrigger
                id="category"
                className={`text-lg p-6 bg-background/50 backdrop-blur-sm border-white/20 ${errors.category ? "border-red-500" : ""}`}
              >
                <SelectValue placeholder="Selecciona una categoría" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}
          </div>

          <Separator className="bg-white/10" />

          {/* Fecha de entrega */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <Label htmlFor="deadline" className="text-lg font-medium">
                Fecha de entrega
              </Label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <RadioGroup
                  value={formData.deadline}
                  onValueChange={(value) => {
                    updateFormData({ deadline: value })
                    if (errors.deadline) {
                      setErrors({ ...errors, deadline: "" })
                    }
                  }}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Urgente (1-3 días)" id="urgente" />
                    <Label htmlFor="urgente">Urgente (1-3 días)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Estándar (1-2 semanas)" id="estandar" />
                    <Label htmlFor="estandar">Estándar (1-2 semanas)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Flexible (2-4 semanas)" id="flexible" />
                    <Label htmlFor="flexible">Flexible (2-4 semanas)</Label>
                  </div>
                </RadioGroup>
              </div>
              <div>
                <RadioGroup
                  value={formData.deadline}
                  onValueChange={(value) => {
                    updateFormData({ deadline: value })
                    if (errors.deadline) {
                      setErrors({ ...errors, deadline: "" })
                    }
                  }}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="custom" id="custom" />
                    <Label htmlFor="custom">Fecha específica</Label>
                  </div>
                </RadioGroup>
                <Input
                  type="date"
                  value={
                    formData.deadline &&
                    !["Urgente (1-3 días)", "Estándar (1-2 semanas)", "Flexible (2-4 semanas)"].includes(
                      formData.deadline,
                    )
                      ? formData.deadline
                      : ""
                  }
                  onChange={(e) => {
                    updateFormData({ deadline: e.target.value })
                    if (errors.deadline) {
                      setErrors({ ...errors, deadline: "" })
                    }
                  }}
                  className="mt-2 bg-background/50 backdrop-blur-sm border-white/20"
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
            </div>
            {errors.deadline && <p className="text-red-500 text-sm">{errors.deadline}</p>}
          </div>

          <Separator className="bg-white/10" />

          {/* Presupuesto */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <Label htmlFor="budget" className="text-lg font-medium">
                Presupuesto
              </Label>
            </div>
            <RadioGroup
              value={formData.budget}
              onValueChange={(value) => {
                updateFormData({ budget: value })
                if (errors.budget) {
                  setErrors({ ...errors, budget: "" })
                }
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {budgetRanges.map((range) => (
                <div key={range} className="flex items-center space-x-2">
                  <RadioGroupItem value={range} id={range.replace(/\s+/g, "-").toLowerCase()} />
                  <Label htmlFor={range.replace(/\s+/g, "-").toLowerCase()}>{range}</Label>
                </div>
              ))}
            </RadioGroup>
            {errors.budget && <p className="text-red-500 text-sm">{errors.budget}</p>}
          </div>

          <Separator className="bg-white/10" />

          {/* Archivos adjuntos */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FileUp className="h-5 w-5 text-primary" />
              <Label className="text-lg font-medium">Archivos de referencia (opcional)</Label>
            </div>
            <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center bg-background/30 backdrop-blur-sm">
              <input
                type="file"
                id="file-upload"
                multiple
                onChange={handleFileChange}
                className="hidden"
                accept="image/*,.pdf,.doc,.docx"
              />
              <label htmlFor="file-upload" className="flex flex-col items-center justify-center cursor-pointer">
                <FileUp className="h-10 w-10 text-muted-foreground mb-2" />
                <p className="text-lg font-medium">Arrastra archivos aquí o haz clic para seleccionar</p>
                <p className="text-sm text-muted-foreground mt-1">Soporta imágenes, PDF y documentos (máx. 10MB)</p>
                <Button type="button" variant="outline" className="mt-4">
                  <Plus className="mr-2 h-4 w-4" />
                  Seleccionar archivos
                </Button>
              </label>
            </div>

            {/* Lista de archivos */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-2">
                <p className="font-medium">Archivos seleccionados:</p>
                <div className="space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-background/50 backdrop-blur-sm rounded-md border border-white/10"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <FileUp className="h-4 w-4 text-primary shrink-0" />
                        <span className="truncate">{file.name}</span>
                        <span className="text-xs text-muted-foreground shrink-0">
                          ({(file.size / 1024 / 1024).toFixed(2)} MB)
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(index)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Separator className="bg-white/10" />

          {/* Información adicional */}
          <div className="space-y-2">
            <Label htmlFor="additionalInfo" className="text-lg font-medium">
              Información adicional (opcional)
            </Label>
            <Textarea
              id="additionalInfo"
              placeholder="¿Hay algo más que quieras compartir con los diseñadores?"
              value={formData.additionalInfo}
              onChange={(e) => updateFormData({ additionalInfo: e.target.value })}
              className="min-h-[100px] bg-background/50 backdrop-blur-sm border-white/20"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="button" variant="outline" size="lg" onClick={prevStep} className="flex-1 py-6 text-lg">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Atrás
            </Button>
            <Button type="submit" size="lg" className="flex-1 py-6 text-lg">
              Publicar Proyecto
            </Button>
          </div>
        </motion.form>
      </div>
    </div>
  )
}
