# Cambiar el contenido

Dónde se toca cada cosa y cómo se publica. Todo el texto está en español en los propios ficheros, así que basta con buscar la frase y cambiarla.

- [Cómo se publica un cambio](#cómo-se-publica-un-cambio)
- [Horario](#horario)
- [Precio y otra información](#precio-y-otra-información)
- [Teléfono](#teléfono)
- [Dirección](#dirección)
- [Fotos de la galería](#fotos-de-la-galería)
- [Portada y foto del interior](#portada-y-foto-del-interior)
- [Reseñas](#reseñas)
- [Textos](#textos)
- [Lo que sale en Google y en las redes](#lo-que-sale-en-google-y-en-las-redes)

## Cómo se publica un cambio

1. En GitHub, abre el fichero y pulsa el lápiz.
2. Cambia lo que haga falta y pulsa **Commit changes**. Lo más seguro es elegir una rama nueva: Vercel prepara una vista previa con su propia dirección.
3. Cuando llega a la rama `main`, la web se actualiza sola en un par de minutos.

Si algo sale mal, la versión anterior sigue publicada hasta que la nueva se construye bien.

## Horario

Está en **dos sitios**, y tienen que decir lo mismo:

| Fichero | Para qué |
| --- | --- |
| [`components/contact.tsx`](../components/contact.tsx) | Lo que se lee en la web |
| [`app/page.tsx`](../app/page.tsx), en `openingHoursSpecification` | Lo que leen Google y otros buscadores |

En el segundo, los días van en inglés y las horas con dos cifras: `09:30`.

## Precio y otra información

En [`components/contact.tsx`](../components/contact.tsx), al final, en **Información para Visitantes**. El precio sale dos veces: en el título y en la frase.

## Teléfono

Solo en [`lib/site.ts`](../lib/site.ts), en sus dos formas: como se lee y como se marca. De ahí lo toman la web y los buscadores.

## Dirección

| Fichero | Dónde |
| --- | --- |
| [`components/contact.tsx`](../components/contact.tsx) | Tarjeta **Ubicación**, botón **Cómo llegar** y mapa |
| [`components/footer.tsx`](../components/footer.tsx) | Pie de la página |
| [`app/page.tsx`](../app/page.tsx), en `address` y `geo` | Buscadores |

## Fotos de la galería

1. Prepara la foto en formato **WebP**, con un ancho máximo de unos 1600 píxeles. Se publica tal cual, sin reducirla.
2. Súbela a la carpeta [`public`](../public), con un nombre sin espacios ni tildes.
3. Añádela a la lista `galleryImages` de [`components/gallery.tsx`](../components/gallery.tsx):

   ```ts
   {
     id: 7,
     src: "/foto-radios.webp",
     alt: "Radios antiguas sobre una mesa",
     title: "Colección de radios",
   },
   ```

`title` es lo que se lee sobre la foto, y `alt`, la descripción para quien no puede verla. La primera de la lista sale en grande.

## Portada y foto del interior

Son `foto-entrada-header.webp` y `foto-interior.webp`, en [`public`](../public). Súbelas con el mismo nombre y no hará falta tocar nada más.

## Reseñas

La lista `googleReviews` de [`components/reviews.tsx`](../components/reviews.tsx). Se copian a mano de Google Maps, sin cambiarles el texto. La nota media está en el mismo fichero: conviene revisarla de vez en cuando.

## Textos

| Texto | Fichero |
| --- | --- |
| Título y frase de la portada | [`components/hero.tsx`](../components/hero.tsx) |
| Historia, misión y comunidad | [`components/about.tsx`](../components/about.tsx) |
| Pie y redes sociales | [`components/footer.tsx`](../components/footer.tsx) |
| Menú | [`components/header.tsx`](../components/header.tsx) |

## Lo que sale en Google y en las redes

El título y la descripción están en [`app/layout.tsx`](../app/layout.tsx). La imagen que aparece al compartir el enlace es `public/og-image.jpg`, de 1200 por 630 píxeles.
