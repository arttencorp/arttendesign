"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Facebook, Instagram, Linkedin, MessageCircle, DiscIcon as Discord } from "lucide-react"
import Link from "next/link"

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulación de envío (en producción, conectar con un servicio real)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      setFormState({ name: "", email: "", message: "" })

      // Resetear el mensaje de éxito después de 5 segundos
      setTimeout(() => setIsSuccess(false), 5000)
    }, 1500)
  }

  return (
    <section className="py-16 bg-black/30 backdrop-blur-sm" id="contacto">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Contáctanos</h2>
            <p className="text-muted-foreground mb-6">
              Estamos aquí para ayudarte con tu próximo proyecto. Contáctanos a través de cualquiera de nuestros
              canales.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-primary" />
                <Link
                  href="https://wa.me/51972728663"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  +51 972 728 663
                </Link>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="https://www.facebook.com/arttenlab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white hover:opacity-90 transition-opacity"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </Link>
                <Link
                  href="https://instagram.com/arttendesign"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 text-white hover:opacity-90 transition-opacity"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </Link>
                <Link
                  href="https://pe.linkedin.com/company/arttencorp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-700 text-white hover:opacity-90 transition-opacity"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </Link>
                <Link
                  href="https://discord.gg/z6jURFsYpy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-600 text-white hover:opacity-90 transition-opacity"
                  aria-label="Discord"
                >
                  <Discord className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-black/20 backdrop-blur-md p-6 rounded-lg border border-white/10">
            <h3 className="text-xl font-semibold mb-4">Envíanos un mensaje</h3>

            {isSuccess ? (
              <div className="bg-green-500/20 border border-green-500/50 rounded-md p-4 text-center">
                <p className="text-green-400 font-medium">
                  ¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">
                    Nombre
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="bg-black/30 border-white/10"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="bg-black/30 border-white/10"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1">
                    Mensaje
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    className="bg-black/30 border-white/10 min-h-[120px]"
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? "Enviando..." : "Enviar mensaje"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
