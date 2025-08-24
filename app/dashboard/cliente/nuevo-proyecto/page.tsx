"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Step1NameInput } from "@/components/proyecto/step1-name"
import { Step2Description } from "@/components/proyecto/step2-description"
import { Step3Details } from "@/components/proyecto/step3-details"
import { Step4Loading } from "@/components/proyecto/step4-loading"
import { Step5Success } from "@/components/proyecto/step5-success"

export default function NuevoProyecto() {
  const router = useRouter()
  const { user } = useAuth()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    deadline: "",
    budget: "",
    files: [],
    additionalInfo: "",
  })

  // Verificar que solo los clientes puedan acceder a esta página
  useEffect(() => {
    if (user && user.role !== "cliente") {
      router.push("/dashboard/" + user.role)
    }
  }, [user, router])

  // Actualizar los datos del formulario
  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }))
  }

  // Avanzar al siguiente paso
  const nextStep = () => {
    setStep((prev) => prev + 1)
  }

  // Retroceder al paso anterior
  const prevStep = () => {
    setStep((prev) => prev - 1)
  }

  // Enviar el formulario
  const submitForm = () => {
    // Simular envío del formulario
    setStep(4) // Mostrar pantalla de carga

    // Después de 3 segundos, mostrar pantalla de éxito
    setTimeout(() => {
      setStep(5)

      // Crear el nuevo proyecto
      const newProject = {
        id: Date.now().toString(),
        title: formData.name,
        description: formData.description,
        category: formData.category,
        deadline: formData.deadline,
        budget: formData.budget,
        date: new Date().toLocaleDateString(),
        status: "Pendiente",
        clientId: user?.id,
        unreadMessages: 0,
        additionalDetails: formData.additionalInfo,
      }

      // Guardar en proyectos del cliente
      const clientProjects = JSON.parse(localStorage.getItem("clientProjects") || "[]")
      localStorage.setItem("clientProjects", JSON.stringify([...clientProjects, newProject]))

      // Guardar en proyectos disponibles para diseñadores
      const availableProjects = JSON.parse(localStorage.getItem("availableProjects") || "[]")
      localStorage.setItem("availableProjects", JSON.stringify([...availableProjects, newProject]))

      // Disparar evento para actualizar la interfaz
      window.dispatchEvent(new Event("clientProjectsUpdated"))
      window.dispatchEvent(new Event("availableProjectsUpdated"))
    }, 3000)
  }

  // Redirigir al dashboard
  const goToDashboard = () => {
    router.push("/dashboard/cliente")
  }

  // Renderizar el paso actual
  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1NameInput formData={formData} updateFormData={updateFormData} nextStep={nextStep} />
      case 2:
        return (
          <Step2Description
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )
      case 3:
        return (
          <Step3Details
            formData={formData}
            updateFormData={updateFormData}
            submitForm={submitForm}
            prevStep={prevStep}
          />
        )
      case 4:
        return <Step4Loading />
      case 5:
        return <Step5Success goToDashboard={goToDashboard} />
      default:
        return null
    }
  }

  return <>{renderStep()}</>
}
