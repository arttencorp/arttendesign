export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      usuarios: {
        Row: {
          id: string
          created_at: string
          email: string
          first_name: string
          last_name: string
          password: string
          role: "cliente" | "disenador" | "admin"
          specialty: string | null
          portfolio: string | null
          company: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          email: string
          first_name: string
          last_name: string
          password: string
          role: "cliente" | "disenador" | "admin"
          specialty?: string | null
          portfolio?: string | null
          company?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          email?: string
          first_name?: string
          last_name?: string
          password?: string
          role?: "cliente" | "disenador" | "admin"
          specialty?: string | null
          portfolio?: string | null
          company?: string | null
        }
      }
      proyectos: {
        Row: {
          id: string
          created_at: string
          title: string
          description: string
          client_id: string | null
          designer_id: string | null
          status: "pendiente" | "en_progreso" | "completado"
          budget: string | null
          category: string | null
          deadline: string | null
          details: Json | null
        }
        Insert: {
          id?: string
          created_at?: string
          title: string
          description: string
          client_id?: string | null
          designer_id?: string | null
          status?: "pendiente" | "en_progreso" | "completado"
          budget?: string | null
          category?: string | null
          deadline?: string | null
          details?: Json | null
        }
        Update: {
          id?: string
          created_at?: string
          title?: string
          description?: string
          client_id?: string | null
          designer_id?: string | null
          status?: "pendiente" | "en_progreso" | "completado"
          budget?: string | null
          category?: string | null
          deadline?: string | null
          details?: Json | null
        }
      }
      solicitudes: {
        Row: {
          id: string
          created_at: string
          project_id: string | null
          professional_id: string | null
          message: string | null
          status: "pending" | "approved" | "rejected"
        }
        Insert: {
          id?: string
          created_at?: string
          project_id?: string | null
          professional_id?: string | null
          message?: string | null
          status?: "pending" | "approved" | "rejected"
        }
        Update: {
          id?: string
          created_at?: string
          project_id?: string | null
          professional_id?: string | null
          message?: string | null
          status?: "pending" | "approved" | "rejected"
        }
      }
      mensajes: {
        Row: {
          id: string
          created_at: string
          project_id: string | null
          sender_id: string | null
          recipient_id: string | null
          content: string
          read: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          project_id?: string | null
          sender_id?: string | null
          recipient_id?: string | null
          content: string
          read?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          project_id?: string | null
          sender_id?: string | null
          recipient_id?: string | null
          content?: string
          read?: boolean
        }
      }
      chats: {
        Row: {
          id: string
          created_at: string
          project_id: string | null
          client_id: string | null
          designer_id: string | null
          last_message_at: string | null
          last_message: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          project_id?: string | null
          client_id?: string | null
          designer_id?: string | null
          last_message_at?: string | null
          last_message?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          project_id?: string | null
          client_id?: string | null
          designer_id?: string | null
          last_message_at?: string | null
          last_message?: string | null
        }
      }
      whitelist: {
        Row: {
          id: string
          email: string
          role: "cliente" | "disenador" | "admin"
          used: boolean
          invited_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          role: "cliente" | "disenador" | "admin"
          used?: boolean
          invited_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          role?: "cliente" | "disenador" | "admin"
          used?: boolean
          invited_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      user_status: {
        Row: {
          id: string
          user_id: string
          status: "online" | "offline" | "away"
          last_seen: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          status?: "online" | "offline" | "away"
          last_seen?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          status?: "online" | "offline" | "away"
          last_seen?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
