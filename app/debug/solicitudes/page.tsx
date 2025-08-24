"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { debugSolicitudes, testInsertSolicitud } from "@/lib/debug-utils"

export default function DebugSolicitudesPage() {
  const [debugInfo, setDebugInfo] = useState<any>(null)
  const [testResult, setTestResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [testLoading, setTestLoading] = useState(false)

  const handleDebug = async () => {
    setLoading(true)
    try {
      const result = await debugSolicitudes()
      setDebugInfo(result)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleTestInsert = async () => {
    setTestLoading(true)
    try {
      const result = await testInsertSolicitud()
      setTestResult(result)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setTestLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Depuración de Solicitudes</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Información de la tabla</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={handleDebug} disabled={loading}>
              {loading ? "Cargando..." : "Obtener información"}
            </Button>

            {debugInfo && (
              <div className="mt-4">
                <h3 className="text-lg font-semibold mb-2">Estructura de la tabla:</h3>
                <pre className="bg-muted p-4 rounded-md overflow-auto max-h-60">
                  {JSON.stringify(debugInfo.tableInfo, null, 2)}
                </pre>

                <h3 className="text-lg font-semibold mt-4 mb-2">Solicitudes existentes:</h3>
                <pre className="bg-muted p-4 rounded-md overflow-auto max-h-60">
                  {JSON.stringify(debugInfo.solicitudes, null, 2)}
                </pre>

                {debugInfo.error && (
                  <div className="mt-4 p-4 bg-red-100 text-red-800 rounded-md">
                    <h3 className="font-semibold">Error:</h3>
                    <pre>{JSON.stringify(debugInfo.error, null, 2)}</pre>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Prueba de inserción</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={handleTestInsert} disabled={testLoading}>
              {testLoading ? "Insertando..." : "Probar inserción"}
            </Button>

            {testResult && (
              <div className="mt-4">
                <h3 className="text-lg font-semibold mb-2">Resultado:</h3>
                <pre className="bg-muted p-4 rounded-md overflow-auto max-h-60">
                  {JSON.stringify(testResult, null, 2)}
                </pre>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
