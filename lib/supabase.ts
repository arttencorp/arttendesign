// Este es un cliente falso de Supabase que no importa la biblioteca real
// Proporciona una interfaz similar pero usa fetch nativo

type SupabaseQueryOptions = {
  count?: "exact" | "planned" | "estimated"
  head?: boolean
}

type SupabaseResponse<T> = {
  data: T | null
  error: Error | null
  count?: number
  status?: number
}

// Cliente falso de Supabase
class FakeSupabaseClient {
  private url: string
  private key: string
  private headers: Record<string, string>

  constructor(url: string, key: string) {
    this.url = url
    this.key = key
    this.headers = {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    }
  }

  // Método para crear una consulta a una tabla
  from(table: string) {
    return new FakeSupabaseQuery(this.url, table, this.headers)
  }

  // Método para autenticación (devuelve una promesa vacía)
  auth = {
    signIn: async () => ({ data: null, error: new Error("Auth no implementado") }),
    signOut: async () => ({ error: null }),
    onAuthStateChange: () => ({ data: null, error: null, unsubscribe: () => {} }),
  }

  // Método para storage (devuelve una promesa vacía)
  storage = {
    from: () => ({
      upload: async () => ({ data: null, error: new Error("Storage no implementado") }),
      getPublicUrl: () => ({ data: { publicUrl: "" } }),
    }),
  }
}

// Clase para construir consultas
class FakeSupabaseQuery {
  private url: string
  private table: string
  private headers: Record<string, string>
  private queryParams: Record<string, string> = {}
  private selectQuery = "*"
  private filters: string[] = []
  private ordering = ""
  private limitValue: number | null = null

  constructor(url: string, table: string, headers: Record<string, string>) {
    this.url = url
    this.table = table
    this.headers = headers
  }

  // Método select
  select(columns: string) {
    this.selectQuery = columns
    return this
  }

  // Método eq (igual)
  eq(column: string, value: any) {
    this.filters.push(`${column}=eq.${value}`)
    return this
  }

  // Método order
  order(column: string, options: { ascending: boolean }) {
    this.ordering = `order=${column}.${options.ascending ? "asc" : "desc"}`
    return this
  }

  // Método limit
  limit(value: number) {
    this.limitValue = value
    return this
  }

  // Método para ejecutar la consulta
  async execute<T>(options?: SupabaseQueryOptions): Promise<SupabaseResponse<T>> {
    try {
      let queryString = `?select=${this.selectQuery}`

      if (this.filters.length > 0) {
        queryString += `&${this.filters.join("&")}`
      }

      if (this.ordering) {
        queryString += `&${this.ordering}`
      }

      if (this.limitValue !== null) {
        queryString += `&limit=${this.limitValue}`
      }

      if (options?.count) {
        queryString += `&count=${options.count}`
        this.headers["Prefer"] += ",count=exact"
      }

      if (options?.head) {
        const response = await fetch(`${this.url}/rest/v1/${this.table}${queryString}`, {
          method: "HEAD",
          headers: this.headers,
        })

        return {
          data: null,
          error: null,
          count: Number.parseInt(response.headers.get("content-range")?.split("/")[1] || "0"),
          status: response.status,
        }
      }

      const response = await fetch(`${this.url}/rest/v1/${this.table}${queryString}`, {
        method: "GET",
        headers: this.headers,
      })

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()

      return {
        data,
        error: null,
        count: options?.count
          ? Number.parseInt(response.headers.get("content-range")?.split("/")[1] || "0")
          : undefined,
      }
    } catch (error) {
      console.error("Error en consulta:", error)
      return {
        data: null,
        error: error instanceof Error ? error : new Error("Error desconocido"),
      }
    }
  }

  // Alias para métodos comunes
  async then<T>(resolve: (value: SupabaseResponse<T>) => void, reject?: (reason: any) => void) {
    try {
      const result = await this.execute<T>()
      resolve(result)
    } catch (error) {
      if (reject) reject(error)
    }
  }
}

// Exportar una instancia del cliente falso
export const supabase = new FakeSupabaseClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
)

// Function to test database connection
export async function testDatabaseConnection() {
  try {
    // Simple query to test the connection
    const response = await supabase.from("user_status").select("count(*)", { count: "exact", head: true }).execute()

    if (response.error) {
      return {
        connected: false,
        message: `Error connecting to database: ${response.error.message}`,
        error: response.error,
      }
    }

    return {
      connected: true,
      message: "Successfully connected to the database",
      count: response.count || 0,
    }
  } catch (error) {
    console.error("Database connection test failed:", error)
    return {
      connected: false,
      message: `Failed to connect to database: ${error instanceof Error ? error.message : "Unknown error"}`,
      error,
    }
  }
}
