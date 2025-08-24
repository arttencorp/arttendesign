"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Star,
  MessageSquare,
  Bell,
  Search,
  ChevronLeft,
  ChevronRight,
  Home,
  FileText,
  Settings,
  PlusCircle,
  Clock,
  Calendar,
  BarChart2,
  Zap,
  Users,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

// Exportando el componente BrowserPreview para que pueda ser importado por otros archivos
export function BrowserPreview() {
  const [activeTab, setActiveTab] = useState("actividad")

  return (
    <div className="w-full max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-gray-800">
      {/* Browser chrome */}
      <div className="bg-[#1A1A1A] p-3 border-b border-gray-800 flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex items-center gap-2 ml-3">
          <button className="text-gray-400 hover:text-white transition-colors">
            <ChevronLeft size={16} />
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
        <div className="flex-1 mx-2">
          <div className="bg-[#0D0D0D] rounded-md flex items-center px-3 py-1.5">
            <div className="flex items-center gap-2 w-full">
              <Search size={14} className="text-gray-500" />
              <span className="text-gray-400 text-sm">arttendesign.vercel.app/dashboard</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard content */}
      <div className="flex bg-[#0D0D0D]">
        {/* Sidebar */}
        <div className="w-64 bg-[#111111] border-r border-gray-800 p-4">
          <div className="mb-8 flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
            <h1 className="text-xl font-bold text-white">
              Artten<span className="text-blue-500">Design</span>
            </h1>
          </div>

          <nav className="space-y-1">
            <NavItem icon={<Home size={18} />} label="Inicio" />
            <NavItem icon={<FileText size={18} />} label="Mis Proyectos" />
            <NavItem icon={<MessageSquare size={18} />} label="Mensajes" badge="3" active />
            <NavItem icon={<Users size={18} />} label="Diseñadores" />
            <NavItem icon={<BarChart2 size={18} />} label="Estadísticas" />
            <NavItem icon={<Settings size={18} />} label="Configuración" />
          </nav>

          <div className="mt-8 pt-6 border-t border-gray-800">
            <div className="bg-[#1A1A1A] rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                  <Zap size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-white">Plan Pro</h3>
                  <p className="text-xs text-gray-400">Hasta 10 proyectos</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Uso</span>
                  <span className="text-gray-400">4 de 10</span>
                </div>
                <Progress value={40} className="h-1.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-xl font-bold text-white">Bienvenido, Carlos</h1>
              <p className="text-sm text-gray-400">Martes, 29 de Marzo 2025</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-gray-400 hover:text-white transition-colors relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full text-[10px] flex items-center justify-center">
                  2
                </span>
              </button>
              <Avatar className="h-9 w-9 border-2 border-blue-500">
                <AvatarFallback className="bg-blue-600 text-white">CR</AvatarFallback>
              </Avatar>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-800 mb-6">
            <TabButton
              active={activeTab === "actividad"}
              onClick={() => setActiveTab("actividad")}
              label="Actividad Reciente"
            />
            <TabButton
              active={activeTab === "disenadores"}
              onClick={() => setActiveTab("disenadores")}
              label="Diseñadores Destacados"
            />
            <TabButton
              active={activeTab === "proyectos"}
              onClick={() => setActiveTab("proyectos")}
              label="Mis Proyectos"
            />
          </div>

          {/* Tab content */}
          {activeTab === "actividad" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-white">Actividad Reciente</h2>
                <p className="text-sm text-gray-400">Últimas actualizaciones de tus proyectos</p>
              </div>

              <div className="space-y-4">
                <ActivityItem
                  color="bg-blue-500"
                  title="Nuevo proyecto creado: Rediseño de Marca"
                  time="Hace 2 horas"
                  description="El sistema ha creado un nuevo proyecto basado en tu solicitud."
                />

                <ActivityItem
                  color="bg-green-500"
                  title="Propuesta recibida para: Sitio Web Corporativo"
                  time="Hace 5 horas"
                  description="Ana Martínez ha enviado una propuesta para tu proyecto."
                />

                <ActivityItem
                  color="bg-yellow-500"
                  title="Actualización de estado: Campaña Publicitaria"
                  time="Ayer"
                  description="El proyecto ha pasado a la fase de revisión final."
                />

                <ActivityItem
                  color="bg-purple-500"
                  title="Comentario nuevo en: Modelado 3D"
                  time="Hace 2 días"
                  description="Miguel Torres ha dejado un comentario sobre los renders."
                />
              </div>
            </div>
          )}

          {activeTab === "disenadores" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-white">Diseñadores Destacados</h2>
                <p className="text-sm text-gray-400">Profesionales con las mejores valoraciones</p>
              </div>

              <div className="space-y-4">
                <DesignerItem
                  name="Ana Martínez"
                  specialty="Diseño UI/UX"
                  rating={4.8}
                  letter="A"
                  color="bg-blue-600"
                  projects={24}
                  available={true}
                />

                <DesignerItem
                  name="Carlos Rodríguez"
                  specialty="Diseño Gráfico"
                  rating={4.9}
                  letter="C"
                  color="bg-purple-600"
                  projects={36}
                  available={true}
                />

                <DesignerItem
                  name="Laura Sánchez"
                  specialty="Desarrollo Web"
                  rating={4.7}
                  letter="L"
                  color="bg-green-600"
                  projects={18}
                  available={false}
                />

                <DesignerItem
                  name="Miguel Torres"
                  specialty="Modelado 3D"
                  rating={4.6}
                  letter="M"
                  color="bg-orange-600"
                  projects={15}
                  available={true}
                />
              </div>
            </div>
          )}

          {activeTab === "proyectos" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-white">Mis Proyectos</h2>
                <button className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                  <PlusCircle size={16} />
                  <span>Nuevo Proyecto</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <ProjectCard
                  title="Rediseño de Marca"
                  type="Diseño Gráfico"
                  progress={75}
                  dueDate="15 Abril"
                  designer="Ana Martínez"
                  status="En progreso"
                  statusColor="bg-blue-500"
                />

                <ProjectCard
                  title="Sitio Web Corporativo"
                  type="Desarrollo Web"
                  progress={30}
                  dueDate="28 Mayo"
                  designer="Laura Sánchez"
                  status="En progreso"
                  statusColor="bg-blue-500"
                />

                <ProjectCard
                  title="Campaña Publicitaria"
                  type="Marketing Digital"
                  progress={90}
                  dueDate="10 Abril"
                  designer="Carlos Rodríguez"
                  status="Revisión"
                  statusColor="bg-yellow-500"
                />

                <ProjectCard
                  title="Modelado Producto"
                  type="Modelado 3D"
                  progress={100}
                  dueDate="25 Marzo"
                  designer="Miguel Torres"
                  status="Completado"
                  statusColor="bg-green-500"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// También exportamos por defecto para compatibilidad
export default BrowserPreview

// Componentes auxiliares
function NavItem({ icon, label, badge, active = false }) {
  return (
    <div
      className={`flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
        active ? "bg-blue-600" : "hover:bg-[#1A1A1A]"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className={`${active ? "text-white" : "text-gray-400"}`}>{icon}</span>
        <span className={`${active ? "text-white" : "text-gray-300"} font-medium`}>{label}</span>
      </div>
      {badge && <Badge className="bg-blue-500 hover:bg-blue-600">{badge}</Badge>}
    </div>
  )
}

function TabButton({ active, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
        active ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-gray-300"
      }`}
    >
      {label}
    </button>
  )
}

function ActivityItem({ color, title, time, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-4 p-4 bg-[#1A1A1A] rounded-lg hover:bg-[#222222] transition-colors"
    >
      <div className={`w-2 h-2 rounded-full ${color} mt-2`}></div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-medium text-white">{title}</h3>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Clock size={12} />
            {time}
          </span>
        </div>
        <p className="text-xs text-gray-400 mt-1">{description}</p>
      </div>
    </motion.div>
  )
}

function DesignerItem({ name, specialty, rating, letter, color, projects, available }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between p-4 bg-[#1A1A1A] rounded-lg hover:bg-[#222222] transition-colors"
    >
      <div className="flex items-center gap-4">
        <Avatar className={`h-12 w-12 ${color}`}>
          <AvatarFallback className="text-white font-medium">{letter}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="text-sm font-medium text-white">{name}</h3>
          <p className="text-xs text-gray-400">{specialty}</p>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-xs text-gray-400">{projects} proyectos</span>
            <Badge
              className={
                available
                  ? "bg-green-500/20 text-green-400 hover:bg-green-500/30"
                  : "bg-gray-500/20 text-gray-400 hover:bg-gray-500/30"
              }
            >
              {available ? "Disponible" : "Ocupado"}
            </Badge>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <Star size={16} className="text-yellow-400 fill-yellow-400" />
        <span className="text-white font-medium">{rating}</span>
      </div>
    </motion.div>
  )
}

function ProjectCard({ title, type, progress, dueDate, designer, status, statusColor }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 bg-[#1A1A1A] rounded-lg hover:bg-[#222222] transition-colors"
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-sm font-medium text-white">{title}</h3>
          <p className="text-xs text-gray-400">{type}</p>
        </div>
        <Badge className={`${statusColor} text-white`}>{status}</Badge>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex justify-between text-xs">
          <span className="text-gray-400">Progreso</span>
          <span className="text-gray-400">{progress}%</span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      <div className="flex justify-between items-center text-xs text-gray-400">
        <div className="flex items-center gap-1">
          <Calendar size={12} />
          <span>Entrega: {dueDate}</span>
        </div>
        <span>{designer}</span>
      </div>
    </motion.div>
  )
}
