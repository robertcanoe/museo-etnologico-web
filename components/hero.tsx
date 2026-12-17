import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] flex-col justify-end pt-16 [--ring:var(--background)]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/foto-entrada-header.webp"
          alt="Museo Etnológico de Almodóvar del Río"
          fetchPriority="high"
          className="w-full h-full object-cover object-left"
        />
        {/* Velo más oscuro abajo, donde va el texto */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-10 pb-16 text-white sm:px-6 md:pb-24 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Descubre la Historia Viva de Almodóvar del Río
          </h1>
          <p className="mt-5 max-w-xl text-lg text-pretty md:text-xl">
            Explora nuestras colecciones etnológicas y sumérgete en la cultura local que ha definido nuestra región
            durante siglos.
          </p>
          {/* En móvil los botones van apilados y con el texto a la izquierda; los dos con el mismo borde y el mismo
              relleno, para que la V de «Visítanos» y la de «Ver Galería» queden en la misma vertical */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button
              asChild
              size="lg"
              className="bg-background text-primary hover:bg-secondary max-sm:justify-start max-sm:border-2 max-sm:border-transparent max-sm:has-[>svg]:px-7"
            >
              <a href="#contacto">
                Visítanos
                <ArrowRight className="size-5" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white bg-transparent text-white hover:bg-white/15 hover:text-white max-sm:justify-start"
            >
              <a href="#galeria">Ver Galería</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
