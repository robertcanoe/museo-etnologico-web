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
