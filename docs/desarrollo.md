# Desarrollo

Cómo abrir la web en tu ordenador, comprobarla, publicarla y documentarla. El diseño del código está en [Arquitectura](arquitectura.md).

- [Abrirla](#abrirla)
- [Comprobarla](#comprobarla)
- [Publicarla](#publicarla)
- [Dependencias](#dependencias)
- [Versiones](#versiones)
- [Capturas de la documentación](#capturas-de-la-documentación)
- [Normas](#normas)

## Abrirla

Con **Node.js 22** y **pnpm 10**. La versión de pnpm está fijada en `package.json`; con `corepack enable` se usa esa sola.

| Orden | Qué hace |
| --- | --- |
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Abre la web en <http://localhost:3000>, y la recarga al guardar |
| `pnpm build` | La compila como en producción |
| `pnpm start` | Sirve lo compilado |

## Comprobarla

```bash
pnpm lint
pnpm typecheck
pnpm build
```

`pnpm build` falla si hay errores de tipos o de estilo, así que nada roto llega a publicarse.

A mano conviene mirar, después de un cambio visible: el ancho de un móvil (375 píxeles), el recorrido con la tecla Tab, el visor de fotos y la letra del navegador al 150 %.

## Publicarla

Está en [Vercel](https://vercel.com), conectado a este repositorio:

- Cada cambio que llega a `main` se publica solo en [museoetnologico.es](https://museoetnologico.es).
- Cada rama tiene su vista previa, con su propia dirección.

No usa variables de entorno ni claves. `www.museoetnologico.es` redirige al dominio principal, y eso se configura en Vercel.

## Dependencias

Dependabot propone cada semana, sin saltos de versión mayor, un cambio con Next.js y React y otro con el resto. Los avisos de seguridad llegan aparte, en cuanto salen.

## Versiones

Tres números, como **2.0.1**: rediseño, novedades y arreglos. El [historial](../CHANGELOG.md) explica cuándo sube cada uno.

Para publicar una:

1. Sube `version` en `package.json`.
2. Añade la versión al principio de `CHANGELOG.md`, con su fecha y lo que cambia para quien visita la web.
3. Cambia **Versión actual** en el `README.md`.
4. Comprueba que todo coincide:

   ```bash
   .github/scripts/version.py check
   ```

5. Llévalo a `main`: GitHub crea la versión con sus novedades. Cada número se publica una sola vez.

Cambiar un horario o una foto no necesita una versión nueva.

## Capturas de la documentación

```bash
pnpm build && pnpm start
node scripts/capturas/capturas.mjs http://localhost:3000
```

Hace las capturas de ordenador y de móvil y compone la portada. La primera vez descarga Playwright en una carpeta temporal: no se añade al proyecto.

Las reseñas no salen en las capturas, porque llevan el nombre de quien las escribió. `.github/scripts/check-docs.py` avisa de enlaces rotos y de imágenes que sobran.

## Normas

- Lo que se añada tiene que verse bien desde 320 píxeles de ancho, recorrerse con el teclado y cumplir el contraste AA.
- Las fotos, en WebP y con su descripción.
- Los colores, desde las variables de `app/globals.css`.
- El horario y la dirección, iguales en la página y en los datos para buscadores.
