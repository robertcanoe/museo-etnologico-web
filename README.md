# Museo Etnológico de Almodóvar del Río

Web del Museo Etnológico de Almodóvar del Río (Córdoba): **[museoetnologico.es](https://museoetnologico.es)**

Descubre la historia, las tradiciones y la cultura de nuestro pueblo a través de la colección del museo.
La web reúne en una sola página todo lo necesario para preparar la visita.

## ¿Qué encontrarás en la web?

- Información sobre el museo y su historia
- Galería de imágenes de las colecciones
- Opiniones de visitantes publicadas en Google
- Horarios, precio de la entrada y ubicación con mapa
- Teléfono de contacto para visitas guiadas

## Tecnología

- [Next.js](https://nextjs.org) 15 (App Router) con React 19 y TypeScript. La página se genera estática al compilar.
- [Tailwind CSS](https://tailwindcss.com) 4 y componentes de [shadcn/ui](https://ui.shadcn.com) (botón, tarjeta, distintivo y diálogo).
- Tipografías Playfair Display y Source Sans 3 autoalojadas en `app/fonts/` (licencia OFL).
- Publicada en [Vercel](https://vercel.com): cada cambio en la rama `main` se despliega automáticamente.

## Desarrollo

Requisitos: Node.js 22 y pnpm 10.

```bash
pnpm install      # instalar dependencias
pnpm dev          # servidor de desarrollo en http://localhost:3000
pnpm lint         # ESLint
pnpm typecheck    # comprobación de tipos de TypeScript
pnpm build        # build de producción (también pasa el lint y los tipos)
pnpm start        # sirve el build en http://localhost:3000
```

## Estructura

```
app/
  layout.tsx       HTML base, tipografías y metadatos (buscadores y redes sociales)
  page.tsx         página principal y datos estructurados (schema.org)
  not-found.tsx    página 404
  robots.ts        robots.txt
  sitemap.ts       sitemap.xml
  globals.css      Tailwind y colores del tema
  fonts/           tipografías y sus licencias
components/        secciones de la página: cabecera, portada, museo, galería, reseñas, contacto y pie
components/ui/     componentes de shadcn/ui que se usan
lib/site.ts        URL de la web y teléfono (se usan en varios sitios)
public/            fotos, iconos e imagen para redes sociales (og-image.jpg)
```

## Cómo cambiar el contenido

| Qué | Dónde |
|---|---|
| Horarios y precio | `components/contact.tsx`; los horarios también en `openingHoursSpecification` de `app/page.tsx` |
| Dirección | `components/contact.tsx`, `components/footer.tsx` y `address` en `app/page.tsx` |
| Teléfono | `lib/site.ts` |
| Fotos de la galería | `public/` y la lista `galleryImages` de `components/gallery.tsx` |
| Reseñas | lista `googleReviews` de `components/reviews.tsx` (copiadas a mano de Google Maps) |
| Título y descripción para buscadores | `app/layout.tsx` |

Las fotos se sirven tal cual, sin optimización automática: conviene subirlas en `.webp` y con un ancho
máximo de unos 1600 px.

## Mantenimiento

- Dependabot propone cada semana, sin saltos de versión mayor, un PR con Next.js, React y eslint-config-next
  y otro con el resto de paquetes (`.github/dependabot.yml`). Sus alertas y actualizaciones de seguridad
  están activadas en GitHub.
- El estado técnico y el plan de mejoras están en [`AUDIT_AND_IMPROVEMENT_PLAN.md`](AUDIT_AND_IMPROVEMENT_PLAN.md).

---

Museo Etnológico de Almodóvar del Río — Preservando la memoria y la identidad de nuestro pueblo.
