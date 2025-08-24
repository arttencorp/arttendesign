"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Home,
  BarChart2,
  Users,
  FileText,
  CreditCard,
  Settings,
  HelpCircle,
  Bell,
  Search,
  Plus,
  ArrowRight,
  Wallet,
  TrendingUp,
  Clock,
  MessageSquare,
  Calendar,
  CheckCircle,
  PanelRight,
  Sparkles,
  Filter,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  Send,
  Paperclip,
  Image,
  Smile,
  ChevronRight,
  Star,
  StarHalf,
  Share2,
  MoreHorizontal,
  Layers,
  AlertCircle,
  Phone,
  Video,
  Circle,
  X,
  ArrowLeft,
  Upload,
  Briefcase,
  Palette,
  Monitor,
  Smartphone,
  Zap,
  ArrowLeftCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

export default function DemoPanelPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isLoaded, setIsLoaded] = useState(false)
  const [progress, setProgress] = useState(0)
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [messageText, setMessageText] = useState("")
  const [showNewProject, setShowNewProject] = useState(false)
  const [newProjectStep, setNewProjectStep] = useState(1)
  const [projectName, setProjectName] = useState("")
  const [projectDescription, setProjectDescription] = useState("")
  const [projectType, setProjectType] = useState("web")
  const [projectBudget, setProjectBudget] = useState("")
  const [projectDeadline, setProjectDeadline] = useState("")

  // Animación para las barras de progreso
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setProgress(75)
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [isLoaded])

  // Variantes para animaciones
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  }

  const pageVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      x: 20,
      transition: {
        duration: 0.2,
      },
    },
  }

  // Función para manejar el botón de nuevo proyecto
  const handleNewProject = () => {
    setShowNewProject(true)
    setNewProjectStep(1)
    setProjectName("")
    setProjectDescription("")
    setProjectType("web")
    setProjectBudget("")
    setProjectDeadline("")
  }

  // Función para cancelar la creación de un nuevo proyecto
  const handleCancelNewProject = () => {
    setShowNewProject(false)
  }

  // Función para avanzar al siguiente paso
  const handleNextStep = () => {
    if (newProjectStep < 4) {
      setNewProjectStep(newProjectStep + 1)
    } else {
      // Simular finalización
      setShowNewProject(false)
      // Podríamos mostrar una notificación de éxito aquí
    }
  }

  // Función para volver al paso anterior
  const handlePrevStep = () => {
    if (newProjectStep > 1) {
      setNewProjectStep(newProjectStep - 1)
    } else {
      setShowNewProject(false)
    }
  }

  // Función para volver al inicio (dashboard)
  const handleBackToHome = () => {
    setActiveTab("dashboard")
    setSelectedProject(null)
    setShowNewProject(false)
  }

  // Datos de ejemplo para gráficos
  const analyticsData = {
    visitors: [1200, 1900, 1500, 1800, 2200, 2100, 2500],
    engagement: [25, 40, 30, 35, 55, 50, 60],
    conversion: [5, 8, 6, 7, 12, 10, 15],
    months: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul"],
  }

  // Datos de ejemplo para proyectos
  const projectsData = [
    {
      id: "proj1",
      name: "Rediseño de Sitio Web",
      client: "TechCorp Inc.",
      deadline: "15 de Abril, 2025",
      progress: 75,
      status: "En progreso",
      statusColor: "blue",
      description:
        "Rediseño completo del sitio web corporativo con enfoque en experiencia de usuario y optimización para móviles.",
      team: ["AM", "JD"],
      tasks: [
        { name: "Wireframes", status: "Completado" },
        { name: "Diseño UI", status: "En progreso" },
        { name: "Desarrollo Frontend", status: "Pendiente" },
        { name: "Pruebas", status: "Pendiente" },
      ],
      updates: [
        { date: "28 Mar", text: "Wireframes aprobados por el cliente" },
        { date: "25 Mar", text: "Reunión inicial con el equipo de desarrollo" },
      ],
    },
    {
      id: "proj2",
      name: "Diseño de Logo",
      client: "GreenStart",
      deadline: "5 de Abril, 2025",
      progress: 90,
      status: "Revisión",
      statusColor: "amber",
      description:
        "Creación de identidad visual para startup de tecnología verde, incluyendo logo, paleta de colores y guía de estilo.",
      team: ["CR"],
      tasks: [
        { name: "Investigación", status: "Completado" },
        { name: "Conceptos", status: "Completado" },
        { name: "Refinamiento", status: "Completado" },
        { name: "Entrega Final", status: "En progreso" },
      ],
      updates: [
        { date: "27 Mar", text: "Cliente solicitó ajustes menores en colores" },
        { date: "20 Mar", text: "Presentación de conceptos finales" },
      ],
    },
    {
      id: "proj3",
      name: "Modelado 3D de Producto",
      client: "FutureGadgets",
      deadline: "Completado: 20 de Marzo, 2025",
      progress: 100,
      status: "Completado",
      statusColor: "green",
      description:
        "Modelado 3D de nuevo dispositivo electrónico para material promocional y presentaciones de producto.",
      team: ["MT"],
      tasks: [
        { name: "Modelado Base", status: "Completado" },
        { name: "Texturizado", status: "Completado" },
        { name: "Renderizado", status: "Completado" },
        { name: "Animaciones", status: "Completado" },
      ],
      updates: [
        { date: "20 Mar", text: "Entrega final y aprobación del cliente" },
        { date: "15 Mar", text: "Revisión final de renders" },
      ],
    },
    {
      id: "proj4",
      name: "Campaña de Marketing Digital",
      client: "SportFlex",
      deadline: "30 de Abril, 2025",
      progress: 40,
      status: "En progreso",
      statusColor: "blue",
      description:
        "Diseño de materiales para campaña de marketing digital, incluyendo banners, posts para redes sociales y landing page.",
      team: ["AM", "CR"],
      tasks: [
        { name: "Estrategia", status: "Completado" },
        { name: "Diseño de Banners", status: "En progreso" },
        { name: "Contenido Redes", status: "En progreso" },
        { name: "Landing Page", status: "Pendiente" },
      ],
      updates: [
        { date: "26 Mar", text: "Aprobación de conceptos iniciales" },
        { date: "22 Mar", text: "Kickoff del proyecto" },
      ],
    },
  ]

  // Datos de ejemplo para mensajes
  const messagesData = [
    {
      id: 1,
      user: {
        name: "Ana Martínez",
        avatar: "/placeholder.svg",
        initials: "AM",
        online: true,
        role: "Diseñadora UI/UX",
      },
      messages: [
        {
          id: 1,
          text: "Hola! He subido los nuevos diseños para el proyecto de rediseño web. ¿Podrías revisarlos cuando tengas un momento?",
          time: "10:30 AM",
          isUser: false,
        },
        {
          id: 2,
          text: "Claro, los revisaré esta tarde. ¿Hay alguna sección en particular a la que deba prestar más atención?",
          time: "10:45 AM",
          isUser: true,
        },
        {
          id: 3,
          text: "Sí, por favor revisa especialmente la página de productos. Hice algunos cambios en la navegación que creo que mejorarán la experiencia de usuario.",
          time: "11:00 AM",
          isUser: false,
        },
        {
          id: 4,
          text: "También adjunté un documento con algunas notas sobre los cambios realizados.",
          time: "11:02 AM",
          isUser: false,
          attachment: {
            name: "Notas_Rediseño_v2.pdf",
            size: "1.2 MB",
          },
        },
      ],
    },
    {
      id: 2,
      user: {
        name: "Carlos Rodríguez",
        avatar: "/placeholder.svg",
        initials: "CR",
        online: false,
        role: "Diseñador Gráfico",
      },
      messages: [
        {
          id: 1,
          text: "¿Podemos agendar una llamada para discutir el logo? Tengo algunas ideas que me gustaría compartir contigo.",
          time: "Ayer",
          isUser: false,
        },
        {
          id: 2,
          text: "Sí, estoy disponible mañana entre 10am y 12pm. ¿Te funciona algún horario en ese rango?",
          time: "Ayer",
          isUser: true,
        },
      ],
    },
    {
      id: 3,
      user: {
        name: "María Torres",
        avatar: "/placeholder.svg",
        initials: "MT",
        online: true,
        role: "Modeladora 3D",
      },
      messages: [
        {
          id: 1,
          text: "El cliente está muy satisfecho con los renders finales. ¡Buen trabajo en la coordinación del proyecto!",
          time: "Mar 20",
          isUser: false,
        },
        {
          id: 2,
          text: "Gracias María! Tu trabajo en los modelos 3D fue excelente. El cliente mencionó específicamente lo detallados que estaban.",
          time: "Mar 20",
          isUser: true,
        },
      ],
    },
  ]

  // Componente para el formulario de nuevo proyecto
  const renderNewProjectForm = () => {
    return (
      <motion.div
        key="new-project"
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="space-y-6"
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={handleCancelNewProject}>
              <X className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-bold">Nuevo Proyecto</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-[#333333] text-gray-300"
              onClick={handleCancelNewProject}
            >
              Cancelar
            </Button>
            {newProjectStep < 4 ? (
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleNextStep}>
                {newProjectStep === 3 ? "Crear Proyecto" : "Siguiente"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600" onClick={() => setShowNewProject(false)}>
                Finalizar
              </Button>
            )}
          </div>
        </div>

        {/* Indicador de progreso */}
        <div className="flex justify-between mb-8 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#222222] -translate-y-1/2 z-0"></div>
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step <= newProjectStep ? "bg-gradient-to-r from-blue-600 to-purple-600" : "bg-[#222222]"
                }`}
              >
                {step < newProjectStep ? <CheckCircle className="h-4 w-4" /> : <span>{step}</span>}
              </div>
              <span className="text-xs mt-2 text-gray-400">
                {step === 1 ? "Información" : step === 2 ? "Detalles" : step === 3 ? "Recursos" : "Confirmación"}
              </span>
            </div>
          ))}
        </div>

        {/* Contenido del paso actual */}
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-6">
          <AnimatePresence mode="wait">
            {newProjectStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-semibold mb-4">Información Básica</h2>
                  <p className="text-gray-400 mb-6">Proporciona la información básica para tu nuevo proyecto.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="project-name">Nombre del Proyecto</Label>
                    <Input
                      id="project-name"
                      placeholder="Ej: Rediseño de Sitio Web Corporativo"
                      className="mt-1 bg-[#1A1A1A] border-[#333333]"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="project-description">Descripción del Proyecto</Label>
                    <Textarea
                      id="project-description"
                      placeholder="Describe brevemente tu proyecto y sus objetivos..."
                      className="mt-1 bg-[#1A1A1A] border-[#333333] min-h-[120px]"
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {newProjectStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-semibold mb-4">Detalles del Proyecto</h2>
                  <p className="text-gray-400 mb-6">
                    Selecciona el tipo de proyecto y proporciona detalles adicionales.
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <Label className="mb-3 block">Tipo de Proyecto</Label>
                    <RadioGroup
                      value={projectType}
                      onValueChange={setProjectType}
                      className="grid grid-cols-1 md:grid-cols-3 gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="web" id="web" />
                        <Label htmlFor="web" className="flex items-center cursor-pointer">
                          <Monitor className="mr-2 h-4 w-4 text-blue-500" />
                          Diseño Web
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="graphic" id="graphic" />
                        <Label htmlFor="graphic" className="flex items-center cursor-pointer">
                          <Palette className="mr-2 h-4 w-4 text-purple-500" />
                          Diseño Gráfico
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="3d" id="3d" />
                        <Label htmlFor="3d" className="flex items-center cursor-pointer">
                          <Layers className="mr-2 h-4 w-4 text-amber-500" />
                          Modelado 3D
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="mobile" id="mobile" />
                        <Label htmlFor="mobile" className="flex items-center cursor-pointer">
                          <Smartphone className="mr-2 h-4 w-4 text-green-500" />
                          Diseño Móvil
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="marketing" id="marketing" />
                        <Label htmlFor="marketing" className="flex items-center cursor-pointer">
                          <Zap className="mr-2 h-4 w-4 text-red-500" />
                          Marketing Digital
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="other" id="other" />
                        <Label htmlFor="other" className="flex items-center cursor-pointer">
                          <Briefcase className="mr-2 h-4 w-4 text-gray-500" />
                          Otro
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="project-budget">Presupuesto Estimado (€)</Label>
                      <Input
                        id="project-budget"
                        placeholder="Ej: 2000"
                        className="mt-1 bg-[#1A1A1A] border-[#333333]"
                        value={projectBudget}
                        onChange={(e) => setProjectBudget(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="project-deadline">Fecha Límite</Label>
                      <Input
                        id="project-deadline"
                        type="date"
                        className="mt-1 bg-[#1A1A1A] border-[#333333]"
                        value={projectDeadline}
                        onChange={(e) => setProjectDeadline(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {newProjectStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-semibold mb-4">Recursos y Referencias</h2>
                  <p className="text-gray-400 mb-6">
                    Sube archivos de referencia o proporciona enlaces a ejemplos que te gusten.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="border-2 border-dashed border-[#333333] rounded-lg p-8 text-center">
                    <Upload className="h-10 w-10 text-gray-500 mx-auto mb-4" />
                    <h3 className="font-medium mb-2">Arrastra y suelta archivos aquí</h3>
                    <p className="text-sm text-gray-400 mb-4">
                      O haz clic para seleccionar archivos desde tu dispositivo
                    </p>
                    <Button variant="outline" className="border-[#333333]">
                      Seleccionar Archivos
                    </Button>
                    <p className="text-xs text-gray-500 mt-4">
                      Formatos soportados: JPG, PNG, PDF, AI, PSD, SKETCH (Máx. 50MB)
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="project-references">Enlaces de Referencia</Label>
                    <Textarea
                      id="project-references"
                      placeholder="Añade enlaces a sitios web, imágenes o proyectos que te gusten como referencia..."
                      className="mt-1 bg-[#1A1A1A] border-[#333333] min-h-[100px]"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {newProjectStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-semibold mb-4">¡Proyecto Creado Exitosamente!</h2>
                  <p className="text-gray-400 mb-6">
                    Tu proyecto ha sido creado y asignado a nuestro equipo. Te contactaremos pronto para comenzar a
                    trabajar.
                  </p>
                </div>

                <div className="bg-[#1A1A1A] rounded-lg p-6 space-y-4">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-8 w-8 text-green-500" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-400">Nombre del Proyecto</p>
                      <p className="font-medium">{projectName || "Nuevo Proyecto de Diseño"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Tipo de Proyecto</p>
                      <p className="font-medium">
                        {projectType === "web"
                          ? "Diseño Web"
                          : projectType === "graphic"
                            ? "Diseño Gráfico"
                            : projectType === "3d"
                              ? "Modelado 3D"
                              : projectType === "mobile"
                                ? "Diseño Móvil"
                                : projectType === "marketing"
                                  ? "Marketing Digital"
                                  : "Otro"}
                      </p>
                    </div>
                    {projectBudget && (
                      <div>
                        <p className="text-sm text-gray-400">Presupuesto Estimado</p>
                        <p className="font-medium">€{projectBudget}</p>
                      </div>
                    )}
                    {projectDeadline && (
                      <div>
                        <p className="text-sm text-gray-400">Fecha Límite</p>
                        <p className="font-medium">{projectDeadline}</p>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#222222]">
                    <p className="text-sm text-gray-400 mb-2">Próximos Pasos:</p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                        <span>Revisaremos tu solicitud y te asignaremos un diseñador</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                        <span>Recibirás una notificación cuando el diseñador comience a trabajar</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                        <span>Podrás seguir el progreso y comunicarte con el equipo desde tu panel</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Botones de navegación */}
        {newProjectStep > 1 && newProjectStep < 4 && (
          <div className="flex justify-start">
            <Button variant="outline" size="sm" className="border-[#333333]" onClick={handlePrevStep}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Anterior
            </Button>
          </div>
        )}
      </motion.div>
    )
  }

  // Renderizado condicional basado en la pestaña activa
  const renderContent = () => {
    // Si estamos en modo de creación de nuevo proyecto
    if (showNewProject) {
      return renderNewProjectForm()
    }

    switch (activeTab) {
      case "dashboard":
        return (
          <motion.div key="dashboard" variants={pageVariants} initial="hidden" animate="visible" exit="exit">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex justify-between items-center mb-6"
            >
              <div>
                <h1 className="text-2xl font-bold">Bienvenido, Cliente Demo</h1>
                <p className="text-gray-400">Aquí tienes un resumen de tus proyectos y actividades</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="border-[#333333] text-gray-300">
                  <Clock className="mr-2 h-4 w-4" />
                  Últimos 30 días
                </Button>
                <Button
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                  onClick={handleNewProject}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Nuevo Proyecto
                </Button>
              </div>
            </motion.div>

            {/* Stats cards */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6"
            >
              <motion.div
                variants={itemVariants}
                className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-gray-400">Proyectos Activos</p>
                    <h3 className="text-2xl font-bold mt-1">5</h3>
                  </div>
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-500" />
                  </div>
                </div>
                <div className="flex items-center text-xs text-green-500">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  <span>+2 desde el mes pasado</span>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-green-500/50 hover:shadow-[0_0_15px_rgba(34,197,94,0.1)] transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-gray-400">Presupuesto Total</p>
                    <h3 className="text-2xl font-bold mt-1">€3,250</h3>
                  </div>
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <Wallet className="h-5 w-5 text-green-500" />
                  </div>
                </div>
                <div className="flex items-center text-xs text-green-500">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  <span>+€750 desde el mes pasado</span>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-amber-500/50 hover:shadow-[0_0_15px_rgba(245,158,11,0.1)] transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-gray-400">Diseñadores Asignados</p>
                    <h3 className="text-2xl font-bold mt-1">3</h3>
                  </div>
                  <div className="p-2 bg-amber-500/10 rounded-lg">
                    <Users className="h-5 w-5 text-amber-500" />
                  </div>
                </div>
                <div className="flex items-center text-xs text-amber-500">
                  <span>Equipo estable</span>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.1)] transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-gray-400">Mensajes sin leer</p>
                    <h3 className="text-2xl font-bold mt-1">7</h3>
                  </div>
                  <div className="p-2 bg-purple-500/10 rounded-lg">
                    <MessageSquare className="h-5 w-5 text-purple-500" />
                  </div>
                </div>
                <div className="flex items-center text-xs text-purple-500">
                  <span>3 nuevos hoy</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Projects and Calendar */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Projects */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="lg:col-span-2 bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-blue-500/20 transition-all duration-300"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold">Proyectos Recientes</h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-blue-500 hover:text-blue-400 group"
                    onClick={() => setActiveTab("projects")}
                  >
                    Ver todos
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>

                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.3 }}
                    className="border border-[#222222] rounded-lg p-4 hover:bg-[#1A1A1A] transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-1 p-2 rounded-md bg-blue-500/10">
                          <PanelRight className="h-4 w-4 text-blue-500" />
                        </div>
                        <div>
                          <h3 className="font-medium">Rediseño de Sitio Web</h3>
                          <p className="text-xs text-gray-400 mt-1">Fecha límite: 15 de Abril, 2025</p>
                        </div>
                      </div>
                      <Badge className="bg-blue-500 hover:bg-blue-600">En progreso</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Progreso</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-1.5 bg-[#222222]" />
                    </div>
                    <div className="mt-3 flex justify-between items-center">
                      <div className="flex -space-x-2">
                        <Avatar className="h-6 w-6 border-2 border-[#111111]">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>AM</AvatarFallback>
                        </Avatar>
                        <Avatar className="h-6 w-6 border-2 border-[#111111]">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                        onClick={() => {
                          setSelectedProject("proj1")
                          setActiveTab("projects")
                        }}
                      >
                        Ver detalles
                      </Button>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.3 }}
                    className="border border-[#222222] rounded-lg p-4 hover:bg-[#1A1A1A] transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-1 p-2 rounded-md bg-amber-500/10">
                          <Sparkles className="h-4 w-4 text-amber-500" />
                        </div>
                        <div>
                          <h3 className="font-medium">Diseño de Logo</h3>
                          <p className="text-xs text-gray-400 mt-1">Fecha límite: 5 de Abril, 2025</p>
                        </div>
                      </div>
                      <Badge className="bg-amber-500 hover:bg-amber-600">Revisión</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Progreso</span>
                        <span>90%</span>
                      </div>
                      <Progress value={90} className="h-1.5 bg-[#222222]" />
                    </div>
                    <div className="mt-3 flex justify-between items-center">
                      <div className="flex -space-x-2">
                        <Avatar className="h-6 w-6 border-2 border-[#111111]">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>CR</AvatarFallback>
                        </Avatar>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                        onClick={() => {
                          setSelectedProject("proj2")
                          setActiveTab("projects")
                        }}
                      >
                        Ver detalles
                      </Button>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6, duration: 0.3 }}
                    className="border border-[#222222] rounded-lg p-4 hover:bg-[#1A1A1A] transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-1 p-2 rounded-md bg-green-500/10">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        </div>
                        <div>
                          <h3 className="font-medium">Modelado 3D de Producto</h3>
                          <p className="text-xs text-gray-400 mt-1">Completado: 20 de Marzo, 2025</p>
                        </div>
                      </div>
                      <Badge className="bg-green-500 hover:bg-green-600">Completado</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Progreso</span>
                        <span>100%</span>
                      </div>
                      <Progress value={100} className="h-1.5 bg-[#222222]" />
                    </div>
                    <div className="mt-3 flex justify-between items-center">
                      <div className="flex -space-x-2">
                        <Avatar className="h-6 w-6 border-2 border-[#111111]">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>MT</AvatarFallback>
                        </Avatar>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                        onClick={() => {
                          setSelectedProject("proj3")
                          setActiveTab("projects")
                        }}
                      >
                        Ver detalles
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Calendar & Upcoming */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-purple-500/20 transition-all duration-300"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold">Próximas Entregas</h2>
                  <Button variant="ghost" size="sm" className="text-purple-500 hover:text-purple-400">
                    <Calendar className="h-4 w-4" />
                  </Button>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 border border-[#222222] rounded-lg hover:bg-[#1A1A1A] transition-all duration-300">
                    <div className="flex flex-col items-center justify-center bg-blue-500/10 rounded-lg p-2 min-w-[40px]">
                      <span className="text-xs text-blue-500">ABR</span>
                      <span className="text-lg font-bold text-blue-500">15</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Entrega de Wireframes</h3>
                      <p className="text-xs text-gray-400 mt-1">Proyecto: Rediseño de Sitio Web</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 border border-[#222222] rounded-lg hover:bg-[#1A1A1A] transition-all duration-300">
                    <div className="flex flex-col items-center justify-center bg-amber-500/10 rounded-lg p-2 min-w-[40px]">
                      <span className="text-xs text-amber-500">ABR</span>
                      <span className="text-lg font-bold text-amber-500">05</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Revisión Final de Logo</h3>
                      <p className="text-xs text-gray-400 mt-1">Proyecto: Diseño de Logo</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 border border-[#222222] rounded-lg hover:bg-[#1A1A1A] transition-all duration-300">
                    <div className="flex flex-col items-center justify-center bg-purple-500/10 rounded-lg p-2 min-w-[40px]">
                      <span className="text-xs text-purple-500">ABR</span>
                      <span className="text-lg font-bold text-purple-500">20</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Inicio de Campaña</h3>
                      <p className="text-xs text-gray-400 mt-1">Proyecto: Marketing Digital</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#222222]">
                  <h3 className="font-medium text-sm mb-3">Mensajes Recientes</h3>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback>AM</AvatarFallback>
                      </Avatar>
                      <div className="bg-[#1A1A1A] rounded-lg p-2 text-sm flex-1">
                        <p className="text-xs font-medium">Ana Martínez</p>
                        <p className="text-xs text-gray-300">He subido los nuevos diseños para tu revisión.</p>
                        <p className="text-[10px] text-gray-500 mt-1">Hace 2 horas</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback>CR</AvatarFallback>
                      </Avatar>
                      <div className="bg-[#1A1A1A] rounded-lg p-2 text-sm flex-1">
                        <p className="text-xs font-medium">Carlos Rodríguez</p>
                        <p className="text-xs text-gray-300">¿Podemos agendar una llamada para discutir el logo?</p>
                        <p className="text-[10px] text-gray-500 mt-1">Ayer</p>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full mt-3 text-xs h-8"
                    onClick={() => setActiveTab("messages")}
                  >
                    Ver todos los mensajes
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-6 bg-gradient-to-br from-[#111111] to-[#151515] border border-[#222222] rounded-xl p-5"
            >
              <h2 className="font-bold mb-4">Acciones Rápidas</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 hover:scale-[1.02]"
                  onClick={handleNewProject}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Solicitar Servicio
                </Button>
                <Button
                  variant="outline"
                  className="border-[#333333] hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-300"
                  onClick={() => setActiveTab("messages")}
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Mensajes
                </Button>
                <Button
                  variant="outline"
                  className="border-[#333333] hover:border-green-500/50 hover:bg-green-500/5 transition-all duration-300"
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  Facturación
                </Button>
                <Button
                  variant="outline"
                  className="border-[#333333] hover:border-purple-500/50 hover:bg-purple-500/5 transition-all duration-300"
                >
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Soporte
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )

      case "analytics":
        return (
          <motion.div
            key="analytics"
            variants={pageVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            {/* Botón para volver al inicio */}
            <Button variant="outline" size="sm" className="mb-4 border-[#333333]" onClick={handleBackToHome}>
              <ArrowLeftCircle className="mr-2 h-4 w-4" />
              Volver al Inicio
            </Button>

            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold">Analíticas</h1>
                <p className="text-gray-400">Monitorea el rendimiento de tus proyectos y campañas</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="border-[#333333] text-gray-300">
                  <Clock className="mr-2 h-4 w-4" />
                  Últimos 30 días
                </Button>
                <Button variant="outline" size="sm" className="border-[#333333] text-gray-300">
                  <Download className="mr-2 h-4 w-4" />
                  Exportar
                </Button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <motion.div
                variants={itemVariants}
                className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-400">Visitantes</p>
                    <h3 className="text-2xl font-bold mt-1">2,543</h3>
                    <div className="flex items-center text-xs text-green-500 mt-1">
                      <ArrowUpRight className="h-3 w-3 mr-1" />
                      <span>+12.5%</span>
                    </div>
                  </div>
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <Users className="h-5 w-5 text-blue-500" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-green-500/50 transition-all duration-300"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-400">Tasa de Conversión</p>
                    <h3 className="text-2xl font-bold mt-1">3.2%</h3>
                    <div className="flex items-center text-xs text-green-500 mt-1">
                      <ArrowUpRight className="h-3 w-3 mr-1" />
                      <span>+0.8%</span>
                    </div>
                  </div>
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-amber-500/50 transition-all duration-300"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-400">Tiempo Promedio</p>
                    <h3 className="text-2xl font-bold mt-1">4:32</h3>
                    <div className="flex items-center text-xs text-green-500 mt-1">
                      <ArrowUpRight className="h-3 w-3 mr-1" />
                      <span>+0:45</span>
                    </div>
                  </div>
                  <div className="p-2 bg-amber-500/10 rounded-lg">
                    <Clock className="h-5 w-5 text-amber-500" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-red-500/50 transition-all duration-300"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-400">Tasa de Rebote</p>
                    <h3 className="text-2xl font-bold mt-1">42.3%</h3>
                    <div className="flex items-center text-xs text-red-500 mt-1">
                      <ArrowDownRight className="h-3 w-3 mr-1" />
                      <span>+2.1%</span>
                    </div>
                  </div>
                  <div className="p-2 bg-red-500/10 rounded-lg">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div variants={itemVariants} className="bg-[#111111] border border-[#222222] rounded-xl p-5">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-bold">Visitantes</h2>
                  <Select defaultValue="7days">
                    <SelectTrigger className="w-[140px] h-8 text-xs bg-[#1A1A1A] border-[#333333]">
                      <SelectValue placeholder="Periodo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7days">Últimos 7 días</SelectItem>
                      <SelectItem value="30days">Últimos 30 días</SelectItem>
                      <SelectItem value="90days">Últimos 90 días</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="h-[250px] flex items-end justify-between px-2">
                  {analyticsData.visitors.map((value, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div
                        className="w-12 bg-gradient-to-t from-blue-500/20 to-blue-500/80 rounded-t-sm"
                        style={{
                          height: `${(value / Math.max(...analyticsData.visitors)) * 180}px`,
                          transition: "height 1s ease-out",
                        }}
                      ></div>
                      <span className="text-xs text-gray-400 mt-2">{analyticsData.months[index]}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="bg-[#111111] border border-[#222222] rounded-xl p-5">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-bold">Engagement por Proyecto</h2>
                  <Button variant="ghost" size="sm" className="h-8 text-xs">
                    <Filter className="h-3 w-3 mr-1" />
                    Filtrar
                  </Button>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Rediseño de Sitio Web</span>
                      <span className="text-blue-500">78%</span>
                    </div>
                    <Progress value={78} className="h-2 bg-[#222222]" indicatorClassName="bg-blue-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Diseño de Logo</span>
                      <span className="text-amber-500">92%</span>
                    </div>
                    <Progress value={92} className="h-2 bg-[#222222]" indicatorClassName="bg-amber-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Modelado 3D</span>
                      <span className="text-green-500">100%</span>
                    </div>
                    <Progress value={100} className="h-2 bg-[#222222]" indicatorClassName="bg-green-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Campaña Marketing</span>
                      <span className="text-purple-500">45%</span>
                    </div>
                    <Progress value={45} className="h-2 bg-[#222222]" indicatorClassName="bg-purple-500" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Additional Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div variants={itemVariants} className="bg-[#111111] border border-[#222222] rounded-xl p-5">
                <h2 className="font-bold mb-4">Fuentes de Tráfico</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                      <span className="text-sm">Directo</span>
                    </div>
                    <span className="text-sm">45%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-purple-500 mr-2"></div>
                      <span className="text-sm">Redes Sociales</span>
                    </div>
                    <span className="text-sm">30%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm">Búsqueda</span>
                    </div>
                    <span className="text-sm">15%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-amber-500 mr-2"></div>
                      <span className="text-sm">Referidos</span>
                    </div>
                    <span className="text-sm">10%</span>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="bg-[#111111] border border-[#222222] rounded-xl p-5">
                <h2 className="font-bold mb-4">Dispositivos</h2>
                <div className="flex justify-center space-x-6">
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-[#1A1A1A] border-4 border-blue-500 flex items-center justify-center">
                      <span className="text-xl font-bold">62%</span>
                    </div>
                    <span className="text-sm mt-2">Móvil</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-[#1A1A1A] border-4 border-purple-500 flex items-center justify-center">
                      <span className="text-xl font-bold">28%</span>
                    </div>
                    <span className="text-sm mt-2">Desktop</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-[#1A1A1A] border-4 border-amber-500 flex items-center justify-center">
                      <span className="text-xl font-bold">10%</span>
                    </div>
                    <span className="text-sm mt-2">Tablet</span>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="bg-[#111111] border border-[#222222] rounded-xl p-5">
                <h2 className="font-bold mb-4">Satisfacción del Cliente</h2>
                <div className="flex items-center justify-center mb-4">
                  <div className="w-32 h-32 rounded-full bg-[#1A1A1A] border-8 border-green-500 flex items-center justify-center">
                    <span className="text-3xl font-bold">4.8</span>
                  </div>
                </div>
                <div className="flex justify-center space-x-1">
                  <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                  <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                  <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                  <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                  <StarHalf className="h-5 w-5 text-amber-400 fill-amber-400" />
                </div>
                <p className="text-center text-sm text-gray-400 mt-2">Basado en 24 valoraciones</p>
              </motion.div>
            </div>
          </motion.div>
        )

      case "projects":
        return (
          <motion.div
            key="projects"
            variants={pageVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            {/* Botón para volver al inicio */}
            <Button variant="outline" size="sm" className="mb-4 border-[#333333]" onClick={handleBackToHome}>
              <ArrowLeftCircle className="mr-2 h-4 w-4" />
              Volver al Inicio
            </Button>

            {selectedProject ? (
              // Vista detallada del proyecto
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setSelectedProject(null)}>
                      <ChevronRight className="h-4 w-4 rotate-180" />
                    </Button>
                    <h1 className="text-2xl font-bold">{projectsData.find((p) => p.id === selectedProject)?.name}</h1>
                    <Badge className={`bg-${projectsData.find((p) => p.id === selectedProject)?.statusColor}-500`}>
                      {projectsData.find((p) => p.id === selectedProject)?.status}
                    </Badge>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="border-[#333333] text-gray-300">
                      <Share2 className="mr-2 h-4 w-4" />
                      Compartir
                    </Button>
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Contactar Diseñador
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <motion.div variants={itemVariants} className="bg-[#111111] border border-[#222222] rounded-xl p-5">
                      <h2 className="font-bold mb-4">Información del Proyecto</h2>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-gray-400">Cliente</p>
                          <p className="font-medium">{projectsData.find((p) => p.id === selectedProject)?.client}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Descripción</p>
                          <p className="text-sm">{projectsData.find((p) => p.id === selectedProject)?.description}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Fecha Límite</p>
                          <p className="font-medium">{projectsData.find((p) => p.id === selectedProject)?.deadline}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Progreso</p>
                          <div className="flex justify-between text-xs mt-1">
                            <span>Completado</span>
                            <span>{projectsData.find((p) => p.id === selectedProject)?.progress}%</span>
                          </div>
                          <Progress
                            value={projectsData.find((p) => p.id === selectedProject)?.progress}
                            className="h-2 mt-1 bg-[#222222]"
                          />
                        </div>
                      </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="bg-[#111111] border border-[#222222] rounded-xl p-5">
                      <h2 className="font-bold mb-4">Tareas</h2>
                      <div className="space-y-3">
                        {projectsData
                          .find((p) => p.id === selectedProject)
                          ?.tasks.map((task, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-3 border border-[#222222] rounded-lg"
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`p-1.5 rounded-md ${
                                    task.status === "Completado"
                                      ? "bg-green-500/10"
                                      : task.status === "En progreso"
                                        ? "bg-blue-500/10"
                                        : "bg-gray-500/10"
                                  }`}
                                >
                                  {task.status === "Completado" ? (
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                  ) : task.status === "En progreso" ? (
                                    <Clock className="h-4 w-4 text-blue-500" />
                                  ) : (
                                    <Circle className="h-4 w-4 text-gray-500" />
                                  )}
                                </div>
                                <span>{task.name}</span>
                              </div>
                              <Badge
                                className={`${
                                  task.status === "Completado"
                                    ? "bg-green-500"
                                    : task.status === "En progreso"
                                      ? "bg-blue-500"
                                      : "bg-gray-500"
                                }`}
                              >
                                {task.status}
                              </Badge>
                            </div>
                          ))}
                      </div>
                    </motion.div>
                  </div>

                  <div className="space-y-6">
                    <motion.div variants={itemVariants} className="bg-[#111111] border border-[#222222] rounded-xl p-5">
                      <h2 className="font-bold mb-4">Equipo</h2>
                      <div className="space-y-3">
                        {projectsData
                          .find((p) => p.id === selectedProject)
                          ?.team.map((member, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 border border-[#222222] rounded-lg">
                              <Avatar>
                                <AvatarImage src="/placeholder.svg" />
                                <AvatarFallback>{member}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">
                                  {member === "AM"
                                    ? "Ana Martínez"
                                    : member === "JD"
                                      ? "Juan Díaz"
                                      : member === "CR"
                                        ? "Carlos Rodríguez"
                                        : "María Torres"}
                                </p>
                                <p className="text-xs text-gray-400">
                                  {member === "AM"
                                    ? "Diseñadora UI/UX"
                                    : member === "JD"
                                      ? "Desarrollador Frontend"
                                      : member === "CR"
                                        ? "Diseñador Gráfico"
                                        : "Modeladora 3D"}
                                </p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="bg-[#111111] border border-[#222222] rounded-xl p-5">
                      <h2 className="font-bold mb-4">Actualizaciones Recientes</h2>
                      <div className="space-y-3">
                        {projectsData
                          .find((p) => p.id === selectedProject)
                          ?.updates.map((update, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <div className="flex flex-col items-center justify-center bg-blue-500/10 rounded-lg p-2 min-w-[40px]">
                                <span className="text-xs text-blue-500">MAR</span>
                                <span className="text-lg font-bold text-blue-500">{update.date.split(" ")[0]}</span>
                              </div>
                              <div className="bg-[#1A1A1A] rounded-lg p-3 flex-1">
                                <p className="text-sm">{update.text}</p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ) : (
              // Vista de lista de proyectos
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-2xl font-bold">Proyectos</h1>
                    <p className="text-gray-400">Gestiona y monitorea todos tus proyectos</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="border-[#333333] text-gray-300">
                      <Filter className="mr-2 h-4 w-4" />
                      Filtrar
                    </Button>
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleNewProject}>
                      <Plus className="mr-2 h-4 w-4" />
                      Nuevo Proyecto
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projectsData.map((project) => (
                    <motion.div
                      key={project.id}
                      variants={itemVariants}
                      className="bg-[#111111] border border-[#222222] rounded-xl p-5 hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] transition-all duration-300 cursor-pointer"
                      onClick={() => setSelectedProject(project.id)}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-start gap-3">
                          <div
                            className={`mt-1 p-2 rounded-md ${
                              project.status === "En progreso"
                                ? "bg-blue-500/10"
                                : project.status === "Revisión"
                                  ? "bg-amber-500/10"
                                  : "bg-green-500/10"
                            }`}
                          >
                            {project.status === "En progreso" ? (
                              <PanelRight className="h-4 w-4 text-blue-500" />
                            ) : project.status === "Revisión" ? (
                              <Sparkles className="h-4 w-4 text-amber-500" />
                            ) : (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium">{project.name}</h3>
                            <p className="text-xs text-gray-400 mt-1">Cliente: {project.client}</p>
                          </div>
                        </div>
                        <Badge className={`bg-${project.statusColor}-500`}>{project.status}</Badge>
                      </div>
                      <p className="text-xs text-gray-400 mb-3 line-clamp-2">{project.description}</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Progreso</span>
                          <span>{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-1.5 bg-[#222222]" />
                      </div>
                      <div className="mt-3 flex justify-between items-center">
                        <div className="flex -space-x-2">
                          {project.team.map((member, index) => (
                            <Avatar key={index} className="h-6 w-6 border-2 border-[#111111]">
                              <AvatarImage src="/placeholder.svg" />
                              <AvatarFallback>{member}</AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                        <div className="flex items-center text-xs text-gray-400">
                          <Calendar className="h-3 w-3 mr-1" />
                          <span>{project.deadline.split(":")[0]}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )

      case "messages":
        return (
          <motion.div
            key="messages"
            variants={pageVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="h-[calc(100vh-140px)]"
          >
            {/* Botón para volver al inicio */}
            <Button variant="outline" size="sm" className="mb-4 border-[#333333]" onClick={handleBackToHome}>
              <ArrowLeftCircle className="mr-2 h-4 w-4" />
              Volver al Inicio
            </Button>

            <div className="flex h-full">
              {/* Lista de conversaciones */}
              <div className="w-80 border-r border-[#222222] h-full overflow-y-auto">
                <div className="p-4">
                  <div className="relative mb-4">
                    <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <Input
                      placeholder="Buscar mensajes..."
                      className="pl-8 bg-[#1A1A1A] border-[#333333] focus:border-blue-500 text-sm"
                    />
                  </div>

                  <h2 className="text-sm font-semibold mb-3">Conversaciones</h2>

                  <div className="space-y-2">
                    {messagesData.map((chat) => (
                      <div
                        key={chat.id}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                          chat.id === 1 ? "bg-blue-500/10 border border-blue-500/30" : "hover:bg-[#1A1A1A]"
                        }`}
                      >
                        <div className="relative">
                          <Avatar>
                            <AvatarImage src={chat.user.avatar} />
                            <AvatarFallback>{chat.user.initials}</AvatarFallback>
                          </Avatar>
                          {chat.user.online && (
                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#111111]"></span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center">
                            <p className="font-medium text-sm truncate">{chat.user.name}</p>
                            <span className="text-xs text-gray-400">
                              {chat.messages[chat.messages.length - 1].time}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 truncate">
                            {chat.messages[chat.messages.length - 1].text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Área de chat */}
              <div className="flex-1 flex flex-col h-full">
                {/* Header del chat */}
                <div className="border-b border-[#222222] p-4 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback>AM</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">Ana Martínez</p>
                      <p className="text-xs text-gray-400">Diseñadora UI/UX • En línea</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Mensajes */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messagesData[0].messages.map((message) => (
                    <div key={message.id} className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}>
                      {!message.isUser && (
                        <Avatar className="h-8 w-8 mr-2 mt-1">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>AM</AvatarFallback>
                        </Avatar>
                      )}
                      <div className={`max-w-[70%] ${message.isUser ? "bg-blue-600" : "bg-[#1A1A1A]"} rounded-lg p-3`}>
                        <p className="text-sm">{message.text}</p>
                        {message.attachment && (
                          <div className="mt-2 bg-[#111111] rounded p-2 flex items-center gap-2">
                            <FileText className="h-4 w-4 text-blue-500" />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium truncate">{message.attachment.name}</p>
                              <p className="text-xs text-gray-400">{message.attachment.size}</p>
                            </div>
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                        <p className="text-[10px] text-gray-400 mt-1">{message.time}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input de mensaje */}
                <div className="border-t border-[#222222] p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 relative">
                      <Input
                        placeholder="Escribe un mensaje..."
                        className="bg-[#1A1A1A] border-[#333333] focus:border-blue-500 pr-24"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                      />
                      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Paperclip className="h-4 w-4 text-gray-400" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Image className="h-4 w-4 text-gray-400" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Smile className="h-4 w-4 text-gray-400" />
                        </Button>
                      </div>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700 h-10 w-10 p-0">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Header con notificación de demo */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-2 text-sm font-medium">
        Esta es una demostración del panel de cliente. Los datos son ficticios y las funciones son limitadas.
      </div>

      <div className="flex">
        {/* Sidebar */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-64 h-screen bg-[#111111] border-r border-[#222222] fixed"
        >
          <div className="p-4 border-b border-[#222222] flex items-center space-x-2">
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">ArttenDesign</h1>
              <p className="text-xs text-gray-400">Panel de Cliente</p>
            </div>
          </div>

          <div className="p-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-gray-500 mb-2 px-2">PRINCIPAL</p>
              <Button
                variant="ghost"
                className={`w-full justify-start ${activeTab === "dashboard" ? "bg-[#1E1E1E]" : ""}`}
                onClick={() => setActiveTab("dashboard")}
              >
                <Home className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
              <Button
                variant="ghost"
                className={`w-full justify-start ${activeTab === "analytics" ? "bg-[#1E1E1E]" : ""}`}
                onClick={() => setActiveTab("analytics")}
              >
                <BarChart2 className="mr-2 h-4 w-4" />
                Analíticas
              </Button>
              <Button
                variant="ghost"
                className={`w-full justify-start ${activeTab === "projects" ? "bg-[#1E1E1E]" : ""}`}
                onClick={() => setActiveTab("projects")}
              >
                <FileText className="mr-2 h-4 w-4" />
                Proyectos
              </Button>
              <Button
                variant="ghost"
                className={`w-full justify-start ${activeTab === "messages" ? "bg-[#1E1E1E]" : ""}`}
                onClick={() => setActiveTab("messages")}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Mensajes
              </Button>
            </div>

            <div className="mt-6 space-y-1">
              <p className="text-xs font-semibold text-gray-500 mb-2 px-2">CUENTA</p>
              <Button variant="ghost" className="w-full justify-start">
                <Users className="mr-2 h-4 w-4" />
                Equipo
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <CreditCard className="mr-2 h-4 w-4" />
                Facturación
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Settings className="mr-2 h-4 w-4" />
                Configuración
              </Button>
            </div>

            <div className="mt-6 space-y-1">
              <p className="text-xs font-semibold text-gray-500 mb-2 px-2">SOPORTE</p>
              <Button variant="ghost" className="w-full justify-start">
                <HelpCircle className="mr-2 h-4 w-4" />
                Ayuda
              </Button>
            </div>

            <div className="mt-10 p-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg border border-blue-500/20">
              <h3 className="font-medium text-sm mb-2">¿Necesitas un nuevo diseño?</h3>
              <p className="text-xs text-gray-300 mb-3">Solicita un nuevo servicio de diseño en minutos</p>
              <Button
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                onClick={handleNewProject}
              >
                <Plus className="mr-2 h-4 w-4" />
                Solicitar Servicio
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Main content */}
        <div className="ml-64 flex-1">
          {/* Top navigation */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="border-b border-[#222222] p-4 flex justify-between items-center"
          >
            <div className="flex items-center w-1/2">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Buscar proyectos, diseñadores..."
                  className="pl-8 bg-[#1A1A1A] border-[#333333] focus:border-blue-500"
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
              </Button>
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <span className="text-white font-medium text-sm">CD</span>
              </div>
            </div>
          </motion.div>

          {/* Content area */}
          <div className="p-6">
            <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
