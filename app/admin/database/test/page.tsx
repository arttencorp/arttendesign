"use client"

import { DatabaseTest } from "@/components/database-test"

export default function TestDatabasePage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Prueba de conexión a la base de datos</h1>
      <DatabaseTest />
    </div>
  )
}
