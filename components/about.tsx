import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Landmark, Users } from "lucide-react"

export function About() {
  return (
    <section id="sobre-nosotros" className="py-16 md:py-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance text-primary mb-4">Sobre el Museo</h2>
          <p className="text-lg md:text-xl text-balance text-muted-foreground max-w-xl mx-auto">
            Un espacio dedicado a preservar y compartir la rica herencia cultural de Almodóvar del Río
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="font-heading text-2xl font-bold text-primary mb-6">Nuestra Historia</h3>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              El Museo Etnológico de Almodóvar del Río nació con la misión de preservar y difundir el patrimonio
              cultural de nuestra localidad. Desde su fundación, hemos trabajado incansablemente para recopilar,
              conservar y exponer los testimonios materiales e inmateriales de nuestras tradiciones.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nuestras colecciones abarcan desde herramientas agrícolas tradicionales hasta vestimentas típicas, pasando
              por utensilios domésticos y objetos ceremoniales que narran la historia de nuestro pueblo.
            </p>
          </div>
          <div>
            <img
              src="/foto-interior.webp"
              alt="Interior del museo"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-heading text-xl font-semibold text-primary mb-2">Ubicación</h4>
              <p className="text-muted-foreground mb-3">Almodóvar del Río, Córdoba</p>
              {/* Con la letra del navegador grande, el texto pasa a dos líneas en vez de ensanchar las tarjetas */}
              <Button asChild className="h-auto min-h-11 whitespace-normal py-2.5 text-balance">
                <a href="#contacto">
                  <MapPin />
                  Ver en el mapa
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Landmark className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-heading text-xl font-semibold text-primary mb-2">Misión</h4>
              <p className="text-muted-foreground">
                Preservar, investigar y difundir el patrimonio etnológico de Almodóvar del Río para las generaciones
                presentes y futuras.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-heading text-xl font-semibold text-primary mb-2">Comunidad</h4>
              <p className="text-muted-foreground">
                Un espacio de encuentro donde la comunidad puede reconectarse con sus raíces y tradiciones ancestrales.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
