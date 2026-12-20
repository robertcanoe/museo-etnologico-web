import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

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

// Mosaico: la primera foto es la destacada (2×2 en ordenador, a todo el ancho en tableta).
// La última va a todo el ancho en tableta para no dejar un hueco en la rejilla de dos columnas.
const mosaico = (index: number) =>
	index === 0
		? "sm:col-span-2 sm:aspect-video lg:row-span-2 lg:aspect-auto"
		: index === galleryImages.length - 1
			? "sm:col-span-2 sm:aspect-video lg:col-span-1 lg:aspect-[4/3]"
			: ""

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

				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{galleryImages.map((image, index) => (
						// Un diálogo por imagen: Radix gestiona el foco (entra, queda atrapado y vuelve al botón), Escape y clic fuera
						<Dialog key={image.id}>
							<DialogTrigger asChild>
								<button
									type="button"
									aria-label={`Ampliar imagen: ${image.title}`}
									className={cn(
										"group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg bg-secondary text-left",
										mosaico(index),
									)}
								>
									<img
										src={image.src}
										alt=""
										loading="lazy"
										decoding="async"
										className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
									/>
									{/* Banda oscura opaca al 85 %: el título se lee sobre cualquier foto (9,8:1 en el peor caso).
										    Como mucho tres líneas: con la letra del navegador muy grande acaba en «…» en vez de cortarse
										    por arriba (el título entero sigue en el visor y en el nombre del botón) */}
									<span className="absolute inset-x-0 bottom-0 bg-inverse/85 px-4 py-3">
										<span className={cn("block text-base font-semibold text-white line-clamp-3", index === 0 && "sm:text-lg")}>
											{image.title}
										</span>
									</span>
								</button>
							</DialogTrigger>
							<DialogContent
								showCloseButton={false}
								className="sm:max-w-4xl gap-3 border-none bg-transparent p-0 shadow-none text-white [--ring:var(--background)]"
							>
								<div className="flex justify-end">
									<DialogClose
										className="inline-flex size-11 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/25"
										aria-label="Cerrar"
									>
										<X className="size-6" />
									</DialogClose>
								</div>
								<img
									src={image.src}
									alt={image.alt}
									decoding="async"
									className="mx-auto max-h-[70vh] max-w-full rounded-lg object-contain"
								/>
								<DialogTitle className="text-center text-lg font-semibold leading-snug text-white md:text-xl">
									{image.title}
								</DialogTitle>
								<DialogDescription className="sr-only">{image.alt}</DialogDescription>
							</DialogContent>
						</Dialog>
					))}
				</div>
			</div>
		</section>
	)
}
