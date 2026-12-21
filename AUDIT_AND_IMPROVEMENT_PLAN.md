# Auditoría técnica y plan de mejoras — Museo Etnológico (museo-etnologico-web)

- **Sitio:** https://museoetnologico.es. Es el dominio principal; `www.museoetnologico.es` y `http://` redirigen a él con 308.
- **Repositorio:** `robertcanoe/museo-etnologico-web` (público).
- **Código auditado:** `main` en `8c69d20` («Bump the next-react group with 3 updates (#2)»), 16-12-2026.
- **Estado:** ejecutado y fusionado en `main` con el PR #3 (*merge commit* `1811507`, 16-12-2026). Resultados y comprobación en producción en §13.
- **Este documento:** se escribió en la rama local `audit/00-plan`. Las ramas `audit/01` a `audit/11` se crearon al ejecutar el plan (§7) y quedaron solo en local; sus 12 commits están en `main`.
- **Método:**
  - Lectura completa del código y de la configuración.
  - Comprobaciones reales: build, tipos, lint, `pnpm audit`, servidor local con navegador sin interfaz, axe, Lighthouse, capturas y texto visible.
  - Una copia de prueba con todos los cambios aplicados y verificados antes de escribir este plan.

  Las cifras salen de esas mediciones. Lo que no se pudo comprobar se indica expresamente en §9.4.

## Índice

0. [Instrucciones para quien ejecute el plan](#0-instrucciones-para-quien-ejecute-el-plan)
1. [Resumen del estado actual](#1-resumen-del-estado-actual)
2. [Tecnologías y arquitectura](#2-tecnologías-y-arquitectura)
3. [Revisión de la documentación Markdown](#3-revisión-de-la-documentación-markdown)
4. [Problemas encontrados](#4-problemas-encontrados)
5. [Mejoras propuestas y prioridades](#5-mejoras-propuestas-y-prioridades)
6. [Archivos que será necesario modificar](#6-archivos-que-será-necesario-modificar)
7. [Orden de implementación: PRs con los pasos exactos](#7-orden-de-implementación-prs-con-los-pasos-exactos)
8. [Dependencias](#8-dependencias)
9. [Pruebas](#9-pruebas)
10. [Criterios de finalización](#10-criterios-de-finalización)
11. [Decisiones y acciones del propietario](#11-decisiones-y-acciones-del-propietario)
12. [Anexo: herramientas de verificación](#12-anexo-herramientas-de-verificación)
13. [Resultados de la ejecución](#13-resultados-de-la-ejecución)

## 0. Instrucciones para quien ejecute el plan

Este plan está pensado para ejecutarse de principio a fin sin volver a investigar. Todas las decisiones están cerradas (§5 y §11) y cada PR trae el código, los comandos y el resultado esperado.

### Reglas

1. **Si algo no coincide con el plan, parar y preguntar.** No improvisar alternativas. Cuenta como «no coincide»:
   - un texto que hay que reemplazar no existe;
   - un comando da otro resultado;
   - una cifra se aleja claramente de la esperada;
   - aparece un error o un aviso nuevo;
   - `origin/main` ya no está en `8c69d20`.

   Una diferencia solo de sangría o de espacios en blanco al editar no cuenta.
2. **Nada remoto: sin push, sin PR y sin merge.** Solo commits locales.
   - Una rama por PR (`audit/NN-nombre`), cada una creada desde la anterior.
   - Al terminar, `claude/sharp-galileo-chy3mm` avanza por fast-forward hasta la última rama, y nada más.
3. **Contenido.** No cambiar textos, horarios, precios, reseñas, enlaces ni fotos, salvo lo que el plan indica expresamente. Las dudas de contenido las decide el propietario (§11.3).
4. **Datos personales.** No escribir el teléfono del museo en documentos, commits ni mensajes. Ya está en el código; cuando hace falta, el plan lo obtiene con un comando a partir de `components/contact.tsx`.
5. **No ocultar errores.** Si falla un build, el lint o la comprobación de tipos, no desactivar la comprobación: parar y preguntar. Única excepción conocida: el fallo intermitente de `next/font/google` (M05) en la rama «antes» de PR-01, que `verificar.sh` reintenta solo.
6. **Comprobar el resultado real, no solo las herramientas.** En cada PR:
   - mirar las capturas de antes y después;
   - leer el diff del texto visible;
   - revisar el escaneo de espacios pegados.

   Lección del portfolio: un fallo de espacios perdidos (JSX recorta los espacios que van con un salto de línea junto a una etiqueta) solo se vio leyendo el texto visible. Las herramientas automáticas no lo detectaron.
7. **Git.**
   - Identidad: `Claude <noreply@anthropic.com>`. Comprobarla con `git config user.name` y `git config user.email`.
   - Mensajes de commit en español, con el texto de §7, terminados con las líneas de atribución que indique el sistema en ese momento.
8. **Procesos.** Parar solo los que haya arrancado uno mismo. Los servidores de `verificar.sh` se paran solos al terminar.
9. **Fuera de alcance:**
   - Vercel (no hay acceso);
   - secretos;
   - `.github/dependabot.yml`, más allá de lo que cambia PR-03;
   - subir de versión `next` (lo propondrá Dependabot);
   - migrar a Next 16.

## 1. Resumen del estado actual

**Qué es.** Una página única del museo hecha con Next.js 15 y generada con v0.app. Tiene portada, «Sobre el museo», galería con visor de fotos, reseñas de Google, contacto con mapa y pie. Se publica en Vercel desde `main`. Funciona y se ve bien: el despliegue de producción de `8c69d20` fue correcto (16-12-2026, 01:20 UTC).

**Dominio — resuelto.**
- El certificado HTTPS estuvo caducado del 15-09-2026 al 16-12-2026, porque el dominio venció.
- Se renovó el 16-12-2026 a las 11:58 UTC (Let's Encrypt, válido hasta el 16-03-2027).
- Ese mismo día el propietario dejó `museoetnologico.es` como dominio principal: `www` y `http` redirigen a él con 308.
- Solo falta activar la renovación automática del dominio (§11.2).

**Lo que está bien:**
- Página estática, sin servidor, base de datos ni formularios.
- Poco JavaScript: 114 kB en la primera carga.
- TypeScript estricto con 0 errores.
- Fotos en `.webp`, `lang="es"` y secciones con `id`.
- Dependabot configurado y ningún secreto en el repositorio.
- HSTS, que lo pone Vercel.

**Problemas principales** (detalle en §4):

1. **Build poco fiable y que oculta errores:**
   - `next.config.mjs` ignora los errores de TypeScript y de ESLint.
   - `pnpm lint` no funciona: abre un asistente interactivo y sale con código 1.
   - `next/font/google` falla de forma intermitente (5 de 13 builds locales). Es compatible con el despliegue fallido de `84e5f58`.
   - Las fuentes se descargan (66 KB) pero no se aplican.
2. **Dependencias:**
   - 41 paquetes y 46 componentes de shadcn/ui sin usar.
   - `pnpm audit` da 44 vulnerabilidades (1 crítica, 34 altas, 9 moderadas); 17 están en dependencias de producción.
3. **Accesibilidad:**
   - La galería no se puede usar con el teclado.
   - El visor no tiene rol ni gestión del foco, y no se cierra con Escape ni pulsando fuera.
   - El botón del menú móvil no tiene nombre (axe: crítico).
   - Hay dos `h1`, y la cabecera y el pie están dentro de `main`.
   - El distintivo «4.8 en Google» tiene un contraste de 3,21:1.
   - Las animaciones ignoran la preferencia «reducir movimiento».
4. **Rendimiento:** se precargan las 8 fotos (931 KiB) al abrir la página, también en el móvil. Lighthouse móvil en local: 82, LCP 4,9 s.
5. **SEO:**
   - No hay `robots.txt`, sitemap, URL canónica, Open Graph ni datos estructurados.
   - La página 404 está en inglés.
   - La página anuncia `generator: v0.app`.
6. **Detalles visibles:**
   - Dirección duplicada.
   - Un párrafo vacío en «Ubicación».
   - Bandas blancas en las tarjetas de la galería.
   - Un hueco de avatar vacío en las reseñas.
   - El teléfono no se puede pulsar.
   - Año fijo en el pie («© 2025»).
   - Los horarios se parten mal en el móvil.

**Plan.** 10 PRs pequeños y apilados, más este plan (PR-00) y el registro de resultados (PR-11). Todos se aplicaron y verificaron ya en una copia de prueba, con este resultado:

| Medida (servidor local) | Antes (`8c69d20`) | Después (copia de prueba) |
|---|---|---|
| Build | Ignora tipos y lint; fallo intermitente de fuentes | Comprueba tipos y lint; resultado estable |
| `pnpm lint` / `tsc --noEmit` | Asistente interactivo, exit 1 / 0 errores | 0 problemas / 0 errores |
| `pnpm audit` (todas / producción) | 44 / 17 | 4 / 4 (postcss 8.4.31 que fija `next`, solo en el build; §8.3) |
| Dependencias directas | 58 | 20 |
| Paquetes de producción instalados | 203 | 87 |
| JS de la primera carga (`/`) | 114 kB | 123 kB (+9 kB del diálogo accesible) |
| axe, infracciones (escritorio / móvil) | 1 grave / 1 grave + 1 crítica | 0 / 0 |
| `h1` en la página | 2 | 1 |
| Fotos descargadas al abrir, móvil | 8 (931 KiB) | 4–5 (≈530 KiB) |
| Lighthouse móvil (rendimiento / accesibilidad / buenas prácticas / SEO) | 82 / 90 / 100 / 100, LCP 4,9 s | 85–87 / 100 / 100 / 100, LCP 4,2 s |
| Lighthouse escritorio | 99 / 96 / 100 / 100 | 99 / 100 / 100 / 100 |
| `robots.txt` / `sitemap.xml` / 404 | 404 / 404 / en inglés | 200 / 200 / en español con `noindex` |
| Cabeceras de seguridad | Solo HSTS (de Vercel) | Además: nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy y CSP básica |

## 2. Tecnologías y arquitectura

### 2.1 Pila (`package.json` en `8c69d20`)

| Pieza | Versión | Comentario |
|---|---|---|
| Next.js (App Router) | 15.5.29 (fijada) | Una sola ruta, generada como estática (○). `next lint` está obsoleto en la 15.5 y desaparece en la 16 |
| React / React DOM | ^19.3.1 | |
| TypeScript | ^5 (5.9.2), `strict` | 0 errores con `tsc --noEmit` |
| Tailwind CSS | ^4.1.9 (4.1.11 en el lockfile), con `@tailwindcss/postcss` | `tw-animate-css` 1.3.3. `autoprefixer` y `tailwindcss-animate` están instalados pero no se usan: Tailwind 4 ya hace ese trabajo |
| shadcn/ui | Estilo «new-york», color base «neutral» (`components.json`) | 50 componentes copiados; se usan 3 (`button`, `card`, `badge`). `dialog` se usará en PR-05 |
| Radix UI | 27 paquetes | Se usa `react-slot` (dentro de `Button`); `react-dialog` se usará en PR-05 |
| Iconos | lucide-react ^0.454.0 | |
| Fuentes | `next/font/google`: Playfair Display y Source Sans 3 | Se cargan pero no se aplican (M26) |
| Gestor de paquetes | pnpm 10.28.0, lockfile v9 | Sin campo `packageManager`; Vercel lo detecta por el lockfile |
| Node.js | 22 (en local, 22.23.5) | |
| Despliegue | Vercel, integración con GitHub, rama `main` | Proyecto «museo-etnologico-web», sin `vercel.json` |
| Mantenimiento | Dependabot semanal: solo `next`, `react` y `react-dom`, sin saltos de versión mayor | Alertas de Dependabot desactivadas (la API responde 403) |

Paquetes instalados que el código no usa (41):
- `@hookform/resolvers`;
- 25 paquetes `@radix-ui/react-*` (todos menos `dialog` y `slot`);
- `autoprefixer`, `cmdk`, `date-fns`, `embla-carousel-react`, `geist`, `input-otp`, `next-themes`, `react-day-picker`, `react-hook-form`, `react-resizable-panels`, `recharts`, `sonner`, `tailwindcss-animate`, `vaul` y `zod`.

### 2.2 Estructura

```
app/
  layout.tsx          HTML base, fuentes (next/font/google) y metadatos (título, descripción, iconos, manifiesto)
  page.tsx            Header, Hero, About, Gallery, Reviews, Contact y Footer, todo dentro de <main>
  globals.css         Tailwind 4 + tema de shadcn (paleta gris; un comentario habla de «marrones cálidos» que no existen)
components/
  header.tsx          "use client": cabecera fija; menús de escritorio y móvil con <button> y scrollIntoView
  hero.tsx            "use client" solo para scrollIntoView: portada con foto, h1 y dos botones
  about.tsx           historia, foto del interior y tres tarjetas (Ubicación, Misión, Comunidad)
  gallery.tsx         "use client": 6 fotos y un visor hecho a mano (un div fijo)
  reviews.tsx         distintivo «4.8 en Google» y 4 reseñas copiadas de Google Maps
  contact.tsx         dirección, horarios, teléfono, mapa de Google (iframe) e información para visitantes
  footer.tsx          enlaces rápidos, redes sociales, contacto y copyright
  theme-provider.tsx  sin uso (next-themes)
  ui/                 50 componentes de shadcn/ui; se usan button, card y badge
hooks/                use-mobile.ts y use-toast.ts: sin uso y duplicados de components/ui
lib/utils.ts          cn() (clsx + tailwind-merge)
styles/globals.css    copia antigua de globals.css que no se importa en ningún sitio
public/
  foto-*.webp         8 fotos (75–165 KB, de 1020 a 1920 px de ancho)
  favicon/            iconos y site.webmanifest (los que usa layout.tsx)
  site.webmanifest, browserconfig.xml   huérfanos: apuntan a iconos que no existen
.github/dependabot.yml
components.json, next.config.mjs, postcss.config.mjs, tsconfig.json, README.md
```

### 2.3 Arquitectura y comportamiento

- **Renderizado.** Todo se genera en el build como HTML estático. Header, Hero y Gallery son componentes de cliente:
  - el menú móvil necesita estado;
  - la portada solo lo es para llamar a `scrollIntoView`;
  - la galería lo es por el estado del visor.
- **Navegación.** Se hace con `<button onClick>` y `scrollIntoView`, no con enlaces. Por eso:
  - la URL no cambia;
  - no se puede abrir una sección en otra pestaña;
  - sin JavaScript, los botones no hacen nada.

  El pie sí usa enlaces `#…`, y el ancla `#reseñas` (con ñ) funciona.
- **Imágenes.**
  - Son `<img>` normales con `images.unoptimized: true`: las fotos se sirven tal cual.
  - React 19 añade un `<link rel="preload">` en el `<head>` por cada `<img>` sin `loading="lazy"`, así que hoy se precargan las 8 fotos.
- **Integraciones externas:**
  - mapa de Google en un iframe (`loading="lazy"`, con `title`);
  - enlace a las reseñas en Google Maps (abre en otra pestaña con `rel="noopener noreferrer"`);
  - Facebook (un enlace «share» generado desde la app) e Instagram.

  No hay analítica, cookies, formularios, API ni variables de entorno.
- **Errores.** No hay lógica que pueda fallar en tiempo de ejecución. La 404 es la de Next por defecto, en inglés.
- **Seguridad.**
  - Superficie mínima: no hay entrada de usuario ni secretos.
  - Vercel añade HSTS. No hay más cabeceras de seguridad.
  - `next start` envía `X-Powered-By` (en producción Vercel no lo muestra).
- **Responsive.** No hay desbordamiento horizontal a 375, 768 ni 1280 px. El único detalle son los horarios, que se parten mal en el móvil (M36).

## 3. Revisión de la documentación Markdown

El único Markdown del repositorio es `README.md`. Los comentarios de `.github/dependabot.yml` y algunos del código funcionan también como documentación, así que se revisan aquí.

| Documento | Afirmación | Estado |
|---|---|---|
| `README.md` | «Noticias y eventos culturales» | **Falso.** La web no tiene noticias ni eventos. Se quita (PR-10) |
| `README.md` | «información sobre nuestras exposiciones, actividades…» | Exagerado: solo hay información general, galería, horarios y contacto. Se ajusta (PR-10) |
| `README.md` | Enlace a museoetnologico.es | Correcto: es el dominio principal desde el 16-12-2026 |
| `README.md` | — | Faltan instrucciones de desarrollo, las tecnologías, el despliegue y dónde se cambia el contenido. Se añaden (PR-10) |
| `dependabot.yml` | «Solo Next.js y React, que son los que traen los parches de seguridad del servidor» | Correcto. Al añadir ESLint (PR-03) se incluye también `eslint-config-next`, que debe ir en la misma versión que `next` |
| `dependabot.yml` | «Si algún día activas las actualizaciones de seguridad de Dependabot, quita este bloque "allow"» | Correcto y coherente: las alertas están desactivadas (M14) |
| `dependabot.yml` | «Sin saltos de versión mayor (pasar a Next 16 requiere revisar el código)» | Correcto: Next 16 elimina `next lint` y cambia la configuración. Queda como tarea futura (§11.4) |
| `components/reviews.tsx` | «Datos de ejemplo de reseñas de Google» | **Engañoso:** son reseñas reales copiadas de Google Maps. Se corrige (PR-03) |
| `app/globals.css` | «Custom color palette … warm browns and earth tones» | **Falso:** la paleta es la gris de shadcn. Se quita (PR-03) |
| `app/globals.css` | «optional: --font-sans, --font-serif…» | Describe justo lo que falta para que se apliquen las fuentes. Se resuelve (PR-01) |

No hay LICENSE, CONTRIBUTING ni CHANGELOG. Sin licencia, el código tiene «todos los derechos reservados» aunque el repositorio sea público. Es una decisión del propietario (§11.4).

## 4. Problemas encontrados

Prioridades:
- **P0:** la web no funciona o hay un riesgo grave.
- **P1:** importante.
- **P2:** recomendable.
- **P3:** opcional o lo decide el propietario.
- **Info:** solo informativo.

| ID | Prio. | Área | Problema y evidencia | Se resuelve en |
|---|---|---|---|---|
| M01 | P0 (resuelto) | Dominio | Certificado caducado del 15-09 al 16-12-2026 porque venció el dominio; la web daba error de certificado. Renovado el 16-12-2026, válido hasta el 16-03-2027 | Propietario: renovación automática (§11.2) |
| M02 | P3 | Despliegue | Falló el despliegue de producción de `84e5f58`, que solo cambiaba `dependabot.yml`. Siete minutos después, el de `8c69d20` fue bien. No hay acceso al log; es compatible con M05 | PR-01; el log lo revisa el propietario (§11.2) |
| M03 | P3 | Despliegue | `museo-etnologico-web.vercel.app` responde 404 DEPLOYMENT_NOT_FOUND (ese alias no está asignado) | Propietario |
| M04 | P1 | Build | `next.config.mjs` tiene `typescript.ignoreBuildErrors` y `eslint.ignoreDuringBuilds`: el build avisa «Skipping validation of types» y «Skipping linting». Hoy hay 0 errores, así que se pueden activar sin romper nada | PR-03 |
| M05 | P1 | Build | `next/font/google` falla a veces con `TypeError: Cannot read properties of null (reading '1')` en el cargador de fuentes de Next (`.../font/dist/google/loader.js`). Google devuelve a veces URLs `https://fonts.gstatic.com/l/font?kit=…` sin extensión, y el cargador espera `.woff2`. 5 fallos en 13 builds; sigue igual en 15.5.31 | PR-01 |
| M06 | P1 | Calidad | `pnpm lint` (`next lint`) muestra un aviso de obsoleto, abre un asistente interactivo y sale con 1. No hay configuración de ESLint | PR-03 |
| M07 | P2 | Código muerto | Clases que no existen: `hover-lift` (11 usos) y `animate-fade-in-up` (3), más dos `animationDelay` en línea que no animan nada | PR-03 |
| M08 | P2 | Código muerto | `components/theme-provider.tsx`; `hooks/` (copia de `components/ui/use-*`); `styles/globals.css` (no se importa); 46 componentes de `components/ui` sin uso | PR-02 |
| M09 | P2 | Mantenimiento | Comentarios engañosos (§3) | PR-01, PR-03 |
| M10 | P3 | Mantenimiento | `package.json` se llama «my-v0-project» | PR-10 |
| M11 | P1 | Seguridad | `pnpm audit`: 44 avisos (1 crítico, 34 altos, 9 moderados), 17 en producción. Origen: `tar` 7.4.3 (vía `@tailwindcss/oxide`), `postcss` 8.5.6 y 8.4.31, `nanoid` 3.3.11, `source-map-js` 1.2.1, `browserslist` (vía `autoprefixer`), `lodash` (vía `recharts`), `zod` 3.25.67… | PR-02 (quedan 4, §8.3) |
| M12 | P1 | Dependencias | 41 paquetes sin uso (§2.1): más superficie de ataque, más avisos y builds más lentos | PR-02 |
| M13 | P2 | Seguridad | Sin cabeceras de seguridad propias (solo HSTS, que pone Vercel). `next start` envía `X-Powered-By: Next.js` | PR-09 |
| M14 | P3 | Seguridad | Alertas de Dependabot desactivadas (la API responde 403 «disabled») | Superado (21-12-2026): alertas y actualizaciones de seguridad activadas |
| M15 | Info | Dependencias | `next` 15.5.31 se publicó el 15-12-2026. Lo propondrá Dependabot; este plan no lo toca | Hecho (21-12-2026): subido a 15.5.31, que es una versión de seguridad |
| M16 | P1 | Accesibilidad | Galería: las fotos son `div` con `onClick`, así que no se alcanzan con el teclado. El visor es un `div` fijo: sin `role="dialog"`, sin foco y con el botón de cerrar sin nombre. No se cierra con Escape ni pulsando fuera, y el fondo sigue desplazándose | PR-05 |
| M17 | P1 | Accesibilidad | El botón del menú móvil no tiene nombre ni estado: axe crítico «button-name» y sin `aria-expanded` | PR-04 |
| M18 | P2 | Accesibilidad y SEO | Dos `h1`: el nombre del museo en la cabecera y el título de la portada | PR-04 |
| M19 | P2 | Accesibilidad | `header` y `footer` están dentro de `main`, y la navegación no tiene nombre | PR-04 |
| M20 | P2 | Accesibilidad | Distintivo «4.8 en Google»: blanco sobre `#00a63e`, contraste 3,21:1 (el mínimo es 4,5:1). axe da «color-contrast» grave en todas las vistas | PR-07 |
| M21 | P2 | Accesibilidad | Las animaciones `bounce` y `pulse` del indicador de scroll siguen activas con «reducir movimiento» | PR-04 |
| M22 | P2 | Accesibilidad y UX | Navegación con botones y JavaScript en lugar de enlaces (§2.3) | PR-04 |
| M23 | P3 | Accesibilidad | Las estrellas no tienen texto alternativo: un lector de pantalla no anuncia la nota. Además, un `div` de avatar vacío deja un hueco a la izquierda del nombre | PR-07 |
| M24 | P3 | Contenido y accesibilidad | El `alt` de `foto-exterior.webp` dice «Herramientas agrícolas», pero la foto muestra maquinaria agrícola en el patio exterior | PR-05 (el `alt`); el pie de foto lo decide el propietario |
| M25 | P1 | Rendimiento | Se precargan las 8 fotos (931 KiB) en cualquier pantalla y la foto de portada no tiene prioridad. Lighthouse móvil: 82, LCP 4,9 s | PR-05, PR-06 |
| M26 | P2 | Diseño y rendimiento | Las fuentes Playfair Display y Source Sans 3 se descargan (66 KB) pero no se aplican. `@theme` no define `--font-sans` ni `--font-serif`, así que se ven `ui-serif`/`Georgia` y `system-ui` | PR-01 |
| M27 | P3 | Rendimiento | Fotos de hasta 1920 px se sirven igual a un móvil de 375 px. Lighthouse calcula 431 KiB de ahorro posible en el móvil después de PR-06 | Propietario (§11.4) |
| M28 | P1 | SEO | Sin `robots.txt`, `sitemap.xml`, URL canónica, Open Graph/Twitter ni datos estructurados. Además hay un `<meta name="generator" content="v0.app">` | PR-08 |
| M29 | P2 | SEO y UX | Página 404 de Next en inglés («This page could not be found») | PR-08 |
| M30 | P3 | Limpieza | `public/site.webmanifest` y `public/browserconfig.xml` están huérfanos (apuntan a iconos que no existen). `/favicon.ico` da 404 en la raíz, porque los iconos están en `/favicon/` | PR-02, PR-08 |
| M31 | P2 | Contenido | Dirección duplicada en contacto y en el pie: «CC-431, 14720 Almodóvar del Río, Córdoba / 14720 Almodóvar del Río / Córdoba, España» | PR-07 |
| M32 | P2 | UX | El teléfono es texto: no se puede pulsar para llamar | PR-07 |
| M33 | P2 | Contenido | «© 2025» fijo en el pie | PR-07 |
| M34 | P2 | Contenido | Párrafo vacío en la tarjeta «Ubicación», que deja un hueco | PR-07 |
| M35 | P2 | Diseño | Bandas blancas encima y debajo de cada foto de la galería, porque el `Card` de shadcn trae `py-6 gap-6` | PR-05 |
| M36 | P3 | Responsive | En el móvil, los horarios se parten mal: «Lunes -» en una línea y «Sábados:» en la siguiente | PR-07 |
| M37 | P3 | Contenido | Datos que debe confirmar el propietario (§11.3) | Propietario |
| M38 | P2 | Documentación | README con afirmaciones falsas y sin instrucciones (§3) | PR-10 |
| M39 | Resuelto | Dominio | Hasta el 16-12-2026 el dominio principal era `www` y el dominio sin www redirigía con 307. El propietario lo cambió: ahora el principal es `museoetnologico.es` y `www` redirige con 308 (comprobado). El plan usa esa URL | — |
| M40 | Info | Seguridad | Quedarán 4 avisos (2 altos, 2 moderados) de `postcss` 8.4.31, que `next` 15.5.x fija internamente. Solo se usa al compilar nuestro propio CSS. Desaparecen al pasar a Next 16, que usa la 8.5.x | Resuelto (21-12-2026): `next>postcss` forzado a 8.5.35 (§8.3) |

## 5. Mejoras propuestas y prioridades

Cada mejora agrupa problemas de §4. Los pasos exactos están en §7.

### P0 — Crítico

**P0-1 · Dominio y certificado (M01, M39). Resuelto el 16-12-2026.**
- **Problema:** el dominio venció y el certificado caducó; la web no se podía abrir sin un error.
- **Dónde:** registrador del dominio y Vercel → Settings → Domains.
- **Solución:** ya hecha por el propietario (dominio renovado, certificado nuevo, dominio sin www como principal). Falta activar la renovación automática del dominio y comprobar que el panel de Vercel muestra «Valid Configuration».
- **Beneficio:** evita que la web vuelva a caerse por lo mismo.
- **Riesgo:** ninguno.

### P1 — Importante

**P1-1 · Tipografías autoalojadas y aplicadas (M05, M26, M02; parte de M09) → PR-01**
- **Problema:** el build falla a veces por `next/font/google`, y las fuentes se descargan sin usarse.
- **Dónde:** `app/layout.tsx`, `app/globals.css`, `app/fonts/` (nuevo).
- **Motivo:** un build que falla al azar puede tumbar un despliegue (probablemente M02). Además, se pagan 66 KB por nada.
- **Solución:**
  - Cambiar a `next/font/local` con los mismos archivos de Google Fonts: subconjunto latino, fuentes variables, licencia OFL.
  - Asignarlas en Tailwind: `--font-sans` → Source Sans 3 y `--font-serif` → Playfair Display.
  - Si el propietario veta el cambio visual, se aplica la variante PR-01-B, que quita las fuentes y deja el aspecto actual (§7).
- **Beneficio:**
  - Build estable, sin depender de Google al compilar.
  - Las fuentes se sirven desde el propio dominio.
  - Se ve el diseño que el código pretendía: títulos en Playfair Display.
- **Riesgo:** cambio visible de tipografía (la altura de la página cambia un poco). La copia de prueba se revisó en capturas y se ve bien. Se revierte con el commit.

**P1-2 · Dependencias y código sin uso (M08, M11, M12; parte de M30) → PR-02**
- **Problema:** 41 paquetes y 46 componentes sin uso, código duplicado y 44 avisos de seguridad.
- **Dónde:** `package.json`, `pnpm-lock.yaml`, `components/ui/`, `components/theme-provider.tsx`, `hooks/`, `styles/`, `public/site.webmanifest`, `public/browserconfig.xml`.
- **Solución:**
  - Quitar todo eso.
  - Actualizar Tailwind y `@tailwindcss/postcss` de 4.1.11 a 4.1.18 (última 4.1.x, que elimina `tar` 7.4.3) y PostCSS a 8.5.35.
  - Refrescar las dependencias transitivas `nanoid` y `source-map-js`.
  - Se conservan `dialog.tsx` y `@radix-ui/react-dialog` para PR-05.
- **Beneficio:**
  - De 44 avisos a 4 (los de M40).
  - Paquetes de producción: de 203 a 87.
  - Menos ruido en Dependabot.
- **Riesgo:** bajo. La copia de prueba dio **0 píxeles distintos** en escritorio y móvil. Si algún día hace falta un componente, se vuelve a añadir con `pnpm dlx shadcn@latest add <nombre>`.

**P1-3 · El build vuelve a comprobar tipos y lint (M04, M06, M07; parte de M09) → PR-03**
- **Problema:** el build ignora los errores, `pnpm lint` no funciona y hay clases y comentarios muertos o engañosos.
- **Dónde:** `next.config.mjs`, `eslint.config.mjs` (nuevo), `package.json`, `.github/dependabot.yml`, `components/{about,contact,gallery,hero,reviews}.tsx`, `app/globals.css`.
- **Solución:**
  - Quitar los dos `ignore`.
  - Añadir ESLint 9 con la configuración de Next (`eslint.config.mjs` plano) y los scripts `lint` y `typecheck`.
  - Quitar el import sin uso (`Mail`), las clases inexistentes y los comentarios falsos.
  - Añadir `eslint-config-next` a Dependabot.
  - Se desactiva la regla `@next/next/no-img-element`, con una justificación en la configuración: las imágenes no se optimizan a propósito (`images.unoptimized`) y ya son `.webp`.
- **Beneficio:** un error de tipos o de lint para el despliegue antes de llegar a producción.
- **Riesgo:**
  - Bajo. Hoy hay 0 errores y 0 avisos tras PR-02; la copia de prueba dio 0 píxeles distintos.
  - ESLint añade unos 295 paquetes, solo de desarrollo: no llegan a la web.

**P1-4 · Estructura y navegación accesibles (M17, M18, M19, M21, M22) → PR-04**
- **Dónde:** `components/header.tsx`, `components/hero.tsx`, `app/page.tsx`, `app/globals.css`.
- **Solución:**
  - Menú con enlaces `<a href="#…">` y `<nav aria-label>`.
  - Botón móvil con `aria-label`, `aria-expanded` y `aria-controls`.
  - El nombre de la cabecera pasa de `h1` a `p`.
  - `Header` y `Footer` salen de `main`.
  - Los botones de la portada pasan a ser enlaces (`Button asChild`), y Hero deja de ser componente de cliente.
  - Indicador de scroll decorativo (`aria-hidden`) y animado solo con `motion-safe:`.
  - Desplazamiento suave por CSS, desactivado con «reducir movimiento».
- **Beneficio:**
  - axe deja de dar el error crítico.
  - Un solo `h1`.
  - Las secciones se pueden enlazar (la URL cambia a `/#galeria`), abrir en otra pestaña y usar sin JavaScript.
- **Riesgo:** bajo. El comportamiento al pulsar es el mismo. La cabecera fija tapa lo mismo que antes, porque las secciones tienen 80 px de margen interior y la cabecera mide 77 px.

**P1-5 · Galería accesible (M16, M24, M35) → PR-05**
- **Dónde:** `components/gallery.tsx`, `components/ui/dialog.tsx`.
- **Solución:**
  - Un `Dialog` de Radix (el de shadcn ya incluido) por foto.
  - Cada miniatura es un `<button>` con nombre («Ampliar imagen: …»).
  - Radix se ocupa de lo demás: rol de diálogo, foco dentro, Escape, clic fuera, bloqueo del fondo y foco de vuelta a la miniatura.
  - Botón «Cerrar» con nombre.
  - `alt` correcto para `foto-exterior.webp`.
  - Miniaturas con `loading="lazy"`.
  - `Card` con `py-0 gap-0`, para quitar las bandas blancas.
  - Fondo del visor al 80 % (como el actual) y texto «Cerrar» en español en `dialog.tsx`.
  - Alternativa descartada: `<dialog>` nativo. Pesa menos, pero exige más código propio y Radix ya está en el proyecto.
- **Beneficio:** la galería se puede usar con teclado y lector de pantalla, y queda más limpia a la vista.
- **Riesgo:**
  - +9 kB de JS.
  - Cambio visible pequeño: las fotos llegan al borde de la tarjeta.
  - El visor tiene la animación de entrada de shadcn (200 ms).

**P1-6 · Carga de imágenes (M25) → PR-06, más las miniaturas de PR-05**
- **Dónde:** `components/hero.tsx`, `components/about.tsx`.
- **Solución:** `fetchPriority="high"` en la foto de portada; `loading="lazy"` y `decoding="async"` en la foto del interior.
- **Beneficio:**
  - Solo se precarga la foto de portada, con prioridad alta.
  - En el móvil se descargan al abrir 4–5 fotos (≈530 KiB) en vez de 8 (931 KiB).
  - LCP móvil: de 4,9 s a 4,2 s.
- **Riesgo:** con una conexión muy lenta y desplazándose muy rápido, alguna foto puede aparecer con retraso. Chrome empieza a cargarlas bastante antes de que entren en pantalla.

**P1-7 · SEO básico (M28, M29; parte de M30) → PR-08**
- **Dónde:** `lib/site.ts`, `app/layout.tsx`, `app/page.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/not-found.tsx` (nuevos), `public/og-image.jpg`, `public/favicon.ico`.
- **Solución:**
  - `metadataBase` y URL canónica `https://museoetnologico.es`.
  - Open Graph y Twitter con una imagen de 1200×630 hecha a partir de la foto de portada.
  - `robots.txt`, `sitemap.xml` y 404 en español.
  - Datos estructurados `Museum` (schema.org) solo con datos que ya muestra la página.
  - `favicon.ico` también en la raíz.
  - Quitar `generator`.
  - No se añade `AggregateRating`: Google no admite valoraciones publicadas por el propio negocio.
- **Beneficio:** buscadores y redes muestran bien la web, con título, descripción, imagen, horarios y ubicación.
- **Riesgo:**
  - Los horarios aparecen también en los datos estructurados: si cambian, hay que cambiarlos en los dos sitios (queda en el README).
  - Si el dominio principal cambiara otra vez, basta con tocar `lib/site.ts`.

### P2 — Recomendable

**P2-1 · Contenido visible y contraste (M20, M23, M31, M32, M33, M34, M36) → PR-07**
- **Dónde:** `components/reviews.tsx`, `components/about.tsx`, `components/contact.tsx`, `components/footer.tsx`, `lib/site.ts` (nuevo).
- **Solución:**
  - Distintivo en `bg-green-700`: contraste ≥ 4,5:1, verificado con axe.
  - Estrellas con `role="img"` y `aria-label` («5 de 5 estrellas»).
  - Quitar el avatar vacío.
  - «Almodóvar del Río, Córdoba» en la tarjeta «Ubicación».
  - Dirección sin duplicar: «CC-431, 14720 Almodóvar del Río / Córdoba, España».
  - Horarios que no se parten mal.
  - Teléfono como enlace `tel:` con un único origen (`lib/site.ts`).
  - Año del pie automático.
- **Beneficio:** contraste AA, información más clara y teléfono pulsable en el móvil.
- **Riesgo:**
  - Son cambios de contenido visibles: el propietario puede vetar cualquiera (§11.1).
  - El año se calcula al compilar (la página es estática): cambia con el primer despliegue de cada año.

**P2-2 · Cabeceras de seguridad (M13) → PR-09**
- **Dónde:** `next.config.mjs`.
- **Solución:**
  - Cabeceras: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` y `Permissions-Policy` (sin cámara, micrófono ni geolocalización).
  - CSP básica: `frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'`.
  - `poweredByHeader: false`.
  - Alternativa descartada: una CSP estricta para los scripts. Exigiría nonces y renderizado dinámico, y la página es estática.
- **Beneficio:** protección contra clickjacking y contra el sniffing de tipos MIME, y menos información expuesta.
- **Riesgo:** la web no se podrá incrustar en un iframe de otro sitio. El mapa de Google sigue funcionando, porque es la web la que incrusta a Google, no al revés.

**P2-3 · Documentación (M38, M10) → PR-10**
- **Dónde:** `README.md`, `package.json`.
- **Solución:**
  - README corregido, con tecnologías, instrucciones de desarrollo, estructura, una guía de «dónde cambiar el contenido» y notas de mantenimiento.
  - Nombre del paquete: `museo-etnologico-web`.
- **Riesgo:** ninguno. El nombre del paquete no lo usa Vercel.

### P3 — Opcional o lo decide el propietario

Todo esto queda fuera de los PRs (detalle en §11):
- M02/M03: revisar el log del despliegue fallido y el alias `vercel.app`.
- M14: activar las alertas de Dependabot.
- M27: imágenes adaptables (variantes por tamaño o `next/image` con optimización).
- M37: datos de contenido por confirmar.
- Next 16 (resuelve M40).
- Licencia.

## 6. Archivos que será necesario modificar

| Archivo | PR | Cambio |
|---|---|---|
| `AUDIT_AND_IMPROVEMENT_PLAN.md` (nuevo) | 00, 11 | Este plan y, al final, los resultados |
| `app/fonts/` (nuevo): 2 `.woff2`, 2 licencias OFL y `README.md` | 01 | Fuentes autoalojadas |
| `app/layout.tsx` | 01, 08 | `next/font/local`; metadatos SEO |
| `app/globals.css` | 01, 03, 04 | Asignar las fuentes; quitar un comentario; desplazamiento suave |
| `components/ui/*` (46 archivos), `components/theme-provider.tsx`, `hooks/`, `styles/`, `public/site.webmanifest`, `public/browserconfig.xml` | 02 | Eliminar |
| `package.json`, `pnpm-lock.yaml` | 02, 03, 10 | Dependencias; ESLint y scripts; nombre |
| `next.config.mjs` | 03, 09 | Quitar los `ignore`; cabeceras |
| `eslint.config.mjs` (nuevo) | 03 | Configuración de ESLint 9 |
| `.github/dependabot.yml` | 03 | Añadir `eslint-config-next` |
| `components/hero.tsx` | 03, 04, 06 | Clases muertas; enlaces y `motion-safe`; `fetchPriority` |
| `components/about.tsx` | 03, 06, 07 | `hover-lift`; foto en lazy; párrafo vacío |
| `components/contact.tsx` | 03, 07 | `Mail` y `hover-lift`; dirección, horarios y teléfono |
| `components/gallery.tsx` | 03, 05 | `hover-lift`; reescritura con `Dialog` |
| `components/reviews.tsx` | 03, 07 | Comentario y `hover-lift`; distintivo, estrellas y avatar |
| `components/header.tsx` | 04 | Reescritura |
| `app/page.tsx` | 04, 08 | `Header` y `Footer` fuera de `main`; datos estructurados |
| `components/ui/dialog.tsx` | 05 | Fondo al 80 % y «Cerrar» |
| `lib/site.ts` (nuevo) | 07, 08 | Teléfono; URL del sitio |
| `components/footer.tsx` | 07 | Dirección, teléfono y año |
| `app/robots.ts`, `app/sitemap.ts`, `app/not-found.tsx`, `public/og-image.jpg`, `public/favicon.ico` (nuevos) | 08 | SEO |
| `README.md` | 10 | Reescritura |

No se tocan: `components.json`, `postcss.config.mjs`, `tsconfig.json`, `lib/utils.ts`, `components/ui/{button,card,badge}.tsx`, `public/favicon/*`, `public/foto-*.webp` ni `.gitignore`.

## 7. Orden de implementación: PRs con los pasos exactos

| PR | Rama (sale de la anterior) | Contenido | Prioridad | ¿Cambio visible? |
|---|---|---|---|---|
| 00 | `audit/00-plan` (desde `8c69d20`) | Este plan | — | No |
| 01 | `audit/01-tipografias` | Fuentes autoalojadas y aplicadas | P1 | **Sí** (tipografía) |
| 02 | `audit/02-dependencias` | Dependencias y código sin uso; Tailwind y PostCSS al día | P1 | No (0 píxeles) |
| 03 | `audit/03-calidad` | Tipos y lint en el build; ESLint 9; clases y comentarios | P1 | No (0 píxeles) |
| 04 | `audit/04-estructura-navegacion` | Enlaces, un `h1`, landmarks, menú móvil, movimiento reducido | P1 | No |
| 05 | `audit/05-galeria` | Galería y visor accesibles; tarjetas sin bandas | P1 | **Sí** (galería) |
| 06 | `audit/06-imagenes` | Prioridad y carga diferida de imágenes | P1 | No |
| 07 | `audit/07-contenido-visible` | Contraste, estrellas, dirección, horarios, teléfono, año | P2 | **Sí** (contenido) |
| 08 | `audit/08-seo` | Metadatos, imagen social, robots, sitemap, JSON-LD, 404 | P1 | Solo la página 404 |
| 09 | `audit/09-cabeceras` | Cabeceras de seguridad | P2 | No |
| 10 | `audit/10-docs` | README y nombre del paquete | P2 | No |
| 11 | `audit/11-estado-final` | Resultados en §13 de este plan | — | No |

### 7.0 Preparación (una sola vez)

```bash
export REPO=/home/user/museo-etnologico-web
export S=/tmp/claude-0/s/080380241734/scratchpad   # scratchpad de la sesión; si el sistema indica otro, usar ese
export TOOLS=$S/tools OUT=$S/verificacion
mkdir -p $OUT
cd $REPO
git status --short                          # debe salir vacío
git branch --show-current                   # audit/00-plan
git fetch origin main && git rev-parse --short origin/main   # 8c69d20; si no, PARAR y preguntar
git log --oneline -2                        # commit del plan encima de 8c69d20
git config user.name; git config user.email # Claude / noreply@anthropic.com
node -v; pnpm -v                            # v22.x / 10.x
ls $TOOLS/verificar.sh $TOOLS/lighthouse.sh $TOOLS/museo-audit.mjs $TOOLS/pixel-diff.mjs \
   $TOOLS/scan-espacios.mjs $TOOLS/recorte.mjs $TOOLS/node_modules/{axe-core,lighthouse,playwright}/package.json
```

Si falta alguna herramienta, se crea con §12, que incluye su código y su instalación.

Después se prepara la copia «antes»: un worktree de git fuera del repositorio que en cada PR apunta a la rama anterior.

```bash
git -C $REPO worktree add --detach $S/museo-antes audit/00-plan
```

### 7.1 Procedimiento común a todos los PRs

En cada PR, con `ANT` = rama anterior y `RAMA` = rama nueva:

```bash
git -C $REPO switch -c $RAMA $ANT
git -C $S/museo-antes checkout --detach $ANT
# … aplicar los cambios del PR (Edit/Write o los comandos indicados) …
cd $REPO
bash $TOOLS/verificar.sh $S/museo-antes $REPO prNN > $OUT/prNN.log 2>&1; echo "exit $?"
cat $OUT/prNN.log
pnpm lint && pnpm typecheck        # a partir de PR-03; ambos sin errores ni avisos
git add -A && git status --short   # deben salir exactamente los archivos del PR
git commit -q -F $OUT/msg-prNN.txt # mensaje del PR + líneas de atribución vigentes
```

`verificar.sh`:
1. Instala con `pnpm install --frozen-lockfile` y compila los dos lados.
2. Sirve los dos builds: «antes» en el puerto 4310 y «después» en el 4311.
3. Compara los resultados.
4. Para los servidores al terminar.

Su salida, sección por sección:

| Sección | Qué mirar |
|---|---|
| `== Build (después)` | Las líneas de `next build`: compilación, «Linting and checking validity of types» (o «Skipping…» antes de PR-03) y la tabla de rutas con el tamaño de `/` |
| `== Rutas (después)` | Código HTTP de `/`, `/robots.txt`, `/sitemap.xml`, `/no-existe`, `/og-image.jpg`, `/favicon.ico` y `/favicon/site.webmanifest` |
| `== Cabeceras de seguridad (después)` | Las cabeceras presentes y si aparece `X-Powered-By` |
| `== SEO (después)` y `== Página 404 (después)` | `title`, canónica, Open Graph, Twitter, `generator`, JSON-LD (sin mostrar el teléfono), robots, sitemap y la 404 |
| `== Auditoría en navegador` | Por escenario (`desktop` 1280, `tablet` 768, `mobile` 375, `no-js`, `reduced-motion`), antes y después: `axe` (infracciones; en `no-js` no se mide y sale 0), `err` (errores de consola), `fail` (peticiones fallidas sin contar Google), `h1`, `img` (fotos descargadas al cargar), `ovf` (desbordamiento horizontal en px), `anim` (animaciones activas) y `ocultos` (textos invisibles). Debajo, las infracciones de axe y los errores de consola de «después», y las comprobaciones de la galería y del menú móvil |
| `== Texto visible` | `diff` del texto visible de escritorio. Se ignoran las líneas en blanco: cambiar un `h1` o un `h3` por `p` o `span` solo cambia líneas en blanco |
| `== Espacios pegados` | Debe dar siempre `0 coincidencias` (palabras pegadas a un enlace o a un texto en línea) |
| `== Píxeles` | Capturas de página completa sin animaciones y con el mapa oculto. Da `píxeles distintos: N` si las alturas coinciden, o `alturas distintas` si no. Si hay diferencias, se guarda `pixeles/*-diferencias.png` con lo cambiado en rojo |

**Capturas.** Además de leer la salida, en cada PR hay que **mirar las capturas** con la herramienta de lectura de imágenes:
- `$OUT/prNN/{antes,despues}/{desktop,mobile}-full.png`;
- `mobile-menu-open.png`;
- `modal-open.png`.

Para ver una zona de cerca:

```bash
REPO=$REPO node $TOOLS/recorte.mjs $OUT/prNN/despues/mobile-full.png <y> <alto> $OUT/prNN/recorte.png
```

**Valores de partida.** Medidos en `8c69d20`; deberían ser los de la columna «antes» de PR-01:

```
desktop         {"axe":1,"err":0,"fail":0,"h1":2,"img":8,"ovf":0,"anim":2,"ocultos":0}
tablet          {"axe":1,"err":0,"fail":0,"h1":2,"img":8,"ovf":0,"anim":2,"ocultos":0}
mobile          {"axe":2,"err":0,"fail":0,"h1":2,"img":8,"ovf":0,"anim":2,"ocultos":0}
no-js           {"axe":0,"err":0,"fail":0,"h1":2,"img":8,"ovf":0,"anim":2,"ocultos":0}
reduced-motion  {"axe":1,"err":0,"fail":0,"h1":2,"img":8,"ovf":0,"anim":2,"ocultos":0}
```

Las infracciones de partida son:
- `serious color-contrast`, en el distintivo, en todas las vistas;
- `critical button-name`, en el botón del menú, solo en el móvil.

**Mensajes de commit.** Asunto y cuerpo como se indica en cada PR. Al final van las líneas de atribución que indique el sistema **en ese momento** (no copiar las de este documento).

---

### PR-01 · `audit/01-tipografias` (desde `audit/00-plan`)

**Objetivo:** M05 (el build falla a veces), M26 (fuentes sin aplicar) y parte de M09.

**Cambio visible:** títulos en Playfair Display y texto en Source Sans 3. Si el propietario vetó este cambio (§11.1), aplicar **PR-01-B**, al final de esta sección, en su lugar.

1. **Fuentes y licencias:**

   ```bash
   cd $REPO && mkdir -p app/fonts
   curl -fsSL -o app/fonts/playfair-display-latin-variable.woff2 \
     https://fonts.gstatic.com/s/playfairdisplay/v40/nuFiD-vYSZviVYUb_rj3ij__anPXDTzYgEM86xQ.woff2
   curl -fsSL -o app/fonts/source-sans-3-latin-variable.woff2 \
     https://fonts.gstatic.com/s/sourcesans3/v20/nwpStKy2OAdR1K-IwhWudF-R3w8aZejf5Hc.woff2
   curl -fsSL -o app/fonts/OFL-PlayfairDisplay.txt \
     https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/OFL.txt
   curl -fsSL -o app/fonts/OFL-SourceSans3.txt \
     https://raw.githubusercontent.com/google/fonts/main/ofl/sourcesans3/OFL.txt
   sha256sum app/fonts/*.woff2 && wc -c app/fonts/* && head -1 app/fonts/OFL-*.txt
   ```

   Resultado esperado (si los `sha256` no coinciden, **parar**):

   ```
   5d91eb5d522a03081946c44c8ca17c902230dfed5f0f9b5014262135d47b15b2  app/fonts/playfair-display-latin-variable.woff2   (38460 bytes)
   587435ca9d90732b8c1ce4958222c6ad3ade2b875500188e1d318efbcb61f4c5  app/fonts/source-sans-3-latin-variable.woff2      (28804 bytes)
   OFL-PlayfairDisplay.txt (≈4449 bytes): "Copyright 2017 The Playfair Display Project Authors (https://github.com/clauseggers/Playfair-Display), …"
   OFL-SourceSans3.txt     (≈4579 bytes): "Copyright 2010-2020 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'. …"
   ```

   Las licencias pueden variar unos bytes si Google edita el archivo. Basta con que contengan «SIL OPEN FONT LICENSE Version 1.1» y esa línea de copyright.

2. **Crear `app/fonts/README.md`:**

   ```markdown
   # Tipografías

   Fuentes autoalojadas que carga `app/layout.tsx` con `next/font/local`. Son las mismas que sirve
   Google Fonts (subconjunto latino, fuentes variables), copiadas aquí para que el build no dependa de la red.

   | Archivo | Familia | Pesos | Origen | Licencia |
   |---|---|---|---|---|
   | `playfair-display-latin-variable.woff2` | Playfair Display | 400–900 | Google Fonts (`playfairdisplay/v40`, subconjunto latin) | SIL Open Font License 1.1 (`OFL-PlayfairDisplay.txt`) |
   | `source-sans-3-latin-variable.woff2` | Source Sans 3 | 200–900 | Google Fonts (`sourcesans3/v20`, subconjunto latin) | SIL Open Font License 1.1 (`OFL-SourceSans3.txt`) |

   El subconjunto latino incluye las letras del español (á, é, í, ó, ú, ü, ñ, ¿, ¡) y el símbolo €.

   Para actualizarlas, abre en un navegador la hoja de estilos de Google Fonts (por ejemplo
   `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400..900&display=swap`),
   copia la URL `.woff2` del bloque `/* latin */` y sustituye el archivo.
   ```

3. **`app/layout.tsx`.** Sustituir el import:

   ```tsx
   import { Playfair_Display, Source_Sans_3 as Source_Sans_Pro } from "next/font/google"
   ```

   por:

   ```tsx
   import localFont from "next/font/local"
   ```

   Y sustituir los dos bloques `const playfair = Playfair_Display({…})` y `const sourceSans = Source_Sans_Pro({…})` por:

   ```tsx
   // Tipografías autoalojadas (subconjunto latino de Google Fonts, licencia OFL; ver app/fonts/README.md).
   // Se sirven desde el propio dominio y el build no depende de la red.
   const playfair = localFont({
     src: "./fonts/playfair-display-latin-variable.woff2",
     weight: "400 900",
     style: "normal",
     display: "swap",
     variable: "--font-playfair",
     adjustFontFallback: "Times New Roman",
   })

   const sourceSans = localFont({
     src: "./fonts/source-sans-3-latin-variable.woff2",
     weight: "200 900",
     style: "normal",
     display: "swap",
     variable: "--font-source-sans",
     adjustFontFallback: "Arial",
   })
   ```

   El resto del archivo no cambia: `<html lang="es" className={`${playfair.variable} ${sourceSans.variable}`}>` se queda igual.

4. **`app/globals.css`.** Dentro de `@theme inline {`, sustituir la línea:

   ```css
     /* optional: --font-sans, --font-serif, --font-mono if they are applied in the layout.tsx */
   ```

   por:

   ```css
     /* Tipografías cargadas con next/font en app/layout.tsx */
     --font-sans: var(--font-source-sans);
     --font-serif: var(--font-playfair);
   ```

5. **Verificación:**
   - `verificar.sh … pr01`. El build de «antes» puede reintentarse por M05; el de «después» debe salir a la primera.
   - `ls .next/static/media/*.woff2 | wc -l` → `2`.
   - El build es estable:

     ```bash
     for i in 1 2 3; do rm -rf .next && pnpm build > /dev/null 2>&1 && echo "build $i ok" || echo "build $i FALLA"; done
     ```

     Esperado: `build 1 ok`, `build 2 ok`, `build 3 ok`.
   - En `$OUT/pr01/despues/summary.json`:
     - `desktop.fonts` → `h1`/`h2`: `playfair, "playfair Fallback"`; `body`/`p`: `sourceSans, "sourceSans Fallback"`.
     - `desktop.fontFaces` incluye `playfair 400 900 loaded` y `sourceSans 200 900 loaded`.
     - Antes eran `ui-serif, Georgia…` y `ui-sans-serif, system-ui…`, con las fuentes `unloaded`.
   - Texto: sin cambios. Espacios: 0. axe: igual que antes.
   - Píxeles: `alturas distintas` (esperado, cambian las fuentes).
   - En las capturas:
     - títulos en una serif de alto contraste (Playfair) y texto en una sans (Source Sans);
     - nada cortado ni solapado en portada, galería, reseñas, contacto ni pie;
     - las tildes, la ñ y el € se ven bien.
   - Archivos del commit: `app/fonts/` (5 archivos), `app/layout.tsx` y `app/globals.css`.

6. **Commit:**

   ```
   Tipografías autoalojadas: build sin depender de Google Fonts y fuentes aplicadas

   - next/font/google fallaba de forma intermitente al compilar: Google devuelve a veces
     URLs /l/font?kit=… sin extensión y el cargador de Next no las reconoce. Se cambia a
     next/font/local con los mismos archivos (subconjunto latino, fuentes variables, OFL).
   - Tailwind no tenía asignadas las variables de las fuentes, así que se descargaban sin
     usarse. Ahora font-sans es Source Sans 3 y font-serif es Playfair Display.
   - Cambio visible: títulos en Playfair Display y texto en Source Sans 3.
   ```

**PR-01-B (solo si el propietario veta la tipografía).** Misma rama, en lugar de los pasos 1–4:
- No se crea `app/fonts/`.
- En `app/layout.tsx`:
  - borrar el import de `next/font/google` y los dos `const` de fuentes;
  - cambiar `<html lang="es" className={`${playfair.variable} ${sourceSans.variable}`}>` por `<html lang="es">`.
- En `app/globals.css`, cambiar la línea `/* optional: … */` por `/* Tipografías del sistema (font-sans y font-serif por defecto de Tailwind) */`.

Resultado esperado:
- **0 píxeles distintos**: hoy las fuentes no se aplican;
- ningún `.woff2` en `.next/static/media`;
- el mismo bucle de 3 builds, todo `ok`.

Commit:

```
Quita next/font: el build no depende de Google Fonts y el aspecto no cambia

- next/font/google fallaba de forma intermitente al compilar y las fuentes descargadas no se
  aplicaban (Tailwind no tenía asignadas sus variables). Se quitan: misma apariencia, 66 KB
  menos y build estable.
```

---

### PR-02 · `audit/02-dependencias` (desde `audit/01-tipografias`)

**Objetivo:** M08, M11, M12 y parte de M30. **Sin cambios visibles.**

1. **Borrar archivos sin uso:**

   ```bash
   cd $REPO
   git rm -q components/theme-provider.tsx public/site.webmanifest public/browserconfig.xml
   git rm -rq hooks styles
   (cd components/ui && git rm -q accordion.tsx alert-dialog.tsx alert.tsx aspect-ratio.tsx avatar.tsx \
     breadcrumb.tsx calendar.tsx carousel.tsx chart.tsx checkbox.tsx collapsible.tsx command.tsx \
     context-menu.tsx drawer.tsx dropdown-menu.tsx form.tsx hover-card.tsx input-otp.tsx input.tsx \
     label.tsx menubar.tsx navigation-menu.tsx pagination.tsx popover.tsx progress.tsx radio-group.tsx \
     resizable.tsx scroll-area.tsx select.tsx separator.tsx sheet.tsx sidebar.tsx skeleton.tsx \
     slider.tsx sonner.tsx switch.tsx table.tsx tabs.tsx textarea.tsx toast.tsx toaster.tsx \
     toggle-group.tsx toggle.tsx tooltip.tsx use-mobile.tsx use-toast.ts)
   ls components/ui                                            # badge.tsx button.tsx card.tsx dialog.tsx
   grep -rhoE "@/components/ui/[a-z-]+" app components | sort -u   # solo badge, button, card
   grep -rnE "@/hooks|theme-provider|styles/globals|browserconfig|\"/site\.webmanifest" app components lib   # vacío
   ```

   El `site.webmanifest` que usa la web es `public/favicon/site.webmanifest`, y **no se toca**.

2. **Quitar los 41 paquetes sin uso:**

   ```bash
   pnpm remove @hookform/resolvers @radix-ui/react-accordion @radix-ui/react-alert-dialog \
     @radix-ui/react-aspect-ratio @radix-ui/react-avatar @radix-ui/react-checkbox \
     @radix-ui/react-collapsible @radix-ui/react-context-menu @radix-ui/react-dropdown-menu \
     @radix-ui/react-hover-card @radix-ui/react-label @radix-ui/react-menubar \
     @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress \
     @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-select \
     @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-switch @radix-ui/react-tabs \
     @radix-ui/react-toast @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip \
     autoprefixer cmdk date-fns embla-carousel-react geist input-otp next-themes react-day-picker \
     react-hook-form react-resizable-panels recharts sonner tailwindcss-animate vaul zod
   ```

3. **Actualizar Tailwind y PostCSS y refrescar dos dependencias transitivas:**

   ```bash
   pnpm add -D @tailwindcss/postcss@4.1.18 tailwindcss@4.1.18 postcss@8.5.35
   pnpm update nanoid source-map-js
   ```

   Se elige 4.1.18, la última de la serie 4.1, en vez de la 4.3.x: así se queda en la misma versión menor que hoy (4.1.11), con el mínimo riesgo visual. Quita `tar` 7.4.3.

4. **Comprobar `package.json`.** Debe quedar exactamente así (pnpm puede escribir `^` delante de las versiones de `add`):

   ```json
   "dependencies": {
     "@radix-ui/react-dialog": "1.1.4",
     "@radix-ui/react-slot": "1.1.1",
     "class-variance-authority": "^0.7.1",
     "clsx": "^2.1.1",
     "lucide-react": "^0.454.0",
     "next": "15.5.29",
     "react": "^19.3.1",
     "react-dom": "^19.3.1",
     "tailwind-merge": "^2.5.5"
   },
   "devDependencies": {
     "@tailwindcss/postcss": "^4.1.18",
     "@types/node": "^22",
     "@types/react": "^19",
     "@types/react-dom": "^19",
     "postcss": "^8.5.35",
     "tailwindcss": "^4.1.18",
     "tw-animate-css": "1.3.3",
     "typescript": "^5"
   }
   ```

5. **Verificación:**
   - Lockfile:

     ```bash
     grep -E "^  (nanoid|source-map-js|tar|tailwindcss|postcss)@" pnpm-lock.yaml | sort -u
     ```

     Esperado: `nanoid@3.3.20` o posterior 3.3.x, `postcss@8.4.31` (el de `next`), `postcss@8.5.35`, `source-map-js@1.3.0` o posterior, `tailwindcss@4.1.18` y **ningún `tar@`**.
   - `pnpm audit` → `4 vulnerabilities found` (2 high, 2 moderate), todas con `Paths: .>next>postcss`. Cualquier otra, **parar**.
   - `verificar.sh … pr02`:
     - **píxeles distintos: 0** en escritorio y móvil;
     - texto sin cambios;
     - axe, `h1`, `img` y `anim` iguales que antes;
     - el build no muestra avisos nuevos.

     Si los píxeles no dan 0, abrir `pixeles/*-diferencias.png`:
     - si las diferencias no se aprecian a simple vista (suavizado de bordes), anotarlo y seguir;
     - si se aprecian, **parar**.
   - Archivos del commit: los borrados, `package.json` y `pnpm-lock.yaml`.

6. **Commit:**

   ```
   Limpieza: 41 dependencias y 46 componentes sin uso, y Tailwind/PostCSS al día

   - Se eliminan los componentes de shadcn/ui que no se usan (se conservan button, card, badge
     y dialog), theme-provider, hooks/ y styles/ (duplicados sin uso) y dos archivos huérfanos
     de public/ que apuntaban a iconos inexistentes.
   - Se quitan 41 paquetes sin uso.
   - Tailwind y @tailwindcss/postcss 4.1.11 → 4.1.18 (desaparece tar 7.4.3), PostCSS 8.5.35 y
     nanoid y source-map-js al día.
   - pnpm audit: de 44 avisos a 4 (los de postcss 8.4.31 que fija next 15.5.x, solo en el build).
   - Sin cambios visibles (0 píxeles distintos).
   ```

---

### PR-03 · `audit/03-calidad` (desde `audit/02-dependencias`)

**Objetivo:** M04, M06, M07 y M09. **Sin cambios visibles.**

1. **`next.config.mjs`.** Contenido completo:

   ```js
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     images: {
       unoptimized: true,
     },
   }

   export default nextConfig
   ```

2. **ESLint 9 con la configuración de Next:**

   ```bash
   pnpm add -D eslint@^9 eslint-config-next@15.5.29 @eslint/eslintrc@^3
   ```

   Esperado: `eslint` 9.39.x, `eslint-config-next` 15.5.29 (la misma versión que `next`) y `@eslint/eslintrc` 3.3.x. No instalar ESLint 10: `eslint-config-next` 15 está hecho para la 9.

3. **Crear `eslint.config.mjs`:**

   ```js
   import { dirname } from "path";
   import { fileURLToPath } from "url";
   import { FlatCompat } from "@eslint/eslintrc";

   const __filename = fileURLToPath(import.meta.url);
   const __dirname = dirname(__filename);

   const compat = new FlatCompat({
     baseDirectory: __dirname,
   });

   const eslintConfig = [
     ...compat.extends("next/core-web-vitals", "next/typescript"),
     {
       ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts"],
     },
     {
       rules: {
         // Las fotos de public/ ya son .webp optimizadas y next.config.mjs desactiva
         // la optimización de imágenes (images.unoptimized), así que se usa <img>.
         "@next/next/no-img-element": "off",
       },
     },
   ];

   export default eslintConfig;
   ```

4. **Scripts de `package.json`.** Deben quedar así:

   ```json
   "scripts": {
     "build": "next build",
     "dev": "next dev",
     "lint": "eslint .",
     "start": "next start",
     "typecheck": "tsc --noEmit"
   },
   ```

5. **Import sin uso.** En `components/contact.tsx`, cambiar `import { MapPin, Phone, Mail, Clock } from "lucide-react"` por `import { MapPin, Phone, Clock } from "lucide-react"`.

6. **Clases inexistentes (11 `hover-lift`, 3 `animate-fade-in-up` y 2 `animationDelay`):**

   ```bash
   sed -i 's/<div className="hover-lift">/<div>/; s/<Card className="hover-lift">/<Card>/' components/about.tsx components/contact.tsx
   sed -i 's/ hover-lift cursor-pointer group"/ cursor-pointer group"/' components/gallery.tsx
   sed -i 's/className="hover-lift overflow-hidden"/className="overflow-hidden"/' components/reviews.tsx
   ```

   En `components/hero.tsx`:
   - en el `h1`, quitar ` animate-fade-in-up` de su `className`;
   - sustituir

     ```tsx
             <p
               className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90 animate-fade-in-up"
               style={{ animationDelay: "0.2s" }}
             >
     ```

     por `        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">`;
   - sustituir

     ```tsx
             <div
               className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
               style={{ animationDelay: "0.4s" }}
             >
     ```

     por `        <div className="flex flex-col sm:flex-row gap-4 justify-center">`.

   Comprobación: `grep -rn "hover-lift\|animate-fade-in-up\|animationDelay" app components` → vacío.

7. **Comentarios:**
   - En `components/reviews.tsx`, cambiar `// Datos de ejemplo de reseñas de Google` por `// Reseñas publicadas en Google Maps (copiadas a mano; revisar de vez en cuando)`.
   - En `app/globals.css`, borrar la línea `  /* Custom color palette for the museum with warm browns and earth tones */`.

8. **`.github/dependabot.yml`.** Tres cambios:
   - Sustituir la línea `    # Solo Next.js y React, que son los que traen los parches de seguridad del servidor.` por:

     ```yaml
         # Solo Next.js y React, que son los que traen los parches de seguridad del servidor,
         # y eslint-config-next, que debe ir siempre en la misma versión que next.
     ```

   - Debajo de `      - dependency-name: "react-dom"`, añadir `      - dependency-name: "eslint-config-next"`.
   - Debajo de `          - "react-dom"` (en `groups`), añadir `          - "eslint-config-next"`.

9. **Verificación:**
   - `pnpm lint` → sin salida de ESLint y exit 0.
   - `pnpm typecheck` → exit 0.
   - En `verificar.sh … pr03`:
     - el build muestra `Linting and checking validity of types` y **no** `Skipping`;
     - **píxeles distintos: 0**;
     - texto sin cambios;
     - axe igual que antes.
   - Archivos del commit: `next.config.mjs`, `eslint.config.mjs`, `package.json`, `pnpm-lock.yaml`, `.github/dependabot.yml`, `app/globals.css` y `components/{about,contact,gallery,hero,reviews}.tsx`.

10. **Commit:**

    ```
    Calidad: el build vuelve a comprobar tipos y lint, ESLint 9 y limpieza de clases y comentarios

    - next.config.mjs ya no ignora los errores de TypeScript ni de ESLint (hoy hay 0).
    - ESLint 9 con la configuración de Next (eslint.config.mjs). `pnpm lint` usa eslint en vez de
      `next lint` (obsoleto) y se añade `pnpm typecheck`. Se desactiva no-img-element con su motivo:
      las fotos ya son .webp y la optimización de imágenes está desactivada a propósito.
    - Fuera el import sin uso, las clases que no existen (hover-lift, animate-fade-in-up) y los
      comentarios que no describen el código.
    - Dependabot: eslint-config-next se actualiza junto a next.
    - Sin cambios visibles (0 píxeles distintos).
    ```

---

### PR-04 · `audit/04-estructura-navegacion` (desde `audit/03-calidad`)

**Objetivo:** M17, M18, M19, M21 y M22. **Sin cambios visibles.**

1. **`app/page.tsx`.** Contenido completo:

   ```tsx
   import { Header } from "@/components/header"
   import { Hero } from "@/components/hero"
   import { About } from "@/components/about"
   import { Gallery } from "@/components/gallery"
   import { Reviews } from "@/components/reviews"
   import { Contact } from "@/components/contact"
   import { Footer } from "@/components/footer"

   export default function HomePage() {
     return (
       <>
         <Header />
         <main className="min-h-screen">
           <Hero />
           <About />
           <Gallery />
           <Reviews />
           <Contact />
         </main>
         <Footer />
       </>
     )
   }
   ```

2. **`components/header.tsx`.** Contenido completo:

   ```tsx
   "use client"

   import { useState } from "react"
   import { Button } from "@/components/ui/button"
   import { Menu, X } from "lucide-react"

   const navItems = [
     { href: "#inicio", label: "Inicio" },
     { href: "#sobre-nosotros", label: "Sobre Nosotros" },
     { href: "#galeria", label: "Galería" },
     { href: "#reseñas", label: "Reseñas" },
     { href: "#contacto", label: "Contacto" },
   ]

   export function Header() {
     const [isMenuOpen, setIsMenuOpen] = useState(false)

     return (
       <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
         <div className="container mx-auto px-4 py-4">
           <div className="flex items-center justify-between">
             <div className="flex items-center space-x-2">
               <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center" aria-hidden="true">
                 <span className="text-primary-foreground font-serif font-bold text-lg">M</span>
               </div>
               <div>
                 <p className="font-serif font-bold text-lg text-primary">Museo Etnológico</p>
                 <p className="text-xs text-muted-foreground">Almodóvar del Río</p>
               </div>
             </div>

             {/* Desktop Navigation */}
             <nav aria-label="Navegación principal" className="hidden md:flex items-center space-x-8">
               {navItems.map((item) => (
                 <a key={item.href} href={item.href} className="text-foreground hover:text-primary transition-colors">
                   {item.label}
                 </a>
               ))}
             </nav>

             {/* Mobile Menu Button */}
             <Button
               variant="ghost"
               size="icon"
               className="md:hidden"
               aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
               aria-expanded={isMenuOpen}
               aria-controls="menu-movil"
               onClick={() => setIsMenuOpen(!isMenuOpen)}
             >
               {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
             </Button>
           </div>

           {/* Mobile Navigation */}
           {isMenuOpen && (
             <nav id="menu-movil" aria-label="Navegación principal" className="md:hidden mt-4 pb-4 border-t border-border pt-4">
               <div className="flex flex-col space-y-4">
                 {navItems.map((item) => (
                   <a
                     key={item.href}
                     href={item.href}
                     onClick={() => setIsMenuOpen(false)}
                     className="text-left text-foreground hover:text-primary transition-colors"
                   >
                     {item.label}
                   </a>
                 ))}
               </div>
             </nav>
           )}
         </div>
       </header>
     )
   }
   ```

3. **`components/hero.tsx`.** Contenido completo, ya sin `"use client"` ni `scrollToSection`:

   ```tsx
   import { Button } from "@/components/ui/button"
   import { ArrowRight } from "lucide-react"

   export function Hero() {
     return (
       <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
         {/* Background Image */}
         <div className="absolute inset-0 z-0">
           <img
             src="/foto-entrada-header.webp"
             alt="Museo Etnológico de Almodóvar del Río"
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-black/40"></div>
         </div>

         {/* Content */}
         <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
           <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
             Descubre la Historia Viva de Almodóvar del Río
           </h1>
           <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
             Explora nuestras colecciones etnológicas y sumérgete en la cultura local que ha definido nuestra región
             durante siglos.
           </p>
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
               <a href="#contacto">
                 Visítanos
                 <ArrowRight className="ml-2 h-5 w-5" />
               </a>
             </Button>
             <Button
               asChild
               size="lg"
               variant="outline"
               className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
             >
               <a href="#galeria">Ver Galería</a>
             </Button>
           </div>
         </div>

         {/* Scroll Indicator (decorativo) */}
         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 motion-safe:animate-bounce" aria-hidden="true">
           <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
             <div className="w-1 h-3 bg-white rounded-full mt-2 motion-safe:animate-pulse"></div>
           </div>
         </div>
       </section>
     )
   }
   ```

   Antes de sustituirlo, comprobar que los textos (título, párrafo y botones) son idénticos a los del archivo actual. Si alguno no coincide, **parar**: este plan no cambia textos.

4. **`app/globals.css`.** Al final de `@layer base {`, sustituir:

   ```css
     body {
       @apply bg-background text-foreground;
     }
   }
   ```

   por:

   ```css
     body {
       @apply bg-background text-foreground;
     }
     html {
       scroll-behavior: smooth;
     }
     @media (prefers-reduced-motion: reduce) {
       html {
         scroll-behavior: auto;
       }
     }
   }
   ```

5. **Verificación** (`verificar.sh … pr04`):
   - `h1`: 1 en todos los escenarios.
   - axe: 1 infracción en escritorio, tableta, móvil y movimiento reducido. Solo queda `color-contrast` del distintivo, que se corrige en PR-07; desaparece `button-name`.
   - `anim`: 0 en `reduced-motion`; 2 en el resto.
   - Menú móvil: `{"name":"Abrir menú","expanded":"false","controls":"menu-movil",…}` → `{"name":"Cerrar menú","expanded":"true","controlsExists":true}`.
   - En `despues/summary.json`:
     - `desktop.landmarks` muestra `header … parent=-` y `footer … parent=-`, y `nav[aria-label=Navegación principal]`;
     - `interactions.tabStops` empieza por los enlaces `a[#inicio] "Inicio"`, `a[#sobre-nosotros]`, `a[#galeria]`, `a[#reseñas]`, `a[#contacto]`, `a[#contacto] "Visítanos"` y `a[#galeria] "Ver Galería"`;
     - `interactions.anchorResenas.top` cerca de 0.
   - Texto sin cambios. Espacios: 0.
   - Píxeles: 0, o una diferencia imperceptible (revisar `pixeles/*-diferencias.png`). Las alturas deben coincidir.
   - Archivos del commit: `app/page.tsx`, `app/globals.css`, `components/header.tsx` y `components/hero.tsx`.

6. **Commit:**

   ```
   Estructura y navegación accesibles: enlaces reales, un solo h1, menú móvil con nombre y movimiento reducido

   - Menú y botones de la portada como enlaces a las secciones (#inicio, #galeria…): funcionan
     sin JavaScript, cambian la URL y se pueden abrir en otra pestaña. La portada deja de ser
     componente de cliente.
   - El nombre del museo en la cabecera pasa de h1 a párrafo (queda un único h1), la cabecera y
     el pie salen de <main> y la navegación tiene nombre.
   - Botón del menú móvil con nombre ("Abrir menú"/"Cerrar menú"), aria-expanded y aria-controls.
   - El indicador de scroll es decorativo (aria-hidden) y solo se anima si no se ha pedido
     reducir el movimiento; el desplazamiento suave también respeta esa preferencia.
   - Sin cambios visibles.
   ```

---

### PR-05 · `audit/05-galeria` (desde `audit/04-estructura-navegacion`)

**Objetivo:** M16, M24 y M35, y parte de M25 (miniaturas en diferido).

**Cambio visible:** las fotos llegan al borde de la tarjeta, sin bandas blancas. El visor se ve parecido al actual.

1. **Comprobación previa.** `grep -n "showCloseButton" components/ui/dialog.tsx` debe mostrar la prop en `DialogContent`. Si no aparece, **parar**: el plan cuenta con la versión actual del componente de shadcn.

2. **`components/gallery.tsx`.** Contenido completo. El archivo usa tabuladores; se mantienen.

   ```tsx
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
   		<section id="galeria" className="py-20">
   			<div className="container mx-auto px-4">
   				<div className="text-center mb-16">
   					<h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
   						Galería
   					</h2>
   					<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
   						Descubre nuestra colección de objetos etnológicos que cuentan la
   						historia de Almodóvar del Río
   					</p>
   				</div>

   				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
   					{galleryImages.map((image) => (
   						<Card key={image.id} className="overflow-hidden group py-0 gap-0">
   							{/* Un diálogo por imagen: Radix gestiona el foco (entra, queda atrapado y vuelve al botón), Escape y clic fuera */}
   							<Dialog>
   								<DialogTrigger asChild>
   									<button
   										type="button"
   										aria-label={`Ampliar imagen: ${image.title}`}
   										className="relative block w-full cursor-pointer text-left outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring"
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
   									className="sm:max-w-4xl border-none bg-transparent p-0 shadow-none text-white"
   								>
   									<div className="relative">
   										<DialogClose
   											className="absolute -top-12 right-0 inline-flex size-9 items-center justify-center rounded-md text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/70"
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
   ```

   Antes de sustituirlo, comprobar que los `src` y los `title` de `galleryImages` son idénticos a los actuales. El único `alt` que cambia es el de la foto 2 (`foto-exterior.webp`): «Herramientas agrícolas» pasa a «Maquinaria agrícola antigua en el patio exterior del museo». Si algo más no coincide, **parar**.

3. **`components/ui/dialog.tsx`.** Dos cambios:
   - En la clase del `DialogPrimitive.Overlay`, `fixed inset-0 z-50 bg-black/50` pasa a `fixed inset-0 z-50 bg-black/80`. Es la misma oscuridad que el visor actual.
   - `<span className="sr-only">Close</span>` pasa a `<span className="sr-only">Cerrar</span>`.

4. **Verificación** (`verificar.sh … pr05`):
   - Galería: `abierta con teclado (Enter)`, `modal {"role":"dialog",…,"active":"button Cerrar","closeName":"Cerrar","bodyOverflow":"hidden"}`, `tras Escape abierto: false`, `foco tras cerrar: button Ampliar imagen: Colección de Motos` y `tras clic fuera abierto: false`.
   - `interactions.galleryFocusable` en `despues/summary.json`: 6 entradas `button … name=Ampliar imagen: …`.
   - axe: igual que en PR-04 (solo el contraste del distintivo). En `axeIncomplete` puede aparecer `aria-valid-attr-value`: es el `aria-controls` de Radix, que apunta a un diálogo que aún no existe. Es esperado y no es una infracción.
   - `img` en el móvil: menos de 8, porque las miniaturas ya se cargan en diferido. En escritorio pueden seguir siendo 8: Chrome carga antes de tiempo las imágenes diferidas que están cerca.
   - Texto sin cambios: los pies de foto son los mismos; solo pasan de `h3` a `span`, porque dentro de un botón no puede haber títulos. Espacios: 0.
   - Píxeles: `alturas distintas`, porque la página es más corta. Cada fila de la galería pierde las dos bandas de 24 px.
   - En las capturas (`despues/desktop-full.png` y `mobile-full.png`):
     - las fotos llenan la tarjeta y tienen las esquinas redondeadas;
     - el pie de foto va sobre el degradado inferior.
   - En `modal-open.png`: fondo oscuro, la foto centrada, la «X» encima a la derecha y el título sobre la parte baja de la foto.
   - En el build: `/` sube unos 9–10 kB de First Load JS (≈123 kB).
   - Archivos del commit: `components/gallery.tsx` y `components/ui/dialog.tsx`.

5. **Commit:**

   ```
   Galería accesible: un diálogo por foto con teclado, foco y Escape, y tarjetas sin bandas blancas

   - Cada miniatura es un botón con nombre ("Ampliar imagen: …") que abre un Dialog de Radix
     (el componente de shadcn que ya estaba): rol de diálogo, foco dentro y de vuelta a la
     miniatura al cerrar, Escape, clic fuera, fondo bloqueado y botón "Cerrar" con nombre.
   - La galería deja de ser componente de cliente y las miniaturas se cargan en diferido.
   - Texto alternativo correcto para la foto del patio exterior.
   - Las tarjetas ya no tienen el relleno de Card (bandas blancas encima y debajo de la foto).
   - dialog.tsx: fondo al 80 % (como el visor anterior) y "Cerrar" en español.
   ```

---

### PR-06 · `audit/06-imagenes` (desde `audit/05-galeria`)

**Objetivo:** M25. **Sin cambios visibles.**

1. **`components/hero.tsx`.** En el `<img>` de la portada, añadir `fetchPriority="high"` debajo de `alt="Museo Etnológico de Almodóvar del Río"`.
2. **`components/about.tsx`.** En el `<img>` de `/foto-interior.webp`, añadir debajo de `alt="Interior del museo"`:

   ```tsx
                 loading="lazy"
                 decoding="async"
   ```

3. **Verificación:**
   - `grep -oE '<link rel="preload" as="image"[^>]*>' .next/server/app/index.html` debe dar una única línea: `<link rel="preload" as="image" href="/foto-entrada-header.webp" fetchPriority="high"/>`. Antes de PR-05 eran 8.
   - En `verificar.sh … pr06`:
     - `img` en el móvil: 4–5 (en `8c69d20` eran 8); en escritorio, 8.
     - Texto sin cambios.
     - **Píxeles distintos: 0**: la herramienta fuerza la carga de todas las imágenes antes de capturar.
   - Opcional: `verificar.sh … pr06 --lighthouse`. LCP móvil ≈4,2 s.
   - Archivos del commit: `components/hero.tsx` y `components/about.tsx`.

4. **Commit:**

   ```
   Imágenes: prioridad alta para la foto de portada y carga diferida de la del interior

   - React 19 precargaba en el <head> todas las fotos sin loading="lazy". Ahora solo se
     precarga la de portada, con fetchPriority="high", y la del interior se carga en diferido.
   - En el móvil se descargan al abrir 4–5 fotos (≈530 KiB) en lugar de 8 (931 KiB).
   - Sin cambios visibles.
   ```

---

### PR-07 · `audit/07-contenido-visible` (desde `audit/06-imagenes`)

**Objetivo:** M20, M23, M31, M32, M33, M34 y M36.

**Cambios visibles:** los de §11.1. Si el propietario vetó alguno, se omite ese punto y se ajusta el mensaje del commit.

1. **Crear `lib/site.ts` con el teléfono.** Se toma de `components/contact.tsx` sin escribirlo a mano. No mostrar las variables en pantalla ni copiarlas a ningún documento.

   ```bash
   cd $REPO
   TEL_VISIBLE=$(grep -oE '\+34( [0-9]{2,3})+' components/contact.tsx | head -1)
   TEL_E164=$(printf '%s' "$TEL_VISIBLE" | tr -d ' ')
   [ ${#TEL_E164} = 12 ] && echo "formato correcto" || echo "PARAR: formato inesperado"
   printf '%s\n' \
     '// Datos del sitio que se usan en varios sitios (componentes, metadatos y datos estructurados).' \
     '' \
     '// Teléfono del museo: como se muestra en la página y en formato internacional (enlaces tel: y schema.org).' \
     'export const telefono = {' \
     "  visible: \"$TEL_VISIBLE\"," \
     "  e164: \"$TEL_E164\"," \
     '}' > lib/site.ts
   # Muestra el archivo con las cifras del teléfono tapadas
   node -e 'const s = require("fs").readFileSync("lib/site.ts", "utf8"); process.stdout.write(s.replace(/"\+34[\d ]+"/g, (m) => m.replace(/\d/g, "#")))'
   ```

   Debe salir exactamente esto (comprobado contra el `contact.tsx` de `8c69d20`):

   ```ts
   // Datos del sitio que se usan en varios sitios (componentes, metadatos y datos estructurados).

   // Teléfono del museo: como se muestra en la página y en formato internacional (enlaces tel: y schema.org).
   export const telefono = {
     visible: "+## ### ## ## ##",
     e164: "+###########",
   }
   ```

   `visible` queda exactamente como se ve hoy en la página, y `e164` igual pero sin espacios.

2. **`components/reviews.tsx`.** Tres cambios:
   - Sustituir el componente `RatingStars` completo, desde `// Componente para mostrar estrellas según la valoración` hasta su `}` final, por:

     ```tsx
     // Componente para mostrar estrellas según la valoración.
     // Con `label` se anuncia como imagen ("5 de 5 estrellas"); sin él es decorativo.
     const RatingStars = ({ rating, label }: { rating: number; label?: string }) => {
       return (
         <span className="flex" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
           {Array.from({ length: 5 }).map((_, index) => (
             <Star
               key={index}
               aria-hidden="true"
               className={`h-4 w-4 ${index < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
             />
           ))}
         </span>
       )
     }
     ```

   - En el distintivo, `<Badge className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 text-sm flex items-center gap-2">` pasa a `<Badge className="bg-green-700 text-white px-3 py-1 text-sm flex items-center gap-2">`. El distintivo no es interactivo, así que sobra el `hover`.
   - Borrar el avatar vacío:

     ```tsx
                           <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                           </div>
     ```

     Y cambiar `<RatingStars rating={review.rating} />` por `<RatingStars rating={review.rating} label={`${review.rating} de 5 estrellas`} />`. La del distintivo, `<RatingStars rating={5} />`, se queda igual: es decorativa, porque el texto «4.8 en Google» ya dice la nota.

3. **`components/about.tsx`.** Sustituir:

   ```tsx
                 <p className="text-muted-foreground mb-3">
                 </p>
   ```

   por:

   ```tsx
                 <p className="text-muted-foreground mb-3">Almodóvar del Río, Córdoba</p>
   ```

4. **`components/contact.tsx`.**
   - Debajo de `import { MapPin, Phone, Clock } from "lucide-react"`, añadir `import { telefono } from "@/lib/site"`.
   - Dirección. Sustituir:

     ```tsx
                       CC-431, 14720 Almodóvar del Río, Córdoba<br />
                       14720 Almodóvar del Río
                       <br />
                       Córdoba, España
     ```

     por:

     ```tsx
                       CC-431, 14720 Almodóvar del Río
                       <br />
                       Córdoba, España
     ```

   - Horarios, en las dos filas:
     - `<div className="flex justify-between">` pasa a `<div className="flex flex-wrap justify-between gap-x-4">`;
     - `<span>Lunes - Sábados:</span>` pasa a `<span className="whitespace-nowrap">Lunes - Sábados:</span>`;
     - `<span>Domingos:</span>` pasa a `<span className="whitespace-nowrap">Domingos:</span>`.
   - Teléfono. Sustituir el `<span>` con el número, el que va justo después de `<Phone className="mr-3 h-4 w-4" />`, por:

     ```tsx
                       <a href={`tel:${telefono.e164}`} className="hover:text-primary transition-colors">
                         {telefono.visible}
                       </a>
     ```

5. **`components/footer.tsx`.**
   - Debajo de `import { Facebook, Instagram } from "lucide-react"`, añadir `import { telefono } from "@/lib/site"`.
   - Dirección. Sustituir:

     ```tsx
                   <p>CC-431, 14720 Almodóvar del Río, Córdoba</p>
                   <p>14720 Almodóvar del Río</p>
                   <p>Córdoba, España</p>
     ```

     por:

     ```tsx
                   <p>CC-431, 14720 Almodóvar del Río</p>
                   <p>Córdoba, España</p>
     ```

   - Teléfono. Sustituir la línea `<p className="mt-3">…número…</p>` por:

     ```tsx
                   <p className="mt-3">
                     <a href={`tel:${telefono.e164}`} className="hover:text-primary-foreground transition-colors">
                       {telefono.visible}
                     </a>
                   </p>
     ```

   - Año: `<p>&copy; 2025 Museo Etnológico` pasa a `<p>&copy; {new Date().getFullYear()} Museo Etnológico` (el resto de la línea, igual).

6. **Verificación:**
   - `grep -c 'href="tel:+34' .next/server/app/index.html` → `2`.
   - `git diff --stat` no debe incluir más archivos que los de este PR.
   - Las cifras del teléfono solo deben estar en `lib/site.ts`: `git diff -U0 -- components | grep -cE '^\+.*\+34 ?[0-9]'` → `0`.
   - En `verificar.sh … pr07`:
     - **axe: 0 infracciones** en escritorio, tableta, móvil y movimiento reducido.
     - El diff del texto visible debe ser **exactamente** este (y nada del teléfono):

       ```
       > Almodóvar del Río, Córdoba                     (tarjeta «Ubicación»)
       < CC-431, 14720 Almodóvar del Río, Córdoba       (contacto)
       < 14720 Almodóvar del Río
       > CC-431, 14720 Almodóvar del Río
       < CC-431, 14720 Almodóvar del Río, Córdoba       (pie)
       < 14720 Almodóvar del Río
       > CC-431, 14720 Almodóvar del Río
       < © 2025 Museo Etnológico de Almodóvar del Río. Todos los derechos reservados.
       > © 2026 Museo Etnológico de Almodóvar del Río. Todos los derechos reservados.
       ```

       Si el teléfono aparece en el diff, **parar**: la constante no coincide con el texto anterior.
     - Espacios: 0.
   - En las capturas:
     - el distintivo, en un verde más oscuro;
     - en las reseñas, el nombre alineado a la izquierda, sin hueco;
     - en `mobile-full.png`, «Lunes - Sábados:» en una sola línea (recortar la zona de horarios con `recorte.mjs`);
     - dirección en dos líneas.
   - Archivos del commit: `lib/site.ts` y `components/{about,contact,footer,reviews}.tsx`.

7. **Commit:**

   ```
   Contenido: contraste del distintivo, estrellas accesibles, dirección sin duplicar, teléfono pulsable y año automático

   - Distintivo "4.8 en Google" en un verde más oscuro (contraste AA; antes 3,21:1).
   - Las estrellas de cada reseña se anuncian como "N de 5 estrellas"; las del distintivo son
     decorativas. Fuera el hueco del avatar vacío.
   - Tarjeta "Ubicación": se rellena el párrafo vacío con "Almodóvar del Río, Córdoba".
   - Dirección sin repetir en contacto y pie; horarios que no se parten mal en el móvil.
   - El teléfono es un enlace tel: y sale de un único sitio (lib/site.ts).
   - El año del pie se calcula al compilar.
   ```

---

### PR-08 · `audit/08-seo` (desde `audit/07-contenido-visible`)

**Objetivo:** M28, M29 y parte de M30.

**Cambio visible:** solo la página 404.

1. **`lib/site.ts`.** Debajo de la primera línea de comentario, añadir:

   ```ts

   // URL pública principal (dominio sin www). En Vercel, www.museoetnologico.es redirige aquí.
   export const siteUrl = "https://museoetnologico.es"
   ```

2. **`app/layout.tsx`.**
   - Añadir `import { siteUrl } from "@/lib/site"` justo antes de `import "./globals.css"`.
   - Sustituir el principio de `metadata`:

     ```tsx
     export const metadata: Metadata = {
       title: "Museo Etnológico de Almodóvar del Río",
       description:
         "Descubre la historia viva de Almodóvar del Río. Explora nuestras colecciones etnológicas y sumérgete en la cultura local.",
       generator: "v0.app",
       icons: {
     ```

     por:

     ```tsx
     const siteTitle = "Museo Etnológico de Almodóvar del Río"
     const siteDescription =
       "Descubre la historia viva de Almodóvar del Río. Explora nuestras colecciones etnológicas y sumérgete en la cultura local."

     export const metadata: Metadata = {
       metadataBase: new URL(siteUrl),
       title: siteTitle,
       description: siteDescription,
       alternates: {
         canonical: "/",
       },
       openGraph: {
         type: "website",
         locale: "es_ES",
         url: "/",
         siteName: siteTitle,
         title: siteTitle,
         description: siteDescription,
         images: [
           {
             url: "/og-image.jpg",
             width: 1200,
             height: 630,
             alt: "Entrada del Museo Etnológico de Almodóvar del Río",
           },
         ],
       },
       twitter: {
         card: "summary_large_image",
         title: siteTitle,
         description: siteDescription,
         images: ["/og-image.jpg"],
       },
       icons: {
     ```

     `icons`, `manifest` y `appleWebApp` se quedan igual.

3. **Imagen para redes, 1200×630**, sacada de la foto de portada con `sharp`, que ya viene con `next`:

   ```bash
   cd $REPO && node -e '
   const path = require("path");
   const sharp = require(require.resolve("sharp", { paths: [path.dirname(require.resolve("next/package.json"))] }));
   sharp("public/foto-entrada-header.webp")
     .resize(1200, 630, { fit: "cover", position: "centre" })
     .jpeg({ quality: 80, mozjpeg: true })
     .toFile("public/og-image.jpg")
     .then((i) => console.log(i.width, i.height, i.size));'
   ```

   Esperado: `1200 630` y unos 115–120 KB. Mirar `public/og-image.jpg`: debe verse la entrada del museo, sin un recorte raro.

4. **`public/favicon.ico`:** `cp public/favicon/favicon.ico public/favicon.ico`. Así deja de dar 404 a quien pide el icono en la raíz.

5. **Crear `app/robots.ts`:**

   ```ts
   import type { MetadataRoute } from "next"
   import { siteUrl } from "@/lib/site"

   export default function robots(): MetadataRoute.Robots {
     return {
       rules: {
         userAgent: "*",
         allow: "/",
       },
       sitemap: `${siteUrl}/sitemap.xml`,
     }
   }
   ```

6. **Crear `app/sitemap.ts`:**

   ```ts
   import type { MetadataRoute } from "next"
   import { siteUrl } from "@/lib/site"

   export default function sitemap(): MetadataRoute.Sitemap {
     return [
       {
         url: `${siteUrl}/`,
         lastModified: new Date(),
       },
     ]
   }
   ```

7. **Crear `app/not-found.tsx`:**

   ```tsx
   import type { Metadata } from "next"
   import Link from "next/link"

   export const metadata: Metadata = {
     title: "Página no encontrada | Museo Etnológico de Almodóvar del Río",
   }

   export default function NotFound() {
     return (
       <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 text-center">
         <p className="font-serif text-6xl font-bold text-primary">404</p>
         <h1 className="font-serif text-3xl font-bold text-primary">Página no encontrada</h1>
         <p className="text-muted-foreground">La página que buscas no existe o ha cambiado de dirección.</p>
         <Link
           href="/"
           className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90"
         >
           Volver al inicio
         </Link>
       </main>
     )
   }
   ```

8. **Datos estructurados en `app/page.tsx`:**
   - Añadir `import { siteUrl, telefono } from "@/lib/site"` debajo del import de `Footer`.
   - Añadir esta constante antes de `export default function HomePage()`. Todos los valores salen de la página:
     - dirección y horarios, de `contact.tsx`;
     - coordenadas, del enlace de Google Maps de `reviews.tsx`;
     - Instagram, de `footer.tsx`.

     ```tsx
     // Datos estructurados (schema.org) con la misma información que muestra la página.
     const jsonLd = {
       "@context": "https://schema.org",
       "@type": "Museum",
       name: "Museo Etnológico de Almodóvar del Río",
       url: `${siteUrl}/`,
       image: `${siteUrl}/og-image.jpg`,
       telephone: telefono.e164,
       address: {
         "@type": "PostalAddress",
         streetAddress: "CC-431",
         postalCode: "14720",
         addressLocality: "Almodóvar del Río",
         addressRegion: "Córdoba",
         addressCountry: "ES",
       },
       geo: {
         "@type": "GeoCoordinates",
         latitude: 37.8158512,
         longitude: -5.0078649,
       },
       openingHoursSpecification: [
         {
           "@type": "OpeningHoursSpecification",
           dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
           opens: "09:30",
           closes: "14:00",
         },
         {
           "@type": "OpeningHoursSpecification",
           dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
           opens: "17:00",
           closes: "20:00",
         },
         {
           "@type": "OpeningHoursSpecification",
           dayOfWeek: "Sunday",
           opens: "10:00",
           closes: "14:00",
         },
       ],
       isAccessibleForFree: false,
       sameAs: ["https://www.instagram.com/museo_etnologico/"],
     }
     ```

   - Dentro del fragmento `<>`, justo antes de `<Header />`, añadir:

     ```tsx
           <script
             type="application/ld+json"
             dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
           />
     ```

   Antes de seguir, comprobar que los horarios y la dirección coinciden con lo que muestra `components/contact.tsx`. Si no, **parar**.

   No se añade `AggregateRating` (la nota 4.8): Google no admite valoraciones publicadas por el propio negocio. Facebook queda fuera de `sameAs` porque el enlace actual es de «compartir», no la URL de la página (§11.3).

9. **Verificación** (`verificar.sh … pr08`):
   - Rutas: `/robots.txt` 200, `/sitemap.xml` 200, `/og-image.jpg` 200, `/favicon.ico` 200 y `/no-existe` 404.
   - SEO:
     - `title` igual que antes;
     - `canonical` y `og:url`: `https://museoetnologico.es`;
     - `og:image`: `https://museoetnologico.es/og-image.jpg`;
     - `og:locale` `es_ES`, `og:type` `website`, `twitter:card` `summary_large_image`;
     - **sin** `<meta name="generator">`;
     - `JSON-LD: Museum https://museoetnologico.es/ | teléfono en E.164: sí | bloques de horario: 3`;
     - `robots.txt → Sitemap: https://museoetnologico.es/sitemap.xml`;
     - `sitemap.xml → <loc>https://museoetnologico.es/</loc>`.
   - 404: `<meta name="robots" content="noindex"/>`, `<title>Página no encontrada | Museo Etnológico de Almodóvar del Río</title>` y `<h1 …>Página no encontrada</h1>`.
   - Texto de la portada: sin cambios. axe: 0. Espacios: 0. Píxeles: 0.
   - Archivos del commit: `lib/site.ts`, `app/layout.tsx`, `app/page.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/not-found.tsx`, `public/og-image.jpg` y `public/favicon.ico`.

10. **Commit:**

    ```
    SEO: metadatos completos, imagen para redes, robots.txt, sitemap, datos estructurados y 404 en español

    - URL principal https://museoetnologico.es (lib/site.ts) como metadataBase y canónica.
    - Open Graph y Twitter con una imagen de 1200×630 sacada de la foto de portada.
    - robots.txt y sitemap.xml generados por Next; favicon.ico también en la raíz.
    - Datos estructurados schema.org (Museum) solo con datos que ya muestra la página: dirección,
      teléfono, horarios, coordenadas del enlace de Google Maps e Instagram.
    - Página 404 en español (Next añade noindex).
    - Fuera <meta name="generator" content="v0.app">.
    ```

---

### PR-09 · `audit/09-cabeceras` (desde `audit/08-seo`)

**Objetivo:** M13. **Sin cambios visibles.**

1. **`next.config.mjs`.** Contenido completo:

   ```js
   // Cabeceras de seguridad para todas las rutas. La CSP se limita a directivas que no
   // dependen de los scripts en línea de Next.js (una CSP estricta exigiría nonces y
   // renderizado dinámico, y la página es estática).
   const securityHeaders = [
     { key: "X-Content-Type-Options", value: "nosniff" },
     { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
     { key: "X-Frame-Options", value: "DENY" },
     { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
     {
       key: "Content-Security-Policy",
       value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
     },
   ]

   /** @type {import('next').NextConfig} */
   const nextConfig = {
     poweredByHeader: false,
     images: {
       unoptimized: true,
     },
     async headers() {
       return [
         {
           source: "/:path*",
           headers: securityHeaders,
         },
       ]
     },
   }

   export default nextConfig
   ```

2. **Verificación** (`verificar.sh … pr09`):
   - Las 5 cabeceras salen en `== Cabeceras de seguridad`, y **no** sale `X-Powered-By`.
   - `err` = 0 en todos los escenarios: ninguna directiva bloquea nada.
   - El resto, igual que en PR-08 (axe 0, texto y píxeles sin cambios).
   - Archivo del commit: `next.config.mjs`.

3. **Commit:**

   ```
   Cabeceras de seguridad: nosniff, Referrer-Policy, sin incrustación en otros sitios y CSP básica

   - X-Content-Type-Options, Referrer-Policy, X-Frame-Options, Permissions-Policy y una CSP que no
     depende de los scripts en línea de Next (frame-ancestors, object-src, base-uri y form-action).
     Una CSP estricta exigiría nonces y renderizado dinámico.
   - Sin cabecera X-Powered-By.
   - El mapa de Google sigue funcionando: la CSP no limita lo que la página incrusta.
   ```

---

### PR-10 · `audit/10-docs` (desde `audit/09-cabeceras`)

**Objetivo:** M38 y M10.

1. **`package.json`:** `"name": "my-v0-project"` pasa a `"name": "museo-etnologico-web"`. El lockfile no cambia; `pnpm install --frozen-lockfile` sigue pasando (comprobado).

2. **`README.md`.** Contenido completo:

   ````markdown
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

   - Dependabot propone cada semana las actualizaciones de Next.js, React y eslint-config-next, sin saltos de
     versión mayor (`.github/dependabot.yml`).
   - El estado técnico y el plan de mejoras están en [`AUDIT_AND_IMPROVEMENT_PLAN.md`](AUDIT_AND_IMPROVEMENT_PLAN.md).

   ---

   Museo Etnológico de Almodóvar del Río — Preservando la memoria y la identidad de nuestro pueblo.
   ````

3. **Verificación:**
   - `verificar.sh … pr10`: todo igual que en PR-09.
   - Sin el teléfono en Markdown ni en los mensajes de commit (las variables no se muestran):

     ```bash
     T=$(sed -n 's/.*e164: "+34\(.*\)".*/\1/p' lib/site.ts); V=$(sed -n 's/.*visible: "+34 \(.*\)".*/\1/p' lib/site.ts)
     grep -rlF -e "$T" -e "$V" --include=*.md --exclude-dir=node_modules . ; git log --format=%B 8c69d20..HEAD | grep -cF -e "$T" -e "$V"
     ```

     Debe salir vacío y luego `0`.
   - Archivos del commit: `README.md` y `package.json`.

4. **Commit:**

   ```
   Documentación: README con instrucciones de desarrollo y nombre del paquete

   - README sin afirmaciones que no se cumplen (noticias y eventos), con tecnologías, comandos,
     estructura, dónde cambiar el contenido y mantenimiento.
   - package.json: "museo-etnologico-web" en lugar de "my-v0-project".
   ```

---

### PR-11 · `audit/11-estado-final` (desde `audit/10-docs`)

1. **Comparación global** entre el código original y el final, con Lighthouse:

   ```bash
   git -C $S/museo-antes checkout --detach audit/00-plan     # = 8c69d20 + este documento
   bash $TOOLS/verificar.sh $S/museo-antes $REPO final --lighthouse > $OUT/final.log 2>&1; echo "exit $?"
   cat $OUT/final.log
   pnpm audit; pnpm lint; pnpm typecheck
   ```

   Debe coincidir con la última columna de §1:
   - axe 0, un `h1`, menú y galería correctos;
   - texto visible con solo los cambios de PR-07;
   - Lighthouse móvil con accesibilidad, buenas prácticas y SEO a 100, y rendimiento ≥ 83 y mayor que el de «antes» medido en la misma ejecución;
   - escritorio 99/100/100/100;
   - `pnpm audit` con los 4 avisos de M40.

2. **Rellenar §13** de este documento con los resultados: commits, cifras, desviaciones y lo que no se pudo comprobar. Al terminar, repetir la comprobación del teléfono de PR-10 (vacío y `0`); la salida de las herramientas incluye el teléfono en algunos sitios (por ejemplo, en `interactions.tabStops`), así que no copiarla tal cual.

3. **Commit:**

   ```
   Documentación: resultados de la ejecución del plan de auditoría

   - §13 del plan: ramas y commits, cifras finales comparadas con 8c69d20, desviaciones
     y lo que queda pendiente del propietario.
   ```

4. **Cierre:**

   ```bash
   git -C $REPO switch claude/sharp-galileo-chy3mm
   git -C $REPO merge --ff-only audit/11-estado-final
   git -C $REPO worktree remove --force $S/museo-antes
   git -C $REPO log --oneline 8c69d20..HEAD      # 12 commits: el plan + PR-01…PR-11
   git -C $REPO status --short                   # vacío
   ```

   **No** hacer push. Informar al propietario con un resumen y esperar su autorización para subir la rama o abrir el PR.

## 8. Dependencias

### 8.1 Entre tareas

- **PR-01 va primero** porque elimina el fallo intermitente del build. A partir de ahí, los builds de «antes» y «después» son estables.
- **PR-02 va antes de PR-03.** Si no, ESLint revisaría 46 componentes que se van a borrar y daría avisos de `use-toast`.
- **PR-02 conserva** `components/ui/dialog.tsx` y `@radix-ui/react-dialog`, porque los usa PR-05.
- **PR-03 va antes de los PRs de código.** Así cada PR posterior pasa el lint y los tipos dentro del build.
- **PR-04, PR-05 y PR-06 tocan `hero.tsx` y `gallery.tsx` por orden.** Cada uno parte del resultado del anterior; por eso las ramas van apiladas.
- **PR-07 crea `lib/site.ts`**, que PR-08 amplía con `siteUrl`. PR-08 usa además el teléfono en formato E.164 de PR-07.
- **PR-09 es independiente**: podría ir en cualquier punto después de PR-03.
- **PR-10 describe el estado final** (scripts, `lib/site.ts`, fuentes), así que va después de todos los de código.
- **PR-11** solo registra resultados.

### 8.2 Paquetes

| Cambio | Paquetes | PR |
|---|---|---|
| Se quitan (41) | Los de §2.1 | 02 |
| Se actualizan | `tailwindcss` y `@tailwindcss/postcss` 4.1.11 → 4.1.18; `postcss` 8.5.6 → 8.5.35. En el lockfile: `nanoid` 3.3.11 → 3.3.20 y `source-map-js` 1.2.1 → 1.3.0 | 02 |
| Se añaden (solo desarrollo) | `eslint` ^9 (9.39.x), `eslint-config-next` 15.5.29 y `@eslint/eslintrc` ^3 | 03 |
| Se mantienen | `next` 15.5.29, `react`/`react-dom` ^19.3.1, `@radix-ui/react-dialog`, `@radix-ui/react-slot`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `tw-animate-css`, `typescript` y `@types/*` | — |

Decisiones cerradas:
- **No se sube `next`** a 15.5.31: lo propondrá Dependabot, que ya está configurado para eso.
- **No se migra a Next 16, Tailwind 4.3, `tailwind-merge` 3 ni ESLint 10.** Son saltos de versión que el propietario excluyó en Dependabot, y no hacen falta para nada de este plan.
- **No se añade `packageManager`** a `package.json`: Vercel compila bien hoy, detectando pnpm por el lockfile.
- **ESLint añade unos 295 paquetes de desarrollo**: el lockfile pasa de 249 paquetes (en `8c69d20`) a 128 tras PR-02, y a 423 tras PR-03. Es el conjunto habitual de `eslint-config-next` (plugins de React, accesibilidad, imports y TypeScript). No llegan a la web; los paquetes de producción bajan de 203 a 87.

### 8.3 Riesgo residual aceptado (M40)

**Actualización (21-12-2026):** este riesgo ya no se acepta. `package.json` fuerza `next>postcss` a 8.5.35, con el CSS y el JS generados idénticos, y `pnpm audit` queda sin avisos. La sobrescritura se quita al pasar a Next 16. Lo que sigue es el análisis original.

Tras PR-02, `pnpm audit` da 4 avisos, todos de `postcss` 8.4.31, la versión que `next` 15.5.x fija internamente:

| Aviso | Gravedad | Afecta a | Corregido en |
|---|---|---|---|
| GHSA-6g55-p6wh-862q | Alta | ≤ 8.5.11 | 8.5.12 |
| GHSA-r28c-9q8g-f849 | Alta | ≤ 8.5.17 | 8.5.18 |
| GHSA-qx2v-qp2m-jg93 | Moderada | < 8.5.10 | 8.5.10 |
| GHSA-fxqj-rqcc-2cmp | Moderada | ≤ 8.5.22 | 8.5.23 |

Se aceptan porque:
- Los cuatro necesitan que PostCSS procese CSS escrito por un atacante: un comentario `sourceMappingURL` que lee archivos `.map` del disco, o un `</style>` que no se escapa.
- Next solo usa ese PostCSS al compilar el CSS del propio proyecto. No procesa CSS de terceros ni entrada de usuarios, y no se ejecuta en la web publicada, que es estática.
- Forzar otra versión dentro de `next` (`pnpm.overrides`) iría contra la versión que Next fija a propósito.
- Desaparecen con Next 16, que usa PostCSS 8.5.23 (§11.4).

## 9. Pruebas

### 9.1 En cada PR

Los pasos de §7.1:
- `verificar.sh` (build de los dos lados, rutas, cabeceras, SEO, 404, axe, consola, `h1`, imágenes, animaciones, teclado, galería, menú móvil, texto visible, espacios pegados y píxeles);
- `pnpm lint` y `pnpm typecheck` (desde PR-03);
- `pnpm audit` (en PR-02 y al final);
- revisar las capturas.

Lo que se espera en cada PR está en su apartado de §7.

### 9.2 Al final (PR-11)

- `verificar.sh` del código original contra el final, con `--lighthouse`.
- `pnpm audit`, `pnpm lint` y `pnpm typecheck`.
- Comprobar que no hay datos personales en documentos ni commits (PR-10).

### 9.3 Comprobaciones de comportamiento

Lo que comprueban `museo-audit.mjs` y `verificar.sh`:

| Comprobación | Esperado al final |
|---|---|
| Orden de tabulación (`interactions.tabStops`) | Los 5 enlaces del menú, «Visítanos», «Ver Galería», «Ver en el mapa», los 6 botones «Ampliar imagen: …», «Ver todas las reseñas en Google», el teléfono, el mapa, Facebook, Instagram, los 5 enlaces del pie y el teléfono del pie. Todos con indicador de foco visible (`outline` o `box-shadow`) salvo el mapa, que sale `SIN-INDICADOR` igual que antes: el foco entra en el iframe de Google, que aquí no carga (§9.4) |
| Galería con teclado | Enter abre el visor, el foco va a «Cerrar», Escape cierra y el foco vuelve a la miniatura. Un clic fuera también cierra. El fondo no se desplaza mientras está abierto |
| Menú móvil | «Abrir menú» con `aria-expanded=false`; al pulsar, «Cerrar menú» con `true`. Al tocar «Galería» el menú se cierra y la página baja a la galería |
| Ancla con ñ | `#reseñas` desplaza a la sección (`anchorResenas.top` ≈ 0) |
| Sin JavaScript (`no-js`) | Se ve todo el contenido (`ocultos: 0`) y los enlaces del menú y de la portada son anclas normales |
| Reducir movimiento | `anim: 0` y desplazamiento sin animación |
| Responsive | `ovf: 0` a 375, 768 y 1280 px. En el móvil, los horarios no se parten mal |
| Texto visible | Solo los cambios de PR-07 |
| Espacios pegados | 0 |

### 9.4 Lo que no se puede comprobar en este entorno

- **El mapa de Google.** `www.google.com` está bloqueado aquí; las capturas lo muestran en blanco, también en la versión original. Hay que comprobarlo en producción.
- Dispositivos reales, Safari y Firefox: solo se prueba Chromium.
- Lectores de pantalla (NVDA, VoiceOver, TalkBack): solo axe y la estructura accesible.
- Vista previa en redes sociales (Facebook, WhatsApp, X) y la prueba de resultados enriquecidos de Google. Aquí se valida que el JSON-LD es JSON correcto y que sus datos coinciden con la página.
- **Producción después de fusionar.** Hace falta push y despliegue, y los decide el propietario. Tras el despliegue hay que repetir en `https://museoetnologico.es` las rutas, cabeceras y metas de §7 (PR-08 y PR-09).
- Logs de Vercel.

## 10. Criterios de finalización

**Cada PR está terminado cuando:**
1. El build termina bien. Desde PR-03, además, `pnpm lint` y `pnpm typecheck` dan 0 problemas.
2. La salida de `verificar.sh` coincide con lo esperado en su apartado de §7:
   - 0 espacios pegados;
   - diff de texto visible solo con lo previsto;
   - píxeles a 0 donde se indica;
   - ninguna infracción de axe nueva;
   - ningún error de consola nuevo.
3. Se han mirado las capturas de antes y después, y lo visible es lo previsto en el PR.
4. El commit contiene exactamente los archivos del PR, con el mensaje indicado y las líneas de atribución vigentes.

**El plan está terminado cuando:**
1. Existen las ramas locales `audit/00` a `audit/11`, y `claude/sharp-galileo-chy3mm` apunta a `audit/11-estado-final`.
2. No se ha hecho push ni abierto ningún PR.
3. Cifras finales, comparadas con `8c69d20`:
   - axe 0 en escritorio, tableta, móvil y movimiento reducido;
   - un `h1`;
   - Lighthouse: accesibilidad, buenas prácticas y SEO a 100 en móvil y escritorio; rendimiento móvil ≥ 83 y mayor que el original;
   - `pnpm audit` con solo los 4 avisos de M40;
   - robots, sitemap, Open Graph, JSON-LD, 404 y cabeceras como en PR-08 y PR-09.
4. §13 de este documento está relleno.
5. El teléfono no aparece en ningún Markdown ni mensaje de commit.
6. El worktree `museo-antes` está eliminado y no queda ningún servidor arrancado.

## 11. Decisiones y acciones del propietario

### 11.1 Cambios visibles que se aplican por defecto

Se pueden vetar antes de decir «aplica los cambios». Cada uno está en un PR distinto, así que también se pueden revertir después uno por uno.

1. **Tipografía (PR-01).** Títulos en Playfair Display y texto en Source Sans 3. Es lo que el código pretendía y no llegaba a aplicarse. Si se veta, se aplica PR-01-B: mismo aspecto que hoy y build igual de estable.
2. **Galería (PR-05).** Las fotos llegan al borde de la tarjeta, sin las bandas blancas.
3. **Contenido (PR-07):**
   - «Almodóvar del Río, Córdoba» en la tarjeta «Ubicación»;
   - dirección sin el «14720 Almodóvar del Río» repetido;
   - año automático en el pie;
   - distintivo de Google en un verde más oscuro;
   - horarios mejor colocados en el móvil;
   - teléfono pulsable.
4. **Navegación (PR-04).** Al pulsar el menú, la URL cambia a `/#galeria`, `/#contacto`… Es el comportamiento normal de los enlaces.
5. **Cabeceras (PR-09).** La web deja de poder incrustarse en un iframe de otro sitio. Si algún día otra web, por ejemplo la del ayuntamiento, quisiera incrustarla, habría que cambiar `X-Frame-Options` y `frame-ancestors`.

### 11.2 Acciones en servicios externos (no las puede hacer el agente)

| Prio. | Acción | Dónde |
|---|---|---|
| **P1** | Activar la **renovación automática del dominio** `museoetnologico.es` y apuntar en el calendario la fecha de caducidad. Fue lo que tumbó la web (M01) | Registrador del dominio |
| P2 | Comprobar que `museoetnologico.es` y `www.museoetnologico.es` aparecen como «Valid Configuration». La redirección de `www` al dominio sin www ya está en 308 (comprobado el 16-12-2026) | Vercel → proyecto → Settings → Domains |
| P3 | Abrir el log del despliegue fallido de `84e5f58` (16-12-2026, 01:13 UTC) para confirmar si fue el fallo de fuentes (M02) | Vercel → Deployments |
| P3 | Decidir si se quiere el alias `museo-etnologico-web.vercel.app` (hoy da 404) o se deja así (M03) | Vercel → Settings → Domains |
| — | **Hecho (21-12-2026):** alertas y actualizaciones de seguridad activadas, y `dependabot.yml` sin el bloque `allow` | GitHub → Settings → Code security |
| P3 | Borrar las ramas remotas ya fusionadas `dependabot-next-react` y `dependabot/npm_and_yarn/next-react-d8cbff1511` | GitHub → Branches |
| — | Después de fusionar: comprobar en producción el mapa, la galería, el menú móvil, `robots.txt`, `sitemap.xml`, la 404 y las cabeceras. Opcional: revisar la vista previa al compartir el enlace en WhatsApp o Facebook | Navegador |

### 11.3 Contenido que debe confirmar el propietario (M37)

El plan no cambia ninguno de estos datos:

- **Dirección «CC-431».** La carretera que pasa por Almodóvar del Río es la A-431, antes C-431. Confirmar la dirección exacta; también se usa en los datos estructurados (`streetAddress`).
- **Horarios, precio (6 €) y «Instalaciones adaptadas para personas con movilidad reducida».** Confirmar que siguen vigentes. Los horarios aparecen también en los datos estructurados de `app/page.tsx`.
- **Reseñas y nota 4.8.** Son copias manuales de Google Maps. Conviene revisarlas de vez en cuando, porque las reales cambian.
- **Facebook.** El enlace actual (`facebook.com/share/…?mibextid=…`) es un enlace de «compartir» generado desde la app. Mejor la URL de la página (`facebook.com/<página>`); cuando se tenga, se puede añadir también a `sameAs` en los datos estructurados.
- **Mapa de Google.** El parámetro `pb` del iframe contiene `1d3156.641123456789`, que parece escrito a mano. Comprobar que el mapa muestra el museo. Si no, regenerarlo en Google Maps → Compartir → Insertar un mapa.
- **Pie de la foto 2.** Dice «Herramientas Agrícolas», pero la foto muestra maquinaria agrícola en el patio. Elegir un pie (por ejemplo, «Maquinaria agrícola en el patio»); el `alt` ya se corrige en PR-05.
- **Mayúsculas en los títulos** («Colección de Motos», «Herramientas de Barbería antiguas»). En español lo normal es escribir solo la primera palabra con mayúscula. Opcional.
- **«Nuestra Historia».** Es un texto genérico. Opcional: añadir datos reales (año de apertura, origen de la colección).

### 11.4 Mejoras futuras (fuera de este plan)

- **Imágenes adaptables (M27):** unos 430 KiB menos en el móvil. Dos opciones:
  - activar la optimización de Next (`next/image` y quitar `images.unoptimized`). Vercel incluye una cuota gratuita;
  - generar 2 o 3 tamaños de cada foto y usar `srcset`.
- **Next 16:** quita los avisos de M40. Hay que revisar la configuración (ya no existe `next lint`; con este plan ya se usa ESLint directamente) y permitir el salto de versión mayor en Dependabot.
- **Licencia:** añadir un `LICENSE` si se quiere permitir la reutilización del código. Hoy, sin licencia, tiene todos los derechos reservados.

## 12. Anexo: herramientas de verificación

Las herramientas viven fuera del repositorio, en `$TOOLS` (`$S/tools`). No forman parte de la web ni añaden dependencias al proyecto.

Si ya existen (comprobación de §7.0), no hay que hacer nada aquí. Si no, se crean con lo que sigue: por ejemplo, si el entorno se ha reiniciado y el scratchpad está vacío.

### 12.1 Instalación

```bash
mkdir -p $TOOLS && cd $TOOLS
npm init -y > /dev/null
npm install --no-audit --no-fund axe-core@^4.14.1 lighthouse@^12.8.2
# Playwright y Chromium ya vienen instalados en el entorno (no ejecutar «playwright install»).
# Se enlazan aquí para que los scripts .mjs los encuentren.
PW=$(dirname "$(node -p 'require.resolve("playwright/package.json")')")
ln -sfn "$PW" node_modules/playwright
ln -sfn "$(dirname "$PW")/playwright-core" node_modules/playwright-core
```

Probado desde cero el 16-12-2026:
- 201 paquetes;
- axe-core 4.14.1;
- Lighthouse 12.8.2;
- Playwright 1.63.0 con Chromium 158.

Después, guardar cada script de §12.2, tal cual, en `$TOOLS/<nombre>`.

| Script | Qué hace |
|---|---|
| `verificar.sh` | El procedimiento completo de §7.1: instala, compila y sirve los dos lados, y compara rutas, cabeceras, SEO, 404, navegador, texto, espacios y píxeles. Para sus servidores al terminar |
| `museo-audit.mjs` | Abre la web en 5 escenarios y guarda `summary.json`, el texto visible y capturas. Mide axe, errores de consola, `h1`, imágenes, desbordamiento, animaciones y fuentes. Prueba el teclado, la galería, el ancla `#reseñas` y el menú móvil |
| `pixel-diff.mjs` | Capturas de página completa de los dos lados, sin animaciones y con el mapa oculto. Cuenta los píxeles distintos y genera una imagen con las diferencias |
| `lighthouse.sh` | Lighthouse móvil y escritorio: las cuatro puntuaciones, LCP, peso y ahorro posible con imágenes adaptables |
| `scan-espacios.mjs` | Busca palabras pegadas a etiquetas en línea en el HTML generado. Sale con 1 si encuentra alguna |
| `recorte.mjs` | Recorta una franja de una captura para mirarla de cerca |

### 12.2 Código

<details>
<summary><code>verificar.sh</code> (104 líneas)</summary>

```bash
#!/usr/bin/env bash
# Verificación de un PR del Museo comparando "antes" y "después".
# Uso: verificar.sh <dir-antes> <dir-despues> <etiqueta> [--sin-build] [--lighthouse]
#   <dir-antes>   copia del repo en la rama anterior (git worktree)
#   <dir-despues> repo en la rama del PR
#   --sin-build   no instala ni compila (usa los .next que ya existan)
#   --lighthouse  además, Lighthouse móvil y escritorio de los dos lados (tarda unos minutos)
# Requiere las variables TOOLS (scripts del anexo + node_modules con playwright, axe-core y lighthouse)
# y OUT (carpeta de resultados). Arranca los servidores en 4310 (antes) y 4311 (después) y los para al terminar.
set -u
ANTES=$1; DESPUES=$2; TAG=$3; SINBUILD=0; LH=0
for a in "${@:4}"; do
  case $a in --sin-build) SINBUILD=1 ;; --lighthouse) LH=1 ;; *) echo "Opción desconocida: $a"; exit 1 ;; esac
done
TOOLS=${TOOLS:?define TOOLS}; OUT=${OUT:?define OUT}
R=$OUT/$TAG; mkdir -p "$R"
PIDS=$OUT/servidores.pid

parar() { # para solo los servidores que arrancó este script (y sus procesos hijo)
  [ -f "$PIDS" ] || return 0
  while read -r p; do pkill -P "$p" 2>/dev/null; kill "$p" 2>/dev/null; done < "$PIDS"
  rm -f "$PIDS"
}
arrancar() { # <dir> <puerto> <log>
  if curl -s -o /dev/null --noproxy '*' "http://localhost:$2/"; then
    echo "El puerto $2 ya está en uso. Para ese servidor (solo si lo arrancaste tú) y repite."; exit 1
  fi
  ( cd "$1" && NEXT_TELEMETRY_DISABLED=1 exec node node_modules/next/dist/bin/next start -p "$2" ) > "$3" 2>&1 < /dev/null &
  echo $! >> "$PIDS"
}
build() { # reintenta solo el fallo intermitente conocido de next/font/google (URLs /l/font sin extensión)
  local dir=$1 log=$2
  for i in 1 2 3 4; do
    (cd "$dir" && rm -rf .next && NEXT_TELEMETRY_DISABLED=1 pnpm build) > "$log" 2>&1 && return 0
    grep -q "next/font" "$log" || { echo "BUILD FALLIDO (no es el fallo de next/font): $log"; tail -20 "$log"; return 1; }
    echo "  build $dir: fallo intermitente de next/font (intento $i), reintento"
  done
  echo "BUILD FALLIDO tras 4 intentos: $log"; tail -20 "$log"; return 1
}

parar   # restos de una ejecución anterior interrumpida
trap parar EXIT
if [ $SINBUILD = 0 ]; then
  (cd "$ANTES" && pnpm install --frozen-lockfile > "$R/install-antes.log" 2>&1) || { echo "install antes FALLÓ: $R/install-antes.log"; exit 1; }
  (cd "$DESPUES" && pnpm install --frozen-lockfile > "$R/install-despues.log" 2>&1) || { echo "install después FALLÓ: $R/install-despues.log"; exit 1; }
  build "$ANTES" "$R/build-antes.log" || exit 1
  build "$DESPUES" "$R/build-despues.log" || exit 1
  echo "== Build (después)"; grep -E "Compiled|Linting|Skipping|Route|First Load|○ /|ƒ /|shared by all" "$R/build-despues.log" | sed 's/^/  /'
fi
arrancar "$ANTES" 4310 "$R/server-antes.log"
arrancar "$DESPUES" 4311 "$R/server-despues.log"
for p in 4310 4311; do
  for i in $(seq 1 40); do curl -s -o /dev/null --noproxy '*' "http://localhost:$p/" && break; sleep 0.5; done
  curl -s -o /dev/null --noproxy '*' "http://localhost:$p/" || { echo "El servidor del puerto $p no arranca: mira $R/server-*.log"; exit 1; }
done

echo "== Rutas (después)"
for p in / /robots.txt /sitemap.xml /no-existe /og-image.jpg /favicon.ico /favicon/site.webmanifest; do
  printf "  %-26s %s\n" "$p" "$(curl -s -o /dev/null -w '%{http_code}' --noproxy '*' "http://localhost:4311$p")"
done
echo "== Cabeceras de seguridad (después)"
curl -s -D - -o /dev/null --noproxy '*' http://localhost:4311/ | grep -iE "^(x-content-type|referrer-policy|x-frame|permissions-policy|content-security|x-powered)" | sed 's/^/  /'

echo "== SEO (después)"
H=$(curl -s --noproxy '*' http://localhost:4311/)
printf '%s' "$H" | grep -oE '<title>[^<]*</title>|<link rel="canonical"[^>]*>|<meta property="og:(url|image|locale|type)"[^>]*>|<meta name="twitter:card"[^>]*>|<meta name="generator"[^>]*>' | sed 's/^/  /'
printf '%s' "$H" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const m=s.match(/<script type="application\/ld\+json">(.*?)<\/script>/);if(!m){console.log("  JSON-LD: no hay");return}try{const j=JSON.parse(m[1]);console.log("  JSON-LD:",j["@type"],j.url,"| teléfono en E.164:",/^\+34\d{9}$/.test(j.telephone)?"sí":"NO","| bloques de horario:",(j.openingHoursSpecification||[]).length)}catch(e){console.log("  JSON-LD NO VÁLIDO:",e.message)}})'
curl -s --noproxy '*' http://localhost:4311/robots.txt | grep -i "^sitemap" | sed 's/^/  robots.txt → /'
curl -s --noproxy '*' http://localhost:4311/sitemap.xml | grep -oE '<loc>[^<]*</loc>' | sed 's/^/  sitemap.xml → /'
echo "== Página 404 (después)"
curl -s --noproxy '*' http://localhost:4311/no-existe | grep -oE '<title>[^<]*</title>|<h1[^>]*>[^<]*</h1>|<meta name="robots" content="[^"]*"/>' | sed 's/^/  /'

echo "== Auditoría en navegador (axe, h1, imágenes, animaciones, teclado, menú móvil)"
ok=1
for lado in antes despues; do
  puerto=4310; [ $lado = despues ] && puerto=4311
  node "$TOOLS/museo-audit.mjs" "http://localhost:$puerto/" "$R/$lado" > "$R/audit-$lado.log" 2>&1 || { echo "  museo-audit ($lado) FALLÓ:"; grep -v "agent-proxy\|google.com\|If a host\|Use the Read" "$R/audit-$lado.log" | tail -15 | sed 's/^/    /'; ok=0; }
done
if [ $ok = 1 ]; then
node -e '
const [a,d]=process.argv.slice(1).map(f=>require(f));
for (const k of ["desktop","tablet","mobile","no-js","reduced-motion"]) {
  const s=(r)=>({axe:(r.axeViolations||[]).length, err:r.errors.filter(e=>!/postMessage/.test(e)).length, fail:r.failed.filter(f=>!/^csp /.test(f)).length, h1:r.h1s.length, img:r.imgRequestsAtLoad.length, ovf:r.overflowX, anim:r.animations.length, ocultos:r.hiddenText});
  console.log("  "+k.padEnd(15), "antes", JSON.stringify(s(a[k])), "| después", JSON.stringify(s(d[k])));
  for (const v of d[k].axeViolations||[]) console.log("     axe después:", v);
  for (const e of d[k].errors.filter(e=>!/postMessage/.test(e))) console.log("     consola después:", e);
}
const i=d.interactions||{}, m=d.mobileMenu||{};
console.log("  galería (después): abierta con", i.openedWith, "| modal", JSON.stringify(i.modalOpen), "| tras Escape abierto:", i.modalAfterEscape, "| foco tras cerrar:", i.focusAfterClose, "| tras clic fuera abierto:", i.modalAfterBackdropClick);
console.log("  menú móvil (después):", JSON.stringify(m.button), "→", JSON.stringify(m.buttonAfterOpen));
' "$R/antes/summary.json" "$R/despues/summary.json"
fi

echo "== Texto visible (diff antes → después, escritorio; se ignoran líneas en blanco)"
diff -B "$R/antes/desktop-text.txt" "$R/despues/desktop-text.txt" | sed 's/^/  /'; [ "${PIPESTATUS[0]}" = 0 ] && echo "  (sin cambios de texto)"
echo "== Espacios pegados en el HTML generado (después)"
node "$TOOLS/scan-espacios.mjs" "$DESPUES/.next/server/app/index.html" | sed 's/^/  /'
echo "== Píxeles (antes vs después, animaciones desactivadas, mapa oculto)"
REPO="$DESPUES" node "$TOOLS/pixel-diff.mjs" http://localhost:4310/ http://localhost:4311/ "$R/pixeles" 2> "$R/pixeles.log" | sed 's/^/  /'
if [ $LH = 1 ]; then
  echo "== Lighthouse antes";   bash "$TOOLS/lighthouse.sh" http://localhost:4310/ "$R/lh-antes"
  echo "== Lighthouse después"; bash "$TOOLS/lighthouse.sh" http://localhost:4311/ "$R/lh-despues"
fi
echo "== Resultados y capturas en $R"
```

</details>

<details>
<summary><code>museo-audit.mjs</code> (151 líneas)</summary>

```js
// Auditoría en navegador del Museo (build servido con `next start`).
// Uso: node museo-audit.mjs <url> <carpeta-salida>
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const axeSrc = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const [url, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const summary = {};
const EXTERNAL = /google\.com|gstatic\.com|googleapis\.com/;

const scenarios = {
  desktop: { viewport: { width: 1280, height: 800 } },
  tablet: { viewport: { width: 768, height: 1024 } },
  mobile: { viewport: { width: 375, height: 740 }, isMobile: true, hasTouch: true },
  "no-js": { viewport: { width: 1280, height: 800 }, javaScriptEnabled: false },
  "reduced-motion": { viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" },
};

for (const [name, o] of Object.entries(scenarios)) {
  const ctx = await browser.newContext({ deviceScaleFactor: 1, ...o });
  const page = await ctx.newPage();
  const errors = [], failed = [], external = [], requests = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && errors.push(`${m.type()}: ${m.text().slice(0, 220)}`));
  page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 220)));
  page.on("requestfailed", (r) => (EXTERNAL.test(r.url()) ? external : failed).push(`${r.failure()?.errorText} ${r.url().slice(0, 120)}`));
  page.on("response", (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`));
  page.on("request", (r) => requests.push(r.url()));
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => {
    const vis = (e) => { const cs = getComputedStyle(e); const b = e.getBoundingClientRect(); return cs.display !== "none" && cs.visibility !== "hidden" && b.width > 0 && b.height > 0; };
    const font = (sel) => { const e = document.querySelector(sel); return e ? getComputedStyle(e).fontFamily.slice(0, 90) : null; };
    const imgs = [...document.images].map((i) => ({ src: i.getAttribute("src"), alt: i.alt, loading: i.loading, fetchpriority: i.getAttribute("fetchpriority"), w: i.getAttribute("width"), h: i.getAttribute("height"), natural: `${i.naturalWidth}x${i.naturalHeight}`, rendered: `${Math.round(i.getBoundingClientRect().width)}x${Math.round(i.getBoundingClientRect().height)}` }));
    const res = performance.getEntriesByType("resource");
    const sum = (f) => Math.round(res.filter(f).reduce((a, e) => a + (e.transferSize || e.encodedBodySize || 0), 0) / 1024);
    return {
      title: document.title,
      h1s: [...document.querySelectorAll("h1")].map((h) => h.innerText.trim()),
      outline: [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => `${h.tagName}${vis(h) ? "" : "(oculto)"} ${h.innerText.replace(/\s+/g, " ").trim().slice(0, 60)}`),
      landmarks: [...document.querySelectorAll("header,nav,main,footer,section,[role]")].map((e) => `${e.tagName.toLowerCase()}${e.id ? "#" + e.id : ""}${e.getAttribute("role") ? "[role=" + e.getAttribute("role") + "]" : ""}${e.getAttribute("aria-label") ? "[aria-label=" + e.getAttribute("aria-label") + "]" : ""} parent=${e.parentElement?.closest("header,nav,main,footer")?.tagName.toLowerCase() ?? "-"}`),
      fonts: { h1: font("h1"), h2: font("h2"), body: font("body"), p: font("section p") },
      fontFaces: [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`),
      overflowX: document.documentElement.scrollWidth - innerWidth,
      imgs,
      kb: { total: sum(() => true), img: sum((e) => e.initiatorType === "img" || /\.(webp|png|jpe?g|svg|ico)(\?|$)/.test(e.name)), font: sum((e) => /\.woff2/.test(e.name)), script: sum((e) => /\.js(\?|$)/.test(e.name)), css: sum((e) => /\.css(\?|$)/.test(e.name)) },
      imgRequestsAtLoad: res.filter((e) => /\.webp/.test(e.name)).map((e) => e.name.split("/").pop()),
      animations: document.getAnimations().map((a) => `${a.animationName ?? a.constructor.name} on ${a.effect?.target?.tagName?.toLowerCase()}.${String(a.effect?.target?.className).split(" ").filter((c) => c.startsWith("animate")).join(".")}`),
      hiddenText: [...document.querySelectorAll("h1,h2,h3,p")].filter((e) => vis(e) && +getComputedStyle(e).opacity === 0).length,
    };
  });
  // Texto visible (para revisión de espacios y contenido)
  r.text = await page.evaluate(() => document.body.innerText);
  fs.writeFileSync(path.join(out, `${name}-text.txt`), r.text);
  delete r.text;
  await page.screenshot({ path: path.join(out, `${name}-top.png`) });
  if (o.javaScriptEnabled !== false) {
    await page.addScriptTag({ content: axeSrc });
    r.axe = await page.evaluate(async () => (await axe.run(document, { resultTypes: ["violations", "incomplete"] })));
    r.axeViolations = r.axe.violations.map((v) => `${v.impact} ${v.id} (${v.nodes.length}): ${v.nodes.slice(0, 3).map((n) => n.target.join(" ") + (n.any?.[0]?.data?.contrastRatio ? ` ratio=${n.any[0].data.contrastRatio} fg=${n.any[0].data.fgColor} bg=${n.any[0].data.bgColor}` : "")).join(" | ")}`);
    r.axeIncomplete = r.axe.incomplete.map((v) => `${v.id} (${v.nodes.length})`);
    delete r.axe;
  }
  // En una captura de página completa, las imágenes lazy o con decoding="async" que no han pasado por
  // la ventana salen en blanco: se fuerzan a cargar y decodificar antes de capturar (las medidas ya están tomadas).
  await page.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(out, `${name}-full.png`), fullPage: true });
  summary[name] = { ...r, errors, failed, externalBlocked: external.length, requests: requests.length };
  await ctx.close();
}

// Interacciones: teclado, menú móvil, galería, anclas
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "load" });
  const stops = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    stops.push(await page.evaluate(() => {
      const e = document.activeElement; if (!e || e === document.body) return "body";
      const cs = getComputedStyle(e);
      const ring = cs.outlineStyle !== "none" && cs.outlineWidth !== "0px" ? `outline ${cs.outlineWidth} ${cs.outlineStyle}` : (cs.boxShadow !== "none" ? "box-shadow" : "SIN-INDICADOR");
      return `${e.tagName.toLowerCase()}${e.getAttribute("href") ? "[" + e.getAttribute("href") + "]" : ""} "${(e.getAttribute("aria-label") || e.innerText || e.title || "").replace(/\s+/g, " ").trim().slice(0, 40)}" ${ring}`;
    }));
  }
  const kb = { tabStops: stops };
  // Galería: ¿se puede abrir con teclado? ¿qué pasa con Escape?
  kb.galleryFocusable = await page.evaluate(() => [...document.querySelectorAll("#galeria [class*='cursor-pointer']")].map((e) => `${e.tagName.toLowerCase()} tabindex=${e.getAttribute("tabindex")} role=${e.getAttribute("role")} name=${e.getAttribute("aria-label") ?? ""}`));
  // Abrir con teclado si se puede (enfocar el primer elemento de la galería y pulsar Enter); si no, con ratón
  const primero = "#galeria [aria-label^='Ampliar'], #galeria .cursor-pointer >> nth=0";
  const abrirModal = async () => {
    await page.focus(primero).catch(() => {});
    const conTeclado = await page.evaluate(() => document.activeElement?.closest("#galeria") !== null && document.activeElement !== document.body);
    if (conTeclado) await page.keyboard.press("Enter"); else await page.click(primero);
    await page.waitForTimeout(400);
    return conTeclado;
  };
  const openedByKeyboard = await abrirModal();
  kb.openedWith = openedByKeyboard ? "teclado (Enter)" : "ratón";
  kb.modalOpen = await page.evaluate(() => {
    const m = document.querySelector('[role="dialog"]') || document.querySelector("#galeria .fixed"); if (!m) return null;
    const btn = m.querySelector("button");
    return { role: m.getAttribute("role"), ariaModal: m.getAttribute("aria-modal"), labelledby: m.getAttribute("aria-labelledby"), active: document.activeElement?.tagName.toLowerCase() + " " + (document.activeElement?.getAttribute("aria-label") || document.activeElement?.innerText || "").slice(0, 30), closeName: btn ? (btn.getAttribute("aria-label") || btn.innerText || btn.querySelector("title,.sr-only")?.textContent || "(sin nombre)") : null, bodyOverflow: getComputedStyle(document.body).overflow };
  });
  await page.screenshot({ path: path.join(out, "modal-open.png") });
  // Radix desmonta el diálogo al acabar la animación de salida: se espera hasta 1,5 s a que desaparezca
  const esperarCierre = () => page.waitForFunction(() => !(document.querySelector('[role="dialog"]') || document.querySelector("#galeria .fixed")), null, { timeout: 1500 }).catch(() => {});
  await page.keyboard.press("Escape");
  await esperarCierre();
  kb.modalAfterEscape = await page.evaluate(() => !!(document.querySelector('[role="dialog"]') || document.querySelector("#galeria .fixed")));
  kb.focusAfterClose = await page.evaluate(() => `${document.activeElement?.tagName.toLowerCase()} ${document.activeElement?.getAttribute("aria-label") ?? ""}`);
  // Si Escape no lo cerró, se recarga la página para poder probar el clic fuera del modal
  if (kb.modalAfterEscape) await page.goto(url, { waitUntil: "load" });
  await abrirModal();
  await page.mouse.click(10, 400);
  await esperarCierre();
  kb.modalAfterBackdropClick = await page.evaluate(() => !!(document.querySelector('[role="dialog"]') || document.querySelector("#galeria .fixed")));
  // Ancla con ñ
  await page.goto(url, { waitUntil: "load" });
  await page.click("footer a[href='#reseñas']");
  await page.waitForTimeout(1200);
  kb.anchorResenas = await page.evaluate(() => ({ hash: location.hash, top: Math.round(document.getElementById("reseñas").getBoundingClientRect().top), scrollY: Math.round(scrollY) }));
  summary.interactions = kb;
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 740 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "load" });
  const m = {};
  m.button = await page.evaluate(() => { const b = [...document.querySelectorAll("header button")].find((e) => e.getBoundingClientRect().width > 0); return b ? { name: b.getAttribute("aria-label") || b.innerText || "(sin nombre)", expanded: b.getAttribute("aria-expanded"), controls: b.getAttribute("aria-controls"), size: `${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}` } : null; });
  await page.locator("header button:visible").first().tap();
  await page.waitForTimeout(300);
  m.buttonAfterOpen = await page.evaluate(() => { const b = [...document.querySelectorAll("header button")].find((e) => e.getBoundingClientRect().width > 0); return { name: b?.getAttribute("aria-label"), expanded: b?.getAttribute("aria-expanded"), controlsExists: !!document.getElementById(b?.getAttribute("aria-controls") ?? "__") }; });
  m.navVisible = await page.evaluate(() => [...document.querySelectorAll("header nav")].filter((n) => getComputedStyle(n).display !== "none").map((n) => n.innerText.replace(/\s+/g, " ")));
  await page.screenshot({ path: path.join(out, "mobile-menu-open.png") });
  await page.locator("header nav button:has-text('Galería'), header nav a:has-text('Galería')").last().tap();
  await page.waitForTimeout(1200);
  m.afterTap = await page.evaluate(() => ({ menuOpen: document.querySelectorAll("header nav").length > 1 || [...document.querySelectorAll("header nav")].some((n) => getComputedStyle(n).display !== "none"), galeriaTop: Math.round(document.getElementById("galeria").getBoundingClientRect().top), headerH: Math.round(document.querySelector("header").getBoundingClientRect().height) }));
  summary.mobileMenu = m;
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(out, "summary.json"), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 1));
```

</details>

<details>
<summary><code>pixel-diff.mjs</code> (45 líneas)</summary>

```js
// Compara capturas de página completa de dos URLs y cuenta píxeles distintos.
// Uso: REPO=<repo con node_modules> node pixel-diff.mjs <urlA> <urlB> <carpeta-salida>
// (sharp se toma de las dependencias de next del repo; no hace falta instalar nada)
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const repo = process.env.REPO || process.cwd();
const sharp = require(require.resolve("sharp", { paths: [path.dirname(require.resolve("next/package.json", { paths: [repo] }))] }));
const [a, b, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const res = {};
for (const [name, vp] of Object.entries({ desktop: { width: 1280, height: 800 }, mobile: { width: 375, height: 740 } })) {
  const shots = [];
  for (const [tag, url] of [["antes", a], ["despues", b]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, reducedMotion: "reduce" });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: "load" });
    // Sin animaciones ni transiciones, y el mapa oculto (no se puede cargar aquí)
    await p.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important} iframe{visibility:hidden!important}" });
    // Fuerza la carga y decodificación de todas las imágenes (las lazy o con decoding="async" saldrían en blanco)
    await p.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
    await p.waitForTimeout(800);
    const f = path.join(out, `${name}-${tag}.png`);
    await p.screenshot({ path: f, fullPage: true });
    shots.push(f);
    await ctx.close();
  }
  const [ma, mb] = await Promise.all(shots.map((f) => sharp(f).metadata()));
  if (ma.width !== mb.width || ma.height !== mb.height) { res[name] = `alturas distintas: ${ma.width}x${ma.height} → ${mb.width}x${mb.height} (revisar capturas)`; continue; }
  const [ra, rb] = await Promise.all(shots.map((f) => sharp(f).ensureAlpha().raw().toBuffer()));
  const mask = Buffer.alloc(ra.length);
  let diff = 0;
  for (let i = 0; i < ra.length; i += 4) {
    const d = ra[i] !== rb[i] || ra[i + 1] !== rb[i + 1] || ra[i + 2] !== rb[i + 2];
    if (d) diff++;
    mask[i] = d ? 255 : rb[i] * 0.3; mask[i + 1] = d ? 0 : rb[i + 1] * 0.3; mask[i + 2] = d ? 0 : rb[i + 2] * 0.3; mask[i + 3] = 255;
  }
  if (diff) await sharp(mask, { raw: { width: ma.width, height: ma.height, channels: 4 } }).png().toFile(path.join(out, `${name}-diferencias.png`));
  res[name] = `${ma.width}x${ma.height} píxeles distintos: ${diff}`;
}
await browser.close();
console.log(JSON.stringify(res, null, 1));
```

</details>

<details>
<summary><code>lighthouse.sh</code> (19 líneas)</summary>

```bash
#!/usr/bin/env bash
# Lighthouse (móvil y escritorio) contra una URL local ya servida. Uso: lighthouse.sh <url> <prefijo-salida>
# Requiere TOOLS (con lighthouse instalado). Imprime las cuatro puntuaciones, LCP y peso total.
set -u
URL=$1; PRE=$2
export CHROME_PATH=$(node -e 'console.log(require("playwright").chromium.executablePath())')
for modo in movil escritorio; do
  extra=""; [ $modo = escritorio ] && extra="--preset=desktop"
  node "$TOOLS/node_modules/lighthouse/cli/index.js" "$URL" --quiet $extra \
    --chrome-flags="--headless=new --no-sandbox" \
    --only-categories=performance,accessibility,best-practices,seo \
    --output=json --output-path="$PRE-$modo.json" > /dev/null 2>&1 || { echo "  lighthouse $modo FALLÓ"; continue; }
  node -e '
const r=require(require("path").resolve(process.argv[1])); const c=r.categories, a=r.audits;
const p=(k)=>Math.round(c[k].score*100);
console.log("  "+process.argv[2].padEnd(10), `rendimiento ${p("performance")} | accesibilidad ${p("accessibility")} | buenas prácticas ${p("best-practices")} | SEO ${p("seo")} | LCP ${a["largest-contentful-paint"].displayValue} | peso ${Math.round(a["total-byte-weight"].numericValue/1024)} KiB`);
const op=a["uses-responsive-images"]; if (op && op.details && op.details.overallSavingsBytes) console.log("             imágenes adaptables: ahorro posible", Math.round(op.details.overallSavingsBytes/1024), "KiB");
' "$PRE-$modo.json" $modo
done
```

</details>

<details>
<summary><code>scan-espacios.mjs</code> (15 líneas)</summary>

```js
// Busca palabras pegadas a etiquetas en línea en el HTML generado (JSX recorta los
// espacios que van con un salto de línea junto a una etiqueta).
// Uso: node scan-espacios.mjs .next/server/app/index.html
import { readFileSync } from "node:fs";
const INLINE = "a|span|strong|em|b|i|u|code|time|abbr|mark|small|sup|sub|kbd|label|button";
const html = readFileSync(process.argv[2], "utf8");
const body = html.match(/<body[\s\S]*<\/body>/)[0].replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
const re = new RegExp(`([\\p{L}\\p{N}¿¡,.;:)])(<(?:${INLINE})\\b[^>]*>)|(</(?:${INLINE})>)([\\p{L}\\p{N}(¿¡])`, "gu");
let n = 0;
for (const m of body.matchAll(re)) {
  n++;
  console.log("·", body.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).replace(/\s+/g, " "));
}
console.log(`${process.argv[2]}: ${n} coincidencias`);
process.exitCode = n ? 1 : 0;
```

</details>

<details>
<summary><code>recorte.mjs</code> (13 líneas)</summary>

```js
// Recorta una franja de una captura para mirarla de cerca.
// Uso: REPO=<repo con node_modules> node recorte.mjs <captura.png> <y> <alto> <salida.png>
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const repo = process.env.REPO || process.cwd();
const sharp = require(require.resolve("sharp", { paths: [path.dirname(require.resolve("next/package.json", { paths: [repo] }))] }));
const [src, y, alto, out] = process.argv.slice(2);
const meta = await sharp(src).metadata();
const top = Math.max(0, Math.min(+y, meta.height - 1));
const height = Math.min(+alto, meta.height - top);
await sharp(src).extract({ left: 0, top, width: meta.width, height }).toFile(out);
console.log(`${out}: ${meta.width}x${height} desde y=${top} (captura de ${meta.width}x${meta.height})`);
```

</details>

## 13. Resultados de la ejecución

*Ejecutado el 16-12-2026 en local, sobre `8c69d20`. Las cifras de §13.1 a §13.3 salen de `verificar.sh … final --lighthouse`, `pnpm audit`, `pnpm lint` y `pnpm typecheck`, medidos antes de subir nada. El trabajo se entregó como un único PR (#3, rama `claude/sharp-galileo-chy3mm`), fusionado en `main` el 16-12-2026 con un *merge commit* (`1811507`); lo comprobado en producción está en [§13.7](#137-fusión-y-verificación-en-producción). Sin copiar el teléfono (§0, regla 4).*

### 13.1 Ramas y commits

| PR | Rama | Commit | Archivos | Notas |
|---|---|---|---|---|
| 00 | `audit/00-plan` | `6d8a1c3` | 1 | Este plan |
| 01 | `audit/01-tipografias` | `252d567` | 7 | Fuentes autoalojadas con `next/font/local` (2 `woff2`, licencias OFL y README): el build ya no depende de Google Fonts y las fuentes se aplican |
| 02 | `audit/02-dependencias` | `f407c1e` | 54 | 41 paquetes y 52 archivos sin uso fuera (46 componentes de `ui`, tema, hooks, estilos y manifiestos duplicados); Tailwind y PostCSS al día |
| 03 | `audit/03-calidad` | `3a79040` | 11 | El build vuelve a comprobar tipos y lint; ESLint 9 con `eslint.config.mjs`; scripts `lint` y `typecheck`; clases y comentarios sin uso |
| 04 | `audit/04-estructura-navegacion` | `86747ee` | 4 | Enlaces reales, un solo `h1`, menú móvil con nombre y `aria-expanded`, movimiento reducido |
| 05 | `audit/05-galeria` | `eba204e` | 2 | Un diálogo (Radix) por foto, con teclado, foco y Escape; tarjetas sin bandas blancas |
| 06 | `audit/06-imagenes` | `6a3c824` | 2 | Solo se precarga la foto de portada (`fetchPriority="high"`); la del interior, en diferido |
| 07 | `audit/07-contenido-visible` | `e15eac0` | 5 | Contraste del distintivo, estrellas accesibles, dirección sin duplicar, teléfono pulsable (`lib/site.ts`) y año automático |
| 08 | `audit/08-seo` | `e2a4956` | 8 | Metadatos, `og-image.jpg`, `robots.txt`, sitemap, JSON-LD, `favicon.ico` en la raíz y 404 en español |
| 09 | `audit/09-cabeceras` | `705b927` | 1 | 5 cabeceras de seguridad y sin `X-Powered-By` |
| 10 | `audit/10-docs` | `84c1968` | 2 | README nuevo y nombre del paquete |
| 11 | `audit/11-estado-final` | `f6bb068` | 1 | Esta sección |

Las ramas están apiladas (cada una sale de la anterior) y `git log --oneline 8c69d20..f6bb068` da 12 commits: el plan, PR-01 a PR-10 y el PR-11. Se entregaron juntas en el PR #3 (81 archivos, +6461 −8011 líneas, según GitHub); las ramas `audit/NN` quedaron solo en local, pero sus commits están en `main`.

### 13.2 Cifras finales

| Medida | Antes (`8c69d20`) | Esperado | Obtenido |
|---|---|---|---|
| Build | Ignora tipos y lint | «Linting and checking validity of types» | «Linting and checking validity of types», sin «Skipping» |
| `pnpm lint` / `pnpm typecheck` | Asistente interactivo, exit 1 / 0 errores | 0 / 0 | 0 problemas (exit 0) / 0 errores (exit 0) |
| `pnpm audit` (todas / producción) | 44 / 17 | 4 / 4 (M40) | 4 / 4 (2 altas y 2 moderadas): los mismos avisos de M40 (GHSA-6g55-p6wh-862q, GHSA-r28c-9q8g-f849, GHSA-qx2v-qp2m-jg93, GHSA-fxqj-rqcc-2cmp), todos en `.>next>postcss` |
| Dependencias directas | 58 | 20 | 20 |
| First Load JS de `/` | 114 kB | ≈123 kB | 123 kB |
| axe: escritorio / tableta / móvil / movimiento reducido | 1 / 1 / 2 / 1 | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 (también 0 sin JavaScript) |
| `h1` | 2 | 1 | 1 en todos los escenarios |
| Fotos al abrir en el móvil (`img`) | 8 | 4–5 | 5 (en escritorio y tableta siguen siendo 8) |
| `anim` con movimiento reducido | 2 | 0 | 0 |
| Galería con teclado (Enter, Escape, foco de vuelta, clic fuera) | No | Sí | Sí: Enter abre el visor, el foco va a «Cerrar», Escape y el clic fuera lo cierran y el foco vuelve a la miniatura; el fondo no se desplaza |
| Menú móvil con nombre y `aria-expanded` | No | Sí | Sí: «Abrir menú» (`false`) pasa a «Cerrar menú» (`true`), con `aria-controls` válido |
| Lighthouse móvil (rend. / acces. / b. prácticas / SEO, LCP) | 82 / 90 / 100 / 100, 4,9 s | ≥ 83 / 100 / 100 / 100, ≈4,2 s | 86 / 100 / 100 / 100, 4,2 s (peso de 1171 a 856 KiB) |
| Lighthouse escritorio | 99 / 96 / 100 / 100 | 99 / 100 / 100 / 100 | 99 / 100 / 100 / 100, LCP 0,9 s (peso de 1171 a 1183 KiB) |
| `/robots.txt`, `/sitemap.xml`, `/og-image.jpg`, `/favicon.ico` | 404 | 200 | 200 los cuatro |
| `/no-existe` | 404 en inglés | 404 en español con `noindex` | 404 en español con `noindex` |
| Cabeceras de seguridad | Ninguna propia | 5, sin `X-Powered-By` | 5 en todas las rutas probadas (portada, 404, `robots.txt`, `sitemap.xml`, imagen, favicon y CSS); sin `X-Powered-By` |
| SEO | Sin canónica, Open Graph ni datos estructurados | Como PR-08 | Canónica y `og:url` en `https://museoetnologico.es`, Open Graph y Twitter, JSON-LD `Museum` con teléfono en E.164 y 3 bloques de horario, `robots.txt` y sitemap con esa URL, sin `generator` |
| Texto visible | — | Solo los cambios de PR-07 | Solo los de PR-07: «Almodóvar del Río, Córdoba» en «Ubicación», dirección sin repetir en contacto y pie, y «© 2026» |
| Espacios pegados | 0 | 0 | 0 |
| Píxeles distintos en los PR sin cambio visible (02, 03, 04, 06, 08, 09 y 10) | — | 0 | 0 |
| Altura de la página (escritorio / móvil) | 5327 / 9841 px | Menor (PR-01, PR-05 y PR-07) | 5187 / 9419 px |
| Teléfono en Markdown y en mensajes de commit | — | Ninguno | Ninguno (salida vacía y `0`) |

### 13.3 Desviaciones respecto al plan

**En el código, ninguna.** Cada commit contiene los archivos previstos y el mensaje del plan. El árbol final solo difiere de la copia de prueba validada en este documento, en el `README.md` (la copia de prueba conserva el antiguo) y en un salto de línea final de `package.json` (el original de `main` tampoco lo tiene).

**Vetos del propietario (§11.1): ninguno.** Se aplicaron los valores por defecto: PR-01 con la tipografía de diseño (no PR-01-B), URLs con ancla (PR-04), fotos a sangre (PR-05), contenido de PR-07 y sin incrustación en iframes (PR-09).

**Observaciones que no estaban en el plan** (ninguna cambia el resultado):

1. **ESLint 9.39.5 sale como obsoleto** («no longer supported») al instalarlo. Se mantiene ESLint 9, como indica el plan: `eslint-config-next@15.5.29` admite ESLint `^7.23 || ^8 || ^9`, no la 10. Se resuelve con Next 16 (§11.4).
2. **Las tipografías no tienen familia genérica de reserva.** El CSS que genera `next/font/local` acaba en `"playfair Fallback"` y `"sourceSans Fallback"`, sin `serif` ni `sans-serif` detrás. Con las fuentes autoalojadas solo se notaría si fallase su descarga. Mejora opcional: añadir `fallback: ["serif"]` y `fallback: ["sans-serif"]` a las dos llamadas a `localFont` de `app/layout.tsx`. No se aplicó porque no estaba en el plan.
3. **La captura `modal-open.png` de PR-05 muestra una franja blanca de unos 22 px arriba.** Es un artefacto de la captura, no un fallo del sitio: la cabecera sigue en `top = 0` y la página aún se desplazaba por `scroll-behavior: smooth` (`scrollY` 1622 a los 400 ms y 1791 a los 1,9 s). Con `scroll-behavior: auto`, o esperando 1,9 s, la captura sale limpia. No se modificó `museo-audit.mjs`.
4. **pnpm avisa «Ignored build scripts: @tailwindcss/oxide».** Ya ocurría con el código original y es inofensivo: Tailwind usa binarios precompilados.
5. **`pnpm audit` sale con código 1** mientras queden los 4 avisos de M40. Es lo esperado hasta pasar a Next 16.

### 13.4 Lo que no se pudo comprobar

- **El mapa de Google.** `www.google.com` está bloqueado en este entorno: el proxy rechaza esas conexiones (12 por cada pasada normal de `verificar.sh`) y las capturas lo muestran en blanco, también en el código original. La CSP de PR-09 solo limita `frame-ancestors`, `object-src`, `base-uri` y `form-action`, así que no restringe lo que la página incrusta. Tampoco se pudo ver el mapa en producción desde este entorno (§13.7): debe comprobarlo el propietario en el navegador.
- **Vista previa de Vercel.** La *preview* de la rama no se pudo abrir desde el entorno donde se trabajó (sus dominios están bloqueados). El check de Vercel de la rama estaba en verde; las rutas, cabeceras y metas de PR-08 y PR-09 se comprobaron en producción justo después de fusionar (§13.7).
- **Otros navegadores y dispositivos.** Solo se probó Chromium (Playwright), a 375, 768 y 1280 px. No Safari, Firefox ni móviles reales.
- **Lectores de pantalla** (NVDA, VoiceOver, TalkBack). Solo axe y la estructura accesible (roles, nombres y foco).
- **Vista previa al compartir** (Facebook, WhatsApp, X) y prueba de resultados enriquecidos de Google. Solo se validó que el JSON-LD es JSON correcto y que sus datos coinciden con la página.
- **Lighthouse.** Es una sola pasada contra `next start` en local, no contra Vercel, y varía de una ejecución a otra. Sirve para comparar «antes» y «después» medidos en la misma ejecución, no como dato de campo.
- **Registros de Vercel** (el despliegue fallido de `84e5f58`).

### 13.5 Pendiente del propietario

- **Publicación.** Hecha: el propietario autorizó subir la rama `claude/sharp-galileo-chy3mm`, abrir el PR #3 y fusionarlo en `main` (16-12-2026). Las ramas `audit/NN` quedaron solo en local.
- **Limpieza de ramas.** Cuando se fusione la actualización de este documento, se puede borrar la rama `claude/sharp-galileo-chy3mm` (la usó el PR #3 y la usa esa actualización) desde la página del PR, junto a las dos ramas de Dependabot de §11.2 (P3). El entorno donde se hizo el trabajo no puede borrar ramas remotas: la API y `git push --delete` devuelven 403.
- **Servicios externos (§11.2).** Siguen abiertas todas las acciones:
  - P1: activar la renovación automática del dominio.
  - P2: comprobar «Valid Configuration» de `museoetnologico.es` y `www` en Vercel.
  - P3: abrir el log del despliegue fallido de `84e5f58`, decidir sobre el alias `museo-etnologico-web.vercel.app`, activar las alertas de Dependabot y borrar las dos ramas remotas ya fusionadas.
  - Después de fusionar: la galería, el menú móvil, `robots.txt`, `sitemap.xml`, la 404 y las cabeceras ya se comprobaron en producción (§13.7). Falta el mapa de Google, que debe mirar el propietario en el navegador.
  - Hoy las alertas de Dependabot siguen desactivadas en el repositorio: la API responde 403 («Dependabot alerts are disabled for this repository»).
- **Contenido (§11.3).** Confirmar «CC-431» (¿A-431?), horarios, precio e instalaciones adaptadas, reseñas y nota 4.8, la URL de la página de Facebook, el parámetro `pb` del mapa, el pie de la foto 2, las mayúsculas de los títulos y el texto de «Nuestra Historia».
- **Mejoras futuras (§11.4).** Imágenes adaptables (unos 430 KiB menos en el móvil), Next 16 (quita los 4 avisos de `pnpm audit`) y un `LICENSE`.

### 13.6 Cómo se fusionó

Se abrió un único PR (#3) desde `claude/sharp-galileo-chy3mm` y se fusionó con *merge commit*, que conserva los 12 commits (uno por cambio lógico) y permite deshacerlo todo con `git revert -m 1 1811507`. Con *squash* se habría perdido el historial por cambio.

### 13.7 Fusión y verificación en producción

El PR #3 (`claude/sharp-galileo-chy3mm` → `main`, 12 commits) se fusionó el 16-12-2026 con el *merge commit* `1811507`. Antes de fusionar, el check de Vercel de la rama estaba en verde y GitHub marcaba el PR como limpio (`clean`). La *preview* de la rama no se pudo abrir desde la sesión (§13.4); la comprobación se hizo en producción justo después del despliegue, que unos 40 s después de fusionar ya servía la versión nueva:

| Comprobación en `museoetnologico.es` | Resultado |
|---|---|
| Despliegue de Vercel del commit de fusión | correcto («Deployment has completed», entorno Production) |
| Rutas | `/`, `/robots.txt`, `/sitemap.xml`, `/og-image.jpg`, `/favicon.ico` y `/favicon/site.webmanifest`: 200, con el tipo de contenido correcto |
| `/no-existe` | 404 en español con `noindex` |
| Cabeceras de `/` | Las 5 de PR-09: `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin`, `x-frame-options: DENY`, `permissions-policy: camera=(), microphone=(), geolocation=()` y `content-security-policy: frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'`. Además la `strict-transport-security` de Vercel y `cache-control: public, max-age=0, must-revalidate`; sin `X-Powered-By` |
| Redirecciones | `http://museoetnologico.es` y `https://www.museoetnologico.es` → 308 a `https://museoetnologico.es/`; `http://www.museoetnologico.es` → 308 a `https://www.museoetnologico.es/` y de ahí al dominio principal |
| Metadatos | Canónica y `og:url` en `https://museoetnologico.es`, `og:image` (`/og-image.jpg`), `og:locale` `es_ES`, `og:type` y `twitter:card`; sin `generator`; `robots.txt` y sitemap con esa URL |
| Contenido | JSON-LD `Museum` con teléfono y 3 bloques de horario; 2 enlaces `tel:`; «Almodóvar del Río, Córdoba»; pie «© 2026»; un solo `h1` |
| Tipografías | 2 `woff2` servidas como `font/woff2` con `cache-control: public,max-age=31536000,immutable`; `h1` y `h2` en Playfair Display y los párrafos en Source Sans 3 (familias calculadas y cargadas en el navegador) |
| Navegador (Chromium, `museo-audit.mjs`) | axe: 0 violaciones en escritorio, tableta, móvil, sin JavaScript y con movimiento reducido; 0 errores de consola y 0 peticiones fallidas; 0 desbordamiento horizontal; fotos al abrir: 8 (escritorio), 8 (tableta) y 5 (móvil); galería con teclado (Enter la abre, Escape y el clic fuera la cierran, el foco vuelve a la miniatura); menú móvil «Abrir menú» (`false`) → «Cerrar menú» (`true`) |
| Lighthouse (una sola pasada contra producción) | Móvil 90 / 100 / 100 / 100, LCP 2,9 s, 850 KiB; escritorio 100 / 100 / 100 / 100, LCP 0,6 s, 1176 KiB. No es comparable con las cifras locales de §13.2, y se midió sin el mapa de Google, que desde este entorno no carga |
| Alertas de Dependabot | No se pudieron contar: están desactivadas en el repositorio (la API responde 403). Sigue pendiente §11.2 (P3) |

Sigue sin comprobarse lo indicado en §13.4: el mapa de Google, Firefox, Safari, móviles reales, las vistas previas al compartir, los lectores de pantalla y los registros del despliegue fallido de `84e5f58`.

Dos avisos de la comprobación no son del sitio. La advertencia `postMessage` de la consola sale porque axe intenta hablar con el iframe del mapa, que aquí está bloqueado. Y la entrada `csp …/webpack-….js` del escenario sin JavaScript es la forma en que Chrome etiqueta un script que no se ejecuta con JavaScript desactivado (también sale con el código original). El script de verificación de §12 ya los filtra.
