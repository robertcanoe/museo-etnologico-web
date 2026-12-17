# Tipografía

Fuente autoalojada que carga `app/layout.tsx` con `next/font/local`. Es la misma que sirve
Google Fonts (subconjunto latino, fuente variable), copiada aquí para que el build no dependa de la red.
Se usa para todo el texto y también para los títulos (token `--font-heading` de `app/globals.css`).

| Archivo | Familia | Pesos | Origen | Licencia |
|---|---|---|---|---|
| `source-sans-3-latin-variable.woff2` | Source Sans 3 | 200–900 | Google Fonts (`sourcesans3/v20`, subconjunto latin) | SIL Open Font License 1.1 (`OFL-SourceSans3.txt`) |

El subconjunto latino incluye las letras del español (á, é, í, ó, ú, ü, ñ, ¿, ¡) y el símbolo €.

Para actualizarla, abre en un navegador la hoja de estilos de Google Fonts (por ejemplo
`https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@200..900&display=swap`),
copia la URL `.woff2` del bloque `/* latin */` y sustituye el archivo.
