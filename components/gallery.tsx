import { Card } from "@/components/ui/card"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { X } from "lucide-react"

const galleryImages = [
	{
		id: 1,
		src: "/foto-motos.webp",
		alt: "Colección de motos",
		title: "Colección de Motos",
	},
	{
		id: 2,
		src: "/foto-exterior.webp",
		alt: "Maquinaria agrícola antigua en el patio exterior del museo",
		title: "Herramientas Agrícolas",
	},
	{
		id: 3,
		src: "/foto-agricola.webp",
		alt: "Colección de aperos y herramientas agrícolas",
		title: "Colección de aperos y herramientas agrícolas antiguas.",
	},
	{
		id: 4,
		src: "/foto-maquinas-coser.webp",
		alt: "Antiguas máquinas de coser",
		title: "Antiguas máquinas de coser",
	},
	{
		id: 5,
		src: "/foto-herramientas-barberia.webp",
		alt: "Herramientas de barbería",
		title: "Herramientas de Barbería antiguas",
	},
	{
		id: 6,
		src: "/foto-coleccion-patinete.webp",
		alt: "Juguetes y objetos infantiles antiguos",
		title: "Colección de objetos infantiles: triciclo, andador y trona de bebé",
	},
]

export function Gallery() {
	return (
		<section id="galeria" className="py-16 md:py-24">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-12 md:mb-16">
					<h2 className="font-heading text-3xl md:text-4xl font-bold text-balance text-primary mb-4">
						Galería
					</h2>
					<p className="text-lg md:text-xl text-balance text-muted-foreground max-w-xl mx-auto">
						Descubre nuestra colección de objetos etnológicos que cuentan la
						historia de Almodóvar del Río
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{galleryImages.map((image) => (
						<Card key={image.id} className="overflow-hidden group py-0 gap-0 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
							{/* Un diálogo por imagen: Radix gestiona el foco (entra, queda atrapado y vuelve al botón), Escape y clic fuera */}
							<Dialog>
								<DialogTrigger asChild>
									<button
										type="button"
										aria-label={`Ampliar imagen: ${image.title}`}
										className="relative block w-full cursor-pointer text-left focus-visible:outline-none"
									>
										<img
											src={image.src}
											alt=""
											loading="lazy"
											decoding="async"
											className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
										/>
										<span className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></span>
										<span className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
											<span className="block text-white font-semibold">{image.title}</span>
										</span>
									</button>
								</DialogTrigger>
								<DialogContent
									showCloseButton={false}
									className="sm:max-w-4xl border-none bg-transparent p-0 shadow-none text-white [--ring:var(--background)]"
								>
									<div className="relative">
										<DialogClose
											className="absolute -top-12 right-0 inline-flex size-9 items-center justify-center rounded-md text-white hover:bg-white/20"
											aria-label="Cerrar"
										>
											<X className="h-6 w-6" />
										</DialogClose>
										<img
											src={image.src}
											alt={image.alt}
											decoding="async"
											className="max-w-full max-h-[80vh] mx-auto object-contain rounded-lg"
										/>
										<div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent rounded-b-lg">
											<DialogTitle className="text-white text-xl font-semibold leading-normal">
												{image.title}
											</DialogTitle>
											<DialogDescription className="sr-only">{image.alt}</DialogDescription>
										</div>
									</div>
								</DialogContent>
							</Dialog>
						</Card>
					))}
				</div>
			</div>
		</section>
	)
}
