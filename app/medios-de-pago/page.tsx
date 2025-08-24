"use client"

import { useState } from "react"
import { Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import SEOHead from "@/components/seo-head"

export default function MediosDePago() {
  const [language, setLanguage] = useState<"es" | "en">("es")

  const toggleLanguage = () => {
    setLanguage(language === "es" ? "en" : "es")
  }

  return (
    <>
      <SEOHead
        title="Medios de Pago | ArttenDesign - ArttenCorp - Design Solutions"
        description="Conoce los diferentes medios de pago disponibles para contratar nuestros servicios de diseño y desarrollo."
      />

      <div className="relative min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-900 text-white">
        <div className="container max-w-3xl mx-auto px-4 py-16">
          <div className="absolute top-4 right-4">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center gap-2 bg-black/30 border-white/20 hover:bg-black/50"
            >
              <Globe className="h-4 w-4" />
              {language === "es" ? "English" : "Español"}
            </Button>
          </div>

          {language === "es" ? (
            <>
              <h1 className="text-3xl font-bold mb-8 text-center">Medios de Pago</h1>

              <div className="space-y-8">
                <section className="bg-white/5 p-6 rounded-lg border border-white/10">
                  <h2 className="text-xl font-semibold mb-4">Para Peruanos</h2>
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium text-white">Cuenta BCP:</p>
                      <p className="text-gray-300">570 - 06688834051</p>
                      <p className="text-gray-300">A nombre de Artten Corporation Management S.A.C.</p>
                    </div>

                    <div>
                      <p className="font-medium text-white">Yape o Plin:</p>
                      <p className="text-gray-300">972 728 663</p>
                    </div>

                    <div>
                      <p className="font-medium text-white">LemonTag:</p>
                      <p className="text-gray-300">$th3antonio</p>
                    </div>
                  </div>
                </section>

                <section className="bg-white/5 p-6 rounded-lg border border-white/10">
                  <h2 className="text-xl font-semibold mb-4">Para Extranjeros</h2>
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium text-white">PayPal/Payoneer (Comisión del 3%):</p>
                      <p className="text-gray-300">Solicitar factura al momento de la orden.</p>
                    </div>

                    <div>
                      <p className="font-medium text-white">Crypto (Libre de Comisiones):</p>
                      <div className="mt-2">
                        <p className="text-sm text-white">ETH Base:</p>
                        <p className="text-gray-300 break-all text-sm bg-black/30 p-2 rounded mt-1">
                          0x3002993F11BEae04253C05225680FD19AD7EC3Df
                        </p>
                      </div>

                      <div className="mt-2">
                        <p className="text-sm text-white">USDC Base:</p>
                        <p className="text-gray-300 break-all text-sm bg-black/30 p-2 rounded mt-1">
                          0x3002993F11BEae04253C05225680FD19AD7EC3Df
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 bg-red-900/30 border border-red-500/30 p-4 rounded-md">
                    <p className="flex items-start gap-2 text-red-200">
                      <span className="text-xl">🚨</span>
                      <span>
                        Recuerda que para depositar USDC en nuestra billetera, debes hacerlo a través de la red BASE. De
                        lo contrario, los fondos se perderán.
                      </span>
                    </p>
                  </div>
                </section>

                <div className="bg-yellow-900/20 border border-yellow-500/30 p-4 rounded-md">
                  <p className="text-yellow-200 text-center">No nos responsabilizamos por envíos fallidos.</p>
                </div>

                <div className="text-center mt-8">
                  <Button variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20" asChild>
                    <a href="/#contacto">¿Tienes dudas? Contáctanos</a>
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-bold mb-8 text-center">Payment Methods</h1>

              <div className="space-y-8">
                <section className="bg-white/5 p-6 rounded-lg border border-white/10">
                  <h2 className="text-xl font-semibold mb-4">For Peruvians</h2>
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium text-white">BCP Account:</p>
                      <p className="text-gray-300">570 - 06688834051</p>
                      <p className="text-gray-300">In the name of Artten Corporation Management S.A.C.</p>
                    </div>

                    <div>
                      <p className="font-medium text-white">Yape or Plin:</p>
                      <p className="text-gray-300">972 728 663</p>
                    </div>

                    <div>
                      <p className="font-medium text-white">LemonTag:</p>
                      <p className="text-gray-300">$th3antonio</p>
                    </div>
                  </div>
                </section>

                <section className="bg-white/5 p-6 rounded-lg border border-white/10">
                  <h2 className="text-xl font-semibold mb-4">For Foreigners</h2>
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium text-white">PayPal/Payoneer (3% Fee):</p>
                      <p className="text-gray-300">Request an invoice at the time of order.</p>
                    </div>

                    <div>
                      <p className="font-medium text-white">Crypto (No Fees):</p>
                      <div className="mt-2">
                        <p className="text-sm text-white">ETH Base:</p>
                        <p className="text-gray-300 break-all text-sm bg-black/30 p-2 rounded mt-1">
                          0x3002993F11BEae04253C05225680FD19AD7EC3Df
                        </p>
                      </div>

                      <div className="mt-2">
                        <p className="text-sm text-white">USDC Base:</p>
                        <p className="text-gray-300 break-all text-sm bg-black/30 p-2 rounded mt-1">
                          0x3002993F11BEae04253C05225680FD19AD7EC3Df
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 bg-red-900/30 border border-red-500/30 p-4 rounded-md">
                    <p className="flex items-start gap-2 text-red-200">
                      <span className="text-xl">🚨</span>
                      <span>
                        Remember that to deposit USDC in our wallet, you must do it through the BASE network. Otherwise,
                        the funds will be lost.
                      </span>
                    </p>
                  </div>
                </section>

                <div className="bg-yellow-900/20 border border-yellow-500/30 p-4 rounded-md">
                  <p className="text-yellow-200 text-center">We are not responsible for failed transfers.</p>
                </div>

                <div className="text-center mt-8">
                  <Button variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20" asChild>
                    <a href="/#contacto">Questions? Contact Us</a>
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}
