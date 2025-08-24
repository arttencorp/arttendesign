"use client"

import { WhitelistManager } from "@/components/whitelist-manager"
import RouteGuard from "@/components/route-guard"

export default function WhitelistPage() {
  return (
    <RouteGuard allowedRoles={["admin"]}>
      <div className="container mx-auto py-10">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Gestión de Whitelist</h1>
          <p className="text-muted-foreground">
            Controla qué emails pueden registrarse en la plataforma y con qué roles.
          </p>
        </div>
        <WhitelistManager />
      </div>
    </RouteGuard>
  )
}
