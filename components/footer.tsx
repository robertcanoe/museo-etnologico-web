import { Facebook, Instagram } from "lucide-react"
import { telefono } from "@/lib/site"

export function Footer() {
  return (
    <footer className="bg-inverse text-inverse-foreground py-12 [--ring:var(--inverse-foreground)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Museum Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-lg">M</span>
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">Museo Etnológico</h3>
                <p className="text-sm opacity-80">Almodóvar del Río</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Preservando y compartiendo la rica herencia cultural de Almodóvar del Río para las generaciones presentes
              y futuras.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/share/16RLpfPnLn/?mibextid=wwXIfr"
                className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/museo_etnologico/"
                className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#inicio" className="hover:text-primary-foreground transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#sobre-nosotros" className="hover:text-primary-foreground transition-colors">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-primary-foreground transition-colors">
                  Galería
                </a>
              </li>
              <li>
                <a href="#reseñas" className="hover:text-primary-foreground transition-colors">
                  Reseñas
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-primary-foreground transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contacto</h4>
            <div className="space-y-2 text-primary-foreground/80 text-sm">
              <p>CC-431, 14720 Almodóvar del Río</p>
              <p>Córdoba, España</p>
              <p className="mt-3">
                <a href={`tel:${telefono.e164}`} className="hover:text-primary-foreground transition-colors">
                  {telefono.visible}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Museo Etnológico de Almodóvar del Río. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
