import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Clock, Navigation } from "lucide-react"
import { telefono } from "@/lib/site"

export function Contact() {
  return (
    <section id="contacto" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance text-primary mb-4">Información de Contacto</h2>
          <p className="text-lg md:text-xl text-balance text-muted-foreground max-w-xl mx-auto">
            Planifica tu visita y descubre todo lo que tenemos preparado para ti
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center font-heading text-xl text-primary">
                  <MapPin className="mr-3 h-6 w-6" />
                  Ubicación
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  CC-431, 14720 Almodóvar del Río
                  <br />
                  Córdoba, España
                </p>
                {/* Con la letra del navegador grande, el texto pasa a dos líneas en vez de salirse de la tarjeta */}
                <Button asChild className="mt-4 h-auto min-h-11 whitespace-normal py-2.5 text-balance">
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=37.8158512%2C-5.0078649"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation />
                    Cómo llegar
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center font-heading text-xl text-primary">
                  <Clock className="mr-3 h-6 w-6" />
                  Horarios de Visita
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-y-1 text-muted-foreground sm:grid-cols-[auto_1fr] sm:gap-x-6 sm:gap-y-2">
                  <span className="font-semibold text-foreground">Lunes - Sábados:</span>
                  <span>
                    <span className="whitespace-nowrap">9:30 - 14:00 /</span>{" "}
                    <span className="whitespace-nowrap">17:00 - 20:00</span>
                  </span>
                  <span className="mt-2 font-semibold text-foreground sm:mt-0">Domingos:</span>
                  <span>10:00 - 14:00</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center font-heading text-xl text-primary">
                  <Phone className="mr-3 h-6 w-6" />
                  Contacto
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-muted-foreground">
                  <a href={`tel:${telefono.e164}`} className="inline-flex min-h-11 items-center hover:text-primary transition-colors">
                    {telefono.visible}
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Google Maps Embed */}
          <div>
            <Card className="h-full overflow-hidden py-0">
              <CardContent className="p-0 h-full min-h-[400px]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3156.641123456789!2d-5.0078649!3d37.8158512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6d2ba4d429df33%3A0x72146820629fafae!2sMuseo%20Etnol%C3%B3gico%20de%20Almod%C3%B3var%20del%20R%C3%ADo!5e0!3m2!1ses!2ses!4v1720897382938!5m2!1ses!2ses" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, borderRadius: '0.5rem' }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación del Museo Etnológico de Almodóvar del Río"
                  className="w-full h-full min-h-[400px]"
                ></iframe>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 text-center">
          <Card>
            <CardContent className="p-8">
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">Información para Visitantes</h3>
              <div className="grid md:grid-cols-3 gap-6 text-muted-foreground">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Entrada 6€</h4>
                  <p className="text-base">El acceso al museo tiene un coste de 6€ por persona.</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Visitas Guiadas</h4>
                  <p className="text-base">Disponibles previa cita. Consulta disponibilidad por teléfono.</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Accesibilidad</h4>
                  <p className="text-base">Instalaciones adaptadas para personas con movilidad reducida.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
