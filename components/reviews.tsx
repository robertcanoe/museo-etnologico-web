import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Quote, Users } from "lucide-react"

// Reseñas publicadas en Google Maps (copiadas a mano; revisar de vez en cuando)
const googleReviews = [
  {
    id: 1,
    author: "Leonardo Serrano",
    date: "Noviembre 2024",
    rating: 5,
    text: "Hay un montón de cosas antiguas súper interesantes y muy bien colocadas. El dueño Angel, explica estupendamente la historia de muchas de las cosas. Un gran trabajo!!",
  },
  {
    id: 2,
    author: "Daniell Tinoco",
    date: "Marzo 2025",
    rating: 5,
    text: "Espectacular, nunca he estado en un museo tan impresionante, la ruta y la explicación que da su dueño te hace que sea una experiencia muy amena y educativa.",
  },
  {
    id: 3,
    author: "Miryan Rodríguez",
    date: "Agosto 2022",
    rating: 5,
    text: "Museo de la nostálgica, sumo cuidado y dedicación... Ángel es una persona entrañable que ha dedicado más de 50 años a la restauración y conservación del mismo. Volveremos sin lugar a dudas, hay que dedicarle horas para empaparse de toda su historia.",
  },
  {
    id: 4,
    author: "Rocío Martínez",
    date: "Julio 2019",
    rating: 5,
    text: "Un lugar digno de visitar... hay una energía de amor envolviendo cada pieza de ese lugar, que sale de un Ángel creador y artista que dedicó su vida a recopilar cada pieza. No pasen por Almodóvar del Río sin pasar a visitarlo.",
  },
]

// Componente para mostrar estrellas según la valoración.
// Con `label` se anuncia como imagen ("5 de 5 estrellas"); sin él es decorativo.
const RatingStars = ({ rating, label }: { rating: number; label?: string }) => {
  return (
    <span className="flex" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={`h-4 w-4 ${index < rating ? "text-star fill-star" : "text-gray-300"}`}
        />
      ))}
    </span>
  )
}

export function Reviews() {
  return (
    <section id="reseñas" className="py-16 md:py-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance text-primary mb-4">Lo que dicen nuestros visitantes</h2>
          <p className="text-lg md:text-xl text-balance text-muted-foreground max-w-xl mx-auto">
            Experiencias y opiniones de quienes han disfrutado de nuestro museo
          </p>
          <div className="flex items-center justify-center mt-4">
            {/* flex-wrap: con la letra del navegador muy grande, «en Google» baja a otra línea en vez de salirse */}
            <Badge className="bg-inverse text-inverse-foreground rounded-lg px-3 py-1 text-base flex flex-wrap items-center gap-2">
              <span className="font-bold text-lg">4.8</span>
              <RatingStars rating={5} />
              <span className="ml-1">en Google</span>
            </Badge>
          </div>
        </div>

        {/* Google Reviews */}
        <div>
          <h3 className="font-heading text-2xl font-bold text-primary mb-8 flex items-center">
            <Users className="mr-3 h-6 w-6" />
            Reseñas de Google
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {googleReviews.map((review) => (
              <Card key={review.id} className="overflow-hidden">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center">
                      <div>
                        <CardTitle className="font-heading text-lg text-primary">{review.author}</CardTitle>
                        <p className="text-base text-muted-foreground">{review.date}</p>
                      </div>
                    </div>
                    <RatingStars rating={review.rating} label={`${review.rating} de 5 estrellas`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <Quote className="absolute left-0 top-0 h-6 w-6 text-primary/20 rotate-180" />
                    {/* break-words: una palabra más ancha que la tarjeta se parte en vez de quedar cortada */}
                    <p className="text-muted-foreground pl-8 break-words">{review.text}</p>
                  </div>
                </CardContent>
                <CardFooter className="mt-auto pt-0">
                  <p className="text-base text-muted-foreground italic">Publicado en Google Maps</p>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            {/* Si el texto no cabe en una línea (móvil estrecho o letra del navegador grande), pasa a dos en vez de
                salirse de la pantalla. Con una línea mide lo mismo que antes: 48 px de alto */}
            <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal py-2.5 text-balance">
              <a
                href="https://www.google.com/maps/place/Museo+Etnol%C3%B3gico+de+Almod%C3%B3var+del+R%C3%ADo/@37.8158512,-5.0078649,17z/data=!4m8!3m7!1s0xd6d2ba4d429df33:0x72146820629fafae!8m2!3d37.8158512!4d-5.0078649!9m1!1b1!16s%2Fg%2F11g9cmvv09?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver todas las reseñas en Google
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
