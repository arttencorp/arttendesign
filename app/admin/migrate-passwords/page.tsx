"use client"

import { useState } from "react"
import { migratePasswordsToHashed } from "@/lib/auth-service"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2 } from "lucide-react"

export default function MigratePasswordsPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<{ success: boolean; migrated: number } | null>(null)

  async function handleMigrate() {
    setIsLoading(true)
    try {
      const migrationResult = await migratePasswordsToHashed()
      setResult(migrationResult)
    } catch (error) {
      console.error("Error durante la migración:", error)
      setResult({ success: false, migrated: 0 })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-10">
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Migrar Contraseñas</CardTitle>
          <CardDescription>Migra las contraseñas en texto plano a formato hasheado seguro</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {result && (
            <Alert
              className={
                result.success
                  ? "bg-green-100 border-green-500 text-green-800"
                  : "bg-red-100 border-red-500 text-red-800"
              }
            >
              <AlertDescription>
                {result.success
                  ? `Migración exitosa. ${result.migrated} contraseñas actualizadas.`
                  : "Error durante la migración."}
              </AlertDescription>
            </Alert>
          )}

          <Button onClick={handleMigrate} className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Migrando...
              </>
            ) : (
              "Iniciar Migración"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
