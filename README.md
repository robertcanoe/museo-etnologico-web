<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/capturas/portada-dark.webp">
    <img src="docs/capturas/portada-light.webp" alt="Museo Etnológico, la historia viva de Almodóvar del Río. La web en un ordenador y en un móvil">
  </picture>
</p>

# Museo Etnológico de Almodóvar del Río

La web del museo: qué es, qué guarda y todo lo necesario para preparar la visita, en una sola página. Está publicada en [museoetnologico.es](https://museoetnologico.es).

[![Documentación](https://github.com/robertcanoe/museo-etnologico-web/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/robertcanoe/museo-etnologico-web/actions/workflows/ci.yml)
[![Versión](https://img.shields.io/github/v/release/robertcanoe/museo-etnologico-web?label=versi%C3%B3n&color=8B4A2B)](https://github.com/robertcanoe/museo-etnologico-web/releases/latest)
![Next.js 15](https://img.shields.io/badge/Next.js-15-000000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8)

Versión actual: **2.0.1** · [Ver la web](https://museoetnologico.es) · [Novedades](CHANGELOG.md) · [Documentación](docs/README.md)

## Qué hay en la web

| Parte | Qué encuentra quien la visita |
| --- | --- |
| **Portada** | El museo de un vistazo, con acceso directo a la visita y a la galería |
| **Sobre el museo** | Su historia, su misión y dónde está |
| **Galería** | Las colecciones, en fotos que se amplían |
| **Reseñas** | Lo que cuentan los visitantes en Google |
| **Contacto** | Horario, precio, teléfono, mapa y cómo llegar |

Funciona igual en el móvil y en el ordenador, con teclado y con lector de pantalla, y con la letra del navegador ampliada hasta el 150 %.

## Empezar

Con Node.js 22 y pnpm 10:

```bash
git clone https://github.com/robertcanoe/museo-etnologico-web.git
cd museo-etnologico-web
pnpm install
pnpm dev
```

Se abre en <http://localhost:3000>. ¿Solo quieres cambiar un horario, un precio o una foto? En [Cambiar el contenido](docs/contenido.md) está dónde se toca cada cosa.

## Documentación

| Para el día a día | Por dentro |
| --- | --- |
| [La web, parte por parte](docs/guia.md), con capturas | [Arquitectura](docs/arquitectura.md) |
| [Cambiar el contenido](docs/contenido.md) | [Desarrollo y publicación](docs/desarrollo.md) |
| [Historial de versiones](CHANGELOG.md) | [Informes](docs/README.md#informes) |

Hecha por [Roberto Cano Estévez](https://robertcanoe.dev). Las fotos y los textos son del Museo Etnológico de Almodóvar del Río; la tipografía, Source Sans 3, tiene licencia [SIL Open Font License](app/fonts/README.md).

**Sin licencia:** todos los derechos reservados. El código se puede leer, pero no reutilizar.
