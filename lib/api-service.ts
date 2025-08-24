// Constantes para la API de Supabase
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""

// Tipos básicos
type ApiResponse<T> = {
  data: T | null
  error: string | null
}

// Función para realizar solicitudes a la API REST de Supabase
async function fetchFromSupabase<T>(path: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const url = `${SUPABASE_URL}/rest/v1/${path}`

    const headers = {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...options.headers,
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || `Error ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return { data, error: null }
  } catch (error) {
    console.error("API Error:", error)
    return {
      data: null,
      error: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}

// Funciones para interactuar con la tabla de usuarios
export const usersApi = {
  getAll: async () => {
    return fetchFromSupabase<any[]>("usuarios?select=*&limit=100")
  },

  getById: async (id: string) => {
    return fetchFromSupabase<any>(`usuarios?id=eq.${id}&select=*`)
  },

  create: async (userData: any) => {
    return fetchFromSupabase<any>("usuarios", {
      method: "POST",
      body: JSON.stringify(userData),
    })
  },

  update: async (id: string, userData: any) => {
    return fetchFromSupabase<any>(`usuarios?id=eq.${id}`, {
      method: "PATCH",
      body: JSON.stringify(userData),
    })
  },

  delete: async (id: string) => {
    return fetchFromSupabase<any>(`usuarios?id=eq.${id}`, {
      method: "DELETE",
    })
  },
}

// Funciones para interactuar con la tabla de proyectos
export const projectsApi = {
  getAll: async () => {
    return fetchFromSupabase<any[]>("proyectos?select=*&limit=100")
  },

  getById: async (id: string) => {
    return fetchFromSupabase<any>(`proyectos?id=eq.${id}&select=*,client:client_id(id,email,first_name,last_name)`)
  },

  create: async (projectData: any) => {
    return fetchFromSupabase<any>("proyectos", {
      method: "POST",
      body: JSON.stringify(projectData),
    })
  },

  update: async (id: string, projectData: any) => {
    return fetchFromSupabase<any>(`proyectos?id=eq.${id}`, {
      method: "PATCH",
      body: JSON.stringify(projectData),
    })
  },

  delete: async (id: string) => {
    return fetchFromSupabase<any>(`proyectos?id=eq.${id}`, {
      method: "DELETE",
    })
  },
}

// Funciones para interactuar con la tabla de solicitudes
export const applicationsApi = {
  getAll: async () => {
    return fetchFromSupabase<any[]>("solicitudes?select=*&limit=100")
  },

  getByProjectId: async (projectId: string) => {
    return fetchFromSupabase<any[]>(`solicitudes?project_id=eq.${projectId}&select=*`)
  },

  getByProfessionalId: async (professionalId: string) => {
    return fetchFromSupabase<any[]>(`solicitudes?professional_id=eq.${professionalId}&select=*`)
  },

  getByIds: async (projectId: string, professionalId: string) => {
    return fetchFromSupabase<any>(
      `solicitudes?project_id=eq.${projectId}&professional_id=eq.${professionalId}&select=*`,
    )
  },

  create: async (applicationData: any) => {
    return fetchFromSupabase<any>("solicitudes", {
      method: "POST",
      body: JSON.stringify(applicationData),
    })
  },

  update: async (id: string, applicationData: any) => {
    return fetchFromSupabase<any>(`solicitudes?id=eq.${id}`, {
      method: "PATCH",
      body: JSON.stringify(applicationData),
    })
  },

  delete: async (id: string) => {
    return fetchFromSupabase<any>(`solicitudes?id=eq.${id}`, {
      method: "DELETE",
    })
  },
}

// Función para probar la conexión
export async function testConnection() {
  try {
    const { data, error } = await usersApi.getAll()

    if (error) {
      return { success: false, message: error }
    }

    return {
      success: true,
      message: `Conexión exitosa. Número de usuarios: ${data?.length || 0}`,
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}
