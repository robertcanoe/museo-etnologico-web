"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

// Dirección del mapa incrustado. Se mueve tal cual desde components/contact.tsx (no se reescribe a mano).
const mapaSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3156.641123456789!2d-5.0078649!3d37.8158512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6d2ba4d429df33%3A0x72146820629fafae!2sMuseo%20Etnol%C3%B3gico%20de%20Almod%C3%B3var%20del%20R%C3%ADo!5e0!3m2!1ses!2ses!4v1720897382938!5m2!1ses!2ses"

// El mapa lo sirve Google. No se carga hasta que la persona lo pide, con el aviso delante: así la web no
// envía a Google la IP ni otros datos de quien solo la visita.
export function MapaGoogle() {
  const [visible, setVisible] = useState(false)
  const mapaRef = useRef<HTMLIFrameElement>(null)

  // Al aparecer el mapa, el foco pasa a él: el botón desaparece y el foco no debe perderse
  useEffect(() => {
    if (visible) mapaRef.current?.focus()
  }, [visible])

  if (visible) {
    return (
      <iframe
        ref={mapaRef}
        src={mapaSrc}
        width="100%"
        height="100%"
        style={{ border: 0, borderRadius: "0.5rem" }}
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        title="Ubicación del Museo Etnológico de Almodóvar del Río"
        className="w-full h-full min-h-[400px]"
      />
    )
  }

  // Relleno p-4 y no p-6: con la letra del navegador al 200 % en un móvil estrecho, el aviso no ensancha la columna
  return (
    <div className="flex h-full min-h-[400px] flex-col items-center justify-center gap-4 p-4 text-center">
      <MapPin className="size-10 text-primary" aria-hidden="true" />
      <p className="max-w-sm text-muted-foreground">
        El mapa lo ofrece Google. Al mostrarlo, Google recibe datos de tu navegador, como tu dirección IP, y
        puede usar cookies.
      </p>
      {/* Con la letra del navegador grande, el texto del botón pasa a dos líneas en vez de salirse */}
      <Button
        type="button"
        size="lg"
        className="h-auto min-h-12 whitespace-normal py-2.5 text-balance"
        onClick={() => setVisible(true)}
      >
        Mostrar el mapa
      </Button>
    </div>
  )
}
