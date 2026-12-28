# Arquitectura

Cómo está hecha la web por dentro y por qué. Para abrirla, comprobarla y publicarla, mira [Desarrollo](desarrollo.md).

- [De un vistazo](#de-un-vistazo)
- [Carpetas](#carpetas)
- [La página](#la-página)
- [Diseño](#diseño)
- [Imágenes y letra](#imágenes-y-letra)
- [Buscadores y redes](#buscadores-y-redes)
- [Seguridad y privacidad](#seguridad-y-privacidad)
- [Decisiones que conviene conocer](#decisiones-que-conviene-conocer)

## De un vistazo

[Next.js](https://nextjs.org) 15 con React 19 y TypeScript. La página se genera **una vez, al compilar**: no hay servidor que consultar ni base de datos.

```mermaid
flowchart LR
    G[GitHub<br/>rama main] -->|cada cambio| V[Vercel<br/>compila la página]
    V --> W[museoetnologico.es<br/>HTML ya hecho]
    P[Visitante] --> W
    P -.->|mapa| M[Google Maps]
```

Solo dos partes necesitan JavaScript propio en el navegador: el menú del móvil y el visor de fotos.

## Carpetas

```text
app/
├── layout.tsx       HTML base, tipografía y metadatos
├── page.tsx         La página y los datos para buscadores
├── not-found.tsx    Página 404
├── robots.ts        robots.txt
├── sitemap.ts       sitemap.xml
├── globals.css      Tailwind y los colores del tema
└── fonts/           La tipografía y su licencia
components/          Una por sección: cabecera, portada, museo, galería, reseñas, contacto y pie
components/ui/       Piezas de shadcn/ui: botón, tarjeta, distintivo y diálogo
lib/                 La dirección de la web, el teléfono y una utilidad de clases
public/              Fotos, iconos e imagen para las redes
scripts/capturas/    Las capturas de esta documentación
```

## La página

`app/page.tsx` pone las secciones en orden: `Header`, `Hero`, `About`, `Gallery`, `Reviews`, `Contact` y `Footer`. Cada una es un componente con su contenido dentro.

- **El menú** son enlaces de verdad a cada sección: funcionan sin JavaScript.
- **El visor de fotos** es un diálogo de [Radix](https://www.radix-ui.com). Se encarga de llevar el foco dentro, de devolverlo a la foto al cerrar y de la tecla Escape.

## Diseño

Los colores salen de las fotos del museo: madera, cal y ocre. Están en `app/globals.css` como variables, con su contraste medido al lado.

| Color | Para qué |
| --- | --- |
| `--primary` `#8b4a2b` | Títulos, botones y foco |
| `--background` `#faf7f2` y `--secondary` `#f1e9dd` | Fondos, que se alternan entre secciones |
| `--foreground` `#2a211c` | Texto |
| `--inverse` `#2a211c` | Pie y bandas sobre las fotos |
| `--ochre` `#c79a5b` | Detalles. Como texto, solo sobre el fondo oscuro |

Los botones miden de 44 a 48 píxeles de alto. Los márgenes y el ancho son los mismos en todas las secciones.

## Imágenes y letra

- Las fotos son WebP ya preparadas y se sirven tal cual (`images.unoptimized`). La de la portada se pide con prioridad; las demás, al acercarse a ellas.
- La tipografía, Source Sans 3, está en el propio proyecto: la web no pide nada a Google Fonts, y compilar no depende de la red.

## Buscadores y redes

- **Datos estructurados** de tipo `Museum` en `app/page.tsx`: horario, dirección, teléfono e imagen.
- **Metadatos** para compartir el enlace, con su imagen.
- `robots.txt` y `sitemap.xml` se generan al compilar.

## Seguridad y privacidad

`next.config.mjs` añade las cabeceras a todas las respuestas: nadie puede incrustar la web en otra (`X-Frame-Options`, `frame-ancestors`), no se adivinan los tipos de fichero (`nosniff`) y se renuncia a la cámara, el micrófono y la ubicación.

La web no usa *cookies* propias ni analítica, y no hay formularios. Lo único que viene de fuera es el mapa, que lo sirve Google cuando se llega a él.

## Decisiones que conviene conocer

- **La política de contenidos es básica.** Una más estricta exigiría generar cada página al pedirla, y perdería la ventaja de ser estática.
- **Next.js se queda en la versión 15.** Dependabot no propone saltos de versión mayor: pasar a la 16 pide revisar el código.
- **`postcss` va forzado dentro de Next.js** (`pnpm.overrides`) por un aviso de seguridad que la 15 no recoge.
- **Las reseñas se copian a mano.** Traerlas de Google pediría una clave, un servidor y aceptar sus condiciones.
