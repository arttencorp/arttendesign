"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import NavBar from "@/components/navbar"
import SEOHead from "@/components/seo-head"
import { Globe } from "lucide-react"

export default function TerminosYCondicionesPage() {
  const [language, setLanguage] = useState<"es" | "en">("es")

  const toggleLanguage = () => {
    setLanguage(language === "es" ? "en" : "es")
  }

  return (
    <>
      <SEOHead
        title="Términos y Condiciones - ArttenDesign - ArttenCorp - Design Solutions"
        description="Información importante sobre nuestros servicios, políticas y acuerdos legales. Conoce los términos y condiciones de ArttenCorp."
      />
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
        {/* NavBar */}
        <NavBar />

        {/* Contenido principal */}
        <div className="container mx-auto px-4 md:px-6 py-24">
          <div className="max-w-3xl mx-auto">
            {/* Selector de idioma */}
            <div className="flex justify-end mb-6">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2 border-white/20 hover:bg-white/10"
                onClick={toggleLanguage}
              >
                <Globe className="h-4 w-4" />
                {language === "es" ? "English" : "Español"}
              </Button>
            </div>

            {/* Encabezado */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {language === "es" ? "Términos y Condiciones - ArttenCorp" : "Terms and Conditions - ArttenCorp"}
              </h1>
              <p className="text-lg text-gray-300">
                {language === "es"
                  ? "Información importante sobre nuestros servicios, políticas y acuerdos legales"
                  : "Important information about our services, policies and legal agreements"}
              </p>
            </div>

            {/* Contenido de términos y condiciones */}
            {language === "es" ? (
              <div className="prose prose-lg prose-invert max-w-none">
                <section className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Identificación de la Empresa:</h2>
                  <p>Artten Corporation Management S.A.C. (nombre comercial ArttenCorp)</p>
                  <p>RUC: 20612194743</p>
                </section>

                <section className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Pagos:</h2>
                  <h3 className="text-xl font-semibold mb-2">Clientes peruanos:</h3>
                  <p className="mb-4">
                    El pago se realiza al 100% en el momento de hacer la orden mediante depósito bancario en cualquier
                    entidad bancaria del Perú.
                  </p>

                  <h3 className="text-xl font-semibold mb-2">Clientes extranjeros:</h3>
                  <p>
                    Se aceptan pagos mediante criptomonedas, PayPal y Payoneer. Para pagos realizados por PayPal o
                    Payoneer se aplicará una comisión adicional del 3% sobre el monto total.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Modalidades de Pago:</h2>
                  <h3 className="text-xl font-semibold mb-2">Contratos:</h3>
                  <p className="mb-4">
                    El pago deberá efectuarse en su totalidad (100%) antes del inicio del proyecto. En caso de proyectos
                    con ciclos periódicos, los pagos deben realizarse completos al inicio de cada ciclo.
                  </p>

                  <h3 className="text-xl font-semibold mb-2">Freelancers:</h3>
                  <p>Se aceptan pagos divididos en dos partes iguales (50% al inicio y 50% al finalizar el trabajo).</p>
                </section>

                <section className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Responsabilidad:</h2>
                  <p>
                    Artten Corporation Management S.A.C. (ArttenCorp) no se responsabiliza por errores cometidos por el
                    cliente al realizar transferencias o depósitos a destinatarios incorrectos. El cliente deberá
                    asegurarse de verificar la información antes de realizar cualquier pago.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Legislación Aplicable:</h2>
                  <p>Estos términos y condiciones se regirán bajo las leyes vigentes en la República del Perú.</p>
                </section>

                <div className="mt-12 p-6 bg-gray-800/30 border border-gray-700 rounded-lg text-center">
                  <p className="mb-6">
                    Al realizar el pago y ordenar servicios de ArttenCorp, el cliente acepta plenamente estos términos y
                    condiciones.
                  </p>
                  <Link href="/#contacto">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">¿Tienes preguntas? Contáctanos</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="prose prose-lg prose-invert max-w-none">
                <section className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Company Identification:</h2>
                  <p>Artten Corporation Management S.A.C. (trade name ArttenCorp)</p>
                  <p>RUC: 20612194743</p>
                </section>

                <section className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Payments:</h2>
                  <h3 className="text-xl font-semibold mb-2">Peruvian clients:</h3>
                  <p className="mb-4">
                    Payment is made 100% at the time of placing the order through bank deposit in any banking entity in
                    Peru.
                  </p>

                  <h3 className="text-xl font-semibold mb-2">Foreign clients:</h3>
                  <p>
                    Payments are accepted through cryptocurrencies, PayPal, and Payoneer. For payments made through
                    PayPal or Payoneer, an additional commission of 3% will be applied to the total amount.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Payment Methods:</h2>
                  <h3 className="text-xl font-semibold mb-2">Contracts:</h3>
                  <p className="mb-4">
                    Payment must be made in full (100%) before the start of the project. In the case of projects with
                    periodic cycles, payments must be made in full at the beginning of each cycle.
                  </p>

                  <h3 className="text-xl font-semibold mb-2">Freelancers:</h3>
                  <p>
                    Payments divided into two equal parts (50% at the beginning and 50% at the end of the work) are
                    accepted.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Responsibility:</h2>
                  <p>
                    Artten Corporation Management S.A.C. (ArttenCorp) is not responsible for errors made by the client
                    when making transfers or deposits to incorrect recipients. The client must ensure to verify the
                    information before making any payment.
                  </p>
                </section>

                <section className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Applicable Legislation:</h2>
                  <p>These terms and conditions will be governed under the laws in force in the Republic of Peru.</p>
                </section>

                <div className="mt-12 p-6 bg-gray-800/30 border border-gray-700 rounded-lg text-center">
                  <p className="mb-6">
                    By making payment and ordering services from ArttenCorp, the client fully accepts these terms and
                    conditions.
                  </p>
                  <Link href="/#contacto">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">Have questions? Contact us</Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
