import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Página no encontrada | Museo Etnológico de Almodóvar del Río",
}

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-heading text-6xl font-bold text-primary">404</p>
      <h1 className="font-heading text-3xl font-bold text-primary">Página no encontrada</h1>
      <p className="text-muted-foreground">La página que buscas no existe o ha cambiado de dirección.</p>
      <Button asChild size="lg">
        <Link href="/">Volver al inicio</Link>
      </Button>
    </main>
  )
}
