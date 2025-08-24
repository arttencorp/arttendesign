"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { CheckCircle, XCircle, Loader2 } from "lucide-react"
import { testDatabaseConnection } from "@/lib/supabase"

export function DatabaseTest() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<{
    connected: boolean
    message?: string
    error?: string
    details?: any
  } | null>(null)

  const handleTestConnection = async () => {
    setIsLoading(true)
    try {
      const connectionResult = await testDatabaseConnection()
      setResult(connectionResult)
    } catch (error) {
      setResult({
        connected: false,
        error: error instanceof Error ? error.message : "Error desconocido",
        details: error,
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Prueba de conexión a Supabase</CardTitle>
        <CardDescription>
          Verifica si la aplicación puede conectarse correctamente a la base de datos Supabase
        </CardDescription>
      </CardHeader>
      <CardContent>
        {result && (
          <Alert variant={result.connected ? "default" : "destructive"} className="mb-4">
            {result.connected ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            <AlertTitle>{result.connected ? "Conexión exitosa" : "Error de conexión"}</AlertTitle>
            <AlertDescription>
              {result.message || result.error}
              {!result.connected && result.details && (
                <pre className="mt-2 text-xs overflow-auto max-h-40 p-2 bg-black/10 rounded">
                  {JSON.stringify(result.details, null, 2)}
                </pre>
              )}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleTestConnection} disabled={isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Probando conexión...
            </>
          ) : (
            "Probar conexión"
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
