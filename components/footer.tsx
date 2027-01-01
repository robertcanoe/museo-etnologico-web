import { Facebook, Instagram } from "lucide-react"
import { telefono } from "@/lib/site"
import { CurrentYear } from "@/components/current-year"

export function Footer() {
  return (
    <footer className="bg-inverse text-inverse-foreground py-12 md:py-16 [--ring:var(--inverse-foreground)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4 md:gap-8">
          {/* Museum Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-primary-foreground font-heading font-bold text-xl">M</span>
              </div>
              <div className="leading-tight">
                <h3 className="font-heading font-bold text-lg">Museo Etnológico</h3>
                <p className="text-base text-inverse-muted">Almodóvar del Río</p>
              </div>
            </div>
            <p className="text-base leading-relaxed text-inverse-muted mb-5 max-w-md">
              Preservando y compartiendo la rica herencia cultural de Almodóvar del Río para las generaciones presentes
              y futuras.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/16RLpfPnLn/?mibextid=wwXIfr"
                className="flex size-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Facebook"
              >
                <Facebook className="size-5" />
              </a>
              <a
                href="https://www.instagram.com/museo_etnologico/"
                className="flex size-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Instagram"
              >
                <Instagram className="size-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg text-ochre mb-2">Enlaces Rápidos</h4>
            <ul className="text-base text-inverse-muted">
              <li>
                <a href="#inicio" className="flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#sobre-nosotros" className="flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#galeria" className="flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  Galería
                </a>
              </li>
              <li>
                <a href="#reseñas" className="flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  Reseñas
                </a>
              </li>
              <li>
                <a href="#contacto" className="flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg text-ochre mb-2">Contacto</h4>
            <div className="space-y-1 text-base text-inverse-muted">
              <p>CC-431, 14720 Almodóvar del Río</p>
              <p>Córdoba, España</p>
              <p className="mt-2">
                <a href={`tel:${telefono.e164}`} className="inline-flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  {telefono.visible}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 mt-10 pt-8 text-center text-base text-inverse-muted">
          <p>&copy; <CurrentYear /> Museo Etnológico de Almodóvar del Río. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
