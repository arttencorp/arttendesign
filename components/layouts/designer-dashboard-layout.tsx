"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell, ChevronDown, FileText, Home, LogOut, MessageSquare, Settings, User, Briefcase } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/contexts/auth-context"
import RouteGuard from "@/components/route-guard"

interface ProfessionalDashboardLayoutProps {
  children: React.ReactNode
}

export default function ProfessionalDashboardLayout({ children }: ProfessionalDashboardLayoutProps) {
  const { user, logout } = useAuth()
  const pathname = usePathname()

  return (
    <RouteGuard allowedRoles={["disenador"]}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-background/90">
        <div className="flex h-screen">
          {/* Sidebar */}
          <aside className="hidden md:flex w-64 flex-col bg-background/50 backdrop-blur-md border-r border-white/10 p-4">
            <div className="flex items-center gap-2 mb-8">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ARTTENLOGOPNG-aKFKENDEI6HRNKJYsilR99a5pAu2Sv.png"
                alt="ArttenDesign Logo"
                className="h-8 w-8"
              />
              <span className="text-xl">
                <span className="font-light">Artten</span>
                <span className="font-bold">Design</span>
              </span>
            </div>

            <nav className="space-y-1 flex-1">
              <Link
                href="/dashboard/disenador"
                className={`flex items-center gap-3 px-3 py-2 rounded-md ${
                  pathname === "/dashboard/disenador"
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-primary/10 transition-colors"
                }`}
              >
                <Home className="h-5 w-5" />
                <span>Inicio</span>
              </Link>
              <Link
                href="/dashboard/disenador/propuestas"
                className={`flex items-center gap-3 px-3 py-2 rounded-md ${
                  pathname.includes("/dashboard/disenador/propuestas")
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-primary/10 transition-colors"
                }`}
              >
                <Briefcase className="h-5 w-5" />
                <span>Proyectos Disponibles</span>
                <Badge className="ml-auto">Nuevo</Badge>
              </Link>
              <Link
                href="/dashboard/disenador/proyectos"
                className={`flex items-center gap-3 px-3 py-2 rounded-md ${
                  pathname.includes("/dashboard/disenador/proyectos")
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-primary/10 transition-colors"
                }`}
              >
                <FileText className="h-5 w-5" />
                <span>Mis Proyectos</span>
              </Link>
              <Link
                href="/dashboard/disenador/mensajes"
                className={`flex items-center gap-3 px-3 py-2 rounded-md ${
                  pathname.includes("/dashboard/disenador/mensajes")
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-primary/10 transition-colors"
                }`}
              >
                <MessageSquare className="h-5 w-5" />
                <span>Mensajes</span>
                <Badge className="ml-auto">2</Badge>
              </Link>
              <Link
                href="/dashboard/disenador/configuracion"
                className={`flex items-center gap-3 px-3 py-2 rounded-md ${
                  pathname.includes("/dashboard/disenador/configuracion")
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-primary/10 transition-colors"
                }`}
              >
                <Settings className="h-5 w-5" />
                <span>Configuración</span>
              </Link>
            </nav>

            <div className="mt-auto pt-4 border-t border-white/10">
              <button
                onClick={logout}
                className="flex w-full items-center gap-3 px-3 py-2 rounded-md hover:bg-primary/10 transition-colors text-muted-foreground"
              >
                <LogOut className="h-5 w-5" />
                <span>Cerrar Sesión</span>
              </button>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 overflow-auto">
            {/* Header */}
            <header className="sticky top-0 z-10 bg-background/50 backdrop-blur-md border-b border-white/10 p-4">
              <div className="flex items-center justify-between">
                <h1 className="text-xl font-semibold md:hidden">Panel Profesional</h1>
                <div className="md:hidden">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        Menú
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/disenador">
                          <Home className="mr-2 h-4 w-4" />
                          <span>Inicio</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/disenador/propuestas">
                          <Briefcase className="mr-2 h-4 w-4" />
                          <span>Proyectos Disponibles</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/disenador/proyectos">
                          <FileText className="mr-2 h-4 w-4" />
                          <span>Mis Proyectos</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/disenador/mensajes">
                          <MessageSquare className="mr-2 h-4 w-4" />
                          <span>Mensajes</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/disenador/configuracion">
                          <Settings className="mr-2 h-4 w-4" />
                          <span>Configuración</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={logout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Cerrar Sesión</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] flex items-center justify-center">
                      2
                    </span>
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg" alt={user?.firstName} />
                          <AvatarFallback>
                            {user?.firstName?.[0]}
                            {user?.lastName?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <span className="hidden md:inline">
                          {user?.firstName} {user?.lastName}
                        </span>
                        <ChevronDown className="h-4 w-4 hidden md:inline" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/disenador/configuracion">
                          <User className="mr-2 h-4 w-4" />
                          <span>Perfil</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/disenador/configuracion?tab=security">
                          <Settings className="mr-2 h-4 w-4" />
                          <span>Configuración</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={logout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Cerrar Sesión</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </header>

            {/* Dashboard content */}
            <div className="p-6">{children}</div>
          </main>
        </div>
      </div>
    </RouteGuard>
  )
}
