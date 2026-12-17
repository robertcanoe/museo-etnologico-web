# Plan de mejora visual — Museo Etnológico (museo-etnologico-web)

- **Sitio:** https://museoetnologico.es.
- **Repositorio:** `museo-etnologico-web`, del propietario.
- **Código de partida:** `main` en `1811507` («Auditoría técnica: build fiable, accesibilidad, SEO y cabeceras de seguridad (#3)», 16-12-2026). Es también `origin/main` al escribir este plan.
- **Fecha:** 17-12-2026.
- **Este documento:** rama local `design/00-plan`. Las ramas `design/01` a `design/15` se crean al ejecutar el plan (§7).
- **Alcance:** solo lo visual (composición, jerarquía, tipografía, color, espaciado, tratamiento de las fotos, componentes, movimiento y móvil). SEO, arquitectura, dependencias y rendimiento quedan fuera, salvo para no empeorarlos (§5).
- **Método:**
  - Capturas de la web actual a 375 y 1280 px con densidad 2, sin animaciones y con el mapa de Google simulado (aquí no carga). Medidas de 320 a 1536 px.
  - Mediciones en navegador sin interfaz:
    - contraste de cada texto sobre los píxeles reales de su fondo;
    - tamaños de texto, zonas táctiles, indicador de foco y longitud de línea;
    - portada en 14 tamaños de pantalla, espacio al saltar a un ancla y fondos de sección;
    - recortes de las fotos y desbordamiento horizontal.
  - Además, axe y la auditoría de la web en 5 escenarios, con las herramientas de la auditoría técnica (§12).
  - Entrevista con el propietario (fase 3). Después se prototiparon y midieron tres direcciones visuales en copias desechables (fase 4), y el propietario eligió la A («Refresco», §3).
  - Cada PR de §7 se aplica y verifica en una copia limpia desde `1811507` antes de escribirlo aquí, así que el código del plan es el probado.
- **Comprobado:** lo que mide §9 en Chromium (Playwright): build, lint y tipos; axe; contraste; tamaños; zonas táctiles; foco; teclado; sin JavaScript; movimiento reducido; anchos de 320 a 1536 px; píxeles por zona; peso y Lighthouse antes y después.
- **No comprobado:**
  - el mapa de Google y el enlace «Cómo llegar», porque google.com está bloqueado en este entorno;
  - Safari, Firefox y dispositivos reales;
  - lectores de pantalla;
  - producción.

  Detalle en §9.5.

## Índice

0. [Instrucciones para quien ejecute el plan](#0-instrucciones-para-quien-ejecute-el-plan)
1. [Estado visual actual](#1-estado-visual-actual)
2. [Diagnóstico](#2-diagnóstico)
3. [Dirección elegida y valores de diseño](#3-dirección-elegida-y-valores-de-diseño)
4. [Cambios y prioridades](#4-cambios-y-prioridades)
5. [Qué no se toca y qué queda fuera de alcance](#5-qué-no-se-toca-y-qué-queda-fuera-de-alcance)
6. [Archivos que se modifican](#6-archivos-que-se-modifican)
7. [PRs con los pasos exactos](#7-prs-con-los-pasos-exactos)
8. [Dependencias](#8-dependencias)
9. [Pruebas](#9-pruebas)
10. [Criterios de finalización](#10-criterios-de-finalización)
11. [Decisiones del propietario y vetos](#11-decisiones-del-propietario-y-vetos)
12. [Anexo: herramientas de verificación](#12-anexo-herramientas-de-verificación)
13. [Resultados de la ejecución](#13-resultados-de-la-ejecución)

## 0. Instrucciones para quien ejecute el plan

Este plan se ejecuta de principio a fin sin volver a investigar. Las decisiones de diseño están cerradas (§3 y §11) y cada PR trae el código probado, los comandos y el resultado esperado con cifras. Antes de empezar, aplicar los vetos que haya indicado el propietario (§11.2).

### Reglas

1. **Si algo no coincide con el plan, parar y preguntar.** No improvisar alternativas ni corregir el plan sobre la marcha. Cuenta como «no coincide»:
   - `origin/main` ya no está en `1811507`, o el árbol de trabajo no está limpio al empezar;
   - un texto que hay que reemplazar no existe o aparece más de una vez;
   - un comando da otro resultado o sale con otro código;
   - aparece un error o un aviso nuevo en el build, el lint, los tipos o la consola del navegador;
   - una zona que debe quedar idéntica da más de 0 píxeles distintos o cambia de alto;
   - una cifra se aleja de la esperada:
     - cualquier diferencia en las cifras exactas: píxeles, alturas, número de textos, paradas de foco, zonas táctiles, `h1`;
     - más de 2 KiB en un peso;
     - en Lighthouse, lo que indica §10;
   - axe da alguna infracción;
   - un texto queda por debajo del contraste AA, o por debajo de 16 px en el móvil;
   - una zona táctil queda por debajo de 44 px;
   - para aplicar un cambio parece necesario:
     - añadir una dependencia;
     - tocar `next.config.mjs`;
     - cambiar un texto, un enlace existente o una foto;
     - modificar un archivo que §6 no menciona;
   - el teléfono aparece en una salida sin enmascarar, o la comprobación de privacidad (regla 5) no da vacío y `0`.

   Una diferencia solo de sangría o de espacios en blanco al editar no cuenta.
2. **Nada remoto: sin push, sin PR y sin merge.** Solo commits locales.
   - Una rama por PR (`design/NN-nombre`), cada una creada desde la anterior. No se fusionan entre sí.
   - Al terminar, la rama de desarrollo de la sesión avanza por fast-forward hasta la última rama, y nada más. En la sesión que escribió este plan era `claude/busy-knuth-gw33j8`; se usa la que indique el entorno.
   - Subir ramas, abrir PRs o fusionar: solo si el propietario lo pide expresamente.
3. **Contenido intocable.**
   - No cambian:
     - textos, horarios, precio y dirección;
     - reseñas y la nota 4.8;
     - enlaces existentes, `alt` de las fotos y datos estructurados (`app/page.tsx` no se toca).
   - La única línea de texto nueva es el botón «Cómo llegar» (PR-13, vetable).
   - Lo que toca §11.3 de `AUDIT_AND_IMPROVEMENT_PLAN.md` lo decide el propietario (§11.4). Por ejemplo, las mayúsculas de los títulos.
4. **Fotos reales.**
   - No se sustituye, edita, recorta ni recomprime ningún archivo de `public/`.
   - Los encuadres se ajustan solo con CSS (`object-position`, `aspect-ratio`), sin dejar fuera lo importante de cada foto (§3.6).
   - Nada de fotos de archivo ni generadas, ni identidad visual inventada: la «M» provisional se queda.
5. **Datos personales.**
   - El teléfono del museo no se escribe en ningún `.md`, mensaje de commit, PR ni respuesta, aunque salga en el HTML o en una captura. Vive solo en `lib/site.ts`, en el objeto `telefono`.
   - Antes de cada commit se ejecuta esta comprobación. Debe salir vacía y luego `0`:

     ```bash
     T=$(sed -n 's/.*e164: "+34\(.*\)".*/\1/p' lib/site.ts); V=$(sed -n 's/.*visible: "+34 \(.*\)".*/\1/p' lib/site.ts)
     grep -rlF -e "$T" -e "$V" --include=*.md --exclude-dir=node_modules . ; git log --format=%B origin/main..HEAD | grep -cF -e "$T" -e "$V"
     ```

   - Cualquier salida que pueda contener el teléfono se enmascara con `sed -E 's/\+34[0-9 ]{9,13}/+34 ###/g'`.
   - El nombre y el correo del propietario no van en documentos, commits ni PRs: se escribe «el propietario».
   - Las líneas de atribución de commits y PRs son las que indique el entorno en esa sesión. No se copian de este documento ni de otra sesión.
6. **No ocultar errores.** Si fallan el build, el lint, los tipos o una prueba, no se desactiva la comprobación: parar y preguntar.
7. **Comprobar el resultado real, no solo las herramientas.** En cada PR:
   - mirar las capturas de antes y después de cada zona que cambia;
   - leer el diff del texto visible;
   - revisar el escaneo de espacios pegados.
8. **Medir antes y después en la misma ejecución y en las mismas condiciones:**
   - el mismo Chromium;
   - densidad 2 en lo que se mira y 1 en lo que se mide;
   - mapa simulado y sin animaciones.

   No se comparan cifras de ejecuciones distintas.
9. **Git.** Identidad `Claude <noreply@anthropic.com>`; se comprueba con `git config user.name` y `git config user.email`. Mensajes en español: el asunto y el cuerpo de §7 y, al final, las líneas de atribución vigentes.
10. **Procesos.** Parar solo los que haya arrancado uno mismo, por su PID.
11. **Configuración sensible.** No se tocan:
    - variables de entorno ni secretos;
    - los ajustes de Vercel ni los del dominio;
    - las 5 cabeceras de seguridad de `next.config.mjs`.

## 1. Estado visual actual

Medido sobre `1811507`, servido en local con `next start` y medido en Chromium con Playwright 1.63 y axe-core 4.14.1. Las capturas se toman con ventanas de 375×740 y 1280×800.

### 1.1 Qué es

Es una página única:
- cabecera fija;
- portada (`#inicio`);
- «Sobre el Museo» (`#sobre-nosotros`);
- «Galería» (`#galeria`);
- «Lo que dicen nuestros visitantes» (`#reseñas`);
- «Información de Contacto» (`#contacto`);
- pie.

Además hay una página 404.

| Zona | Alto a 375 px | Alto a 1280 px |
|---|---|---|
| Cabecera (fija) | 77 | 77 |
| Portada | 740 (alto de la ventana) | 800 (alto de la ventana) |
| Sobre el museo | 2068 | 1006 |
| Galería | 2028 | 876 |
| Reseñas | 1910 | 1058 |
| Contacto | 1896 | 1070 |
| Pie | 777 | 377 |
| **Página completa** | **9419** | **5187** |

### 1.2 Color

La paleta es la gris de shadcn, oklch sin croma:

| Token | Valor | Equivale a | Uso |
|---|---|---|---|
| `--background` | `oklch(1 0 0)` | #ffffff | Fondo |
| `--foreground` | `oklch(0.145 0 0)` | #0a0a0a | Texto |
| `--primary` | `oklch(0.205 0 0)` | #171717 | Títulos, botones, logotipo y pie |
| `--secondary`, `--muted`, `--accent` | `oklch(0.97 0 0)` | #f5f5f5 | Al 30 % (#fcfcfc), fondo de «Sobre el museo» y «Reseñas» |
| `--muted-foreground` | `oklch(0.556 0 0)` | #737373 | Párrafos, subtítulos y textos secundarios |
| `--border` | `oklch(0.922 0 0)` | #e5e5e5 | Bordes |
| `--ring` | `oklch(0.708 0 0)` | #a1a1a1 | Foco, al 50 % |

- **Fuera de la paleta:**
  - el distintivo «4.8 en Google» en `green-700` (#008236), con el texto blanco a 4,95:1;
  - las estrellas en `yellow-500` (#f0b100): 1,91:1 sobre blanco y 2,59:1 sobre el verde del distintivo.
- **Fondos de sección:** #fcfcfc y #ffffff alternos (1,03:1); el pie, en #171717.
- **Conclusión:** la página se ve como un único bloque blanco con texto gris, y lo único con color es el distintivo verde y las estrellas.

### 1.3 Tipografía

- **Familias.** Los títulos van en Playfair Display (`font-serif`, pesos 600 y 700) y el texto en Source Sans 3. Las dos están autoalojadas con `next/font/local`: 38 460 + 28 804 bytes, 66 KiB al cargar.
- **Variedad.** Hay 16 combinaciones de familia, tamaño, interlineado y peso a 1280 px.
- **Tamaños:**
  - h1 de 36, 60 y 72 px (`text-4xl md:text-6xl lg:text-7xl`);
  - h2 de 30 y 36 px y h3 de 24 px;
  - títulos de tarjeta de 20 px, con peso 700 en «Sobre el museo» y 600 en «Contacto»;
  - autores de las reseñas en 18/600 y títulos del pie en 18/700;
  - texto de 16 px.
- **Textos pequeños.** A 375 px hay **22 textos de menos de 16 px**:
  - 9 de 12 px: las fechas de las reseñas, «Publicado en Google Maps» y «Almodóvar del Río» en la cabecera;
  - 13 de 14 px: los botones, «en Google», la información para visitantes y el pie.
- **Longitud de línea.** Lo recomendado son 45–75 caracteres. Hoy, en «Nuestra Historia» y en los subtítulos hay 87–89 a 1280 px y hasta 108 a 1536 px. Las reseñas llegan a 96–102 a 1536 px. El subtítulo de «Sobre el museo» deja una palabra suelta en la última línea a 1280 y 1536 px.

### 1.4 Espaciado y anchura

- **Contenedor.** Es `container mx-auto px-4`: el contenido llega a 1248 px de ancho con una ventana de 1280 y a 1504 px con una de 1536.
- **Secciones.** Tienen 80 px arriba y abajo (`py-20`) en cualquier ancho. Los encabezados de sección, 64 px debajo (`mb-16`).
- **Cabecera.** Mide 77 px (`py-4`), con los enlaces del menú separados por `space-x-8`.

### 1.5 Componentes

- **Botones.** Miden 36 px (`h-9`) y 40 px (`h-10`) de alto, con texto de 14 px, y hay tres implementaciones: `Button`, el enlace «Ver en el mapa» y el enlace «Ver todas las reseñas en Google».
- **Esquinas.** Piezas equivalentes usan tres radios:
  - 8 px en los botones y el mapa;
  - 10 px en las fotos y el logotipo;
  - 14 px en las tarjetas.
- **Sombras.** Las tarjetas tienen borde y sombra (`shadow-sm`), y la foto del interior, `shadow-lg`.
- **Portada.** El botón principal es casi negro (#171717) sobre la foto oscurecida, y pesa menos que el secundario, que tiene borde blanco.
- **Mapa.** Su tarjeta tiene una banda blanca de 24 px arriba y otra abajo, pero ninguna a los lados: el `Card` trae `py-6` y su `CardContent` es `p-0`.

### 1.6 Fotos

- **Portada.**
  - La foto va a pantalla completa (`object-cover`, centrada), con un velo negro uniforme del 40 % y el texto centrado.
  - En el móvil solo se ve la fuente del centro. El cartel «MUSEO ETNOLÓGICO», que está arriba a la izquierda en la foto, aparece a partir de unos 1280 px y cortado.
- **Galería.**
  - Rejilla uniforme de 3×2 con alto fijo (`h-64`) y el título en negrita sobre un degradado negro al 60 %.
  - La proporción que se muestra cambia con el ancho: 1,33 a 375 px, 1,55 a 1280 px y 1,89 a 1536 px.
  - La foto cuadrada de las máquinas de coser pierde el 47 % de su alto a 1536 px y hasta el 58 % entre 640 y 767 px, donde la proporción llega a 2,37.
- **«Sobre el museo».**
  - La foto del interior también tiene alto fijo (`h-80`): se muestra a 1,07 a 375 px, 1,88 a 1280 px y 2,28 a 1536 px.
  - La foto original es de 1,33, así que a 1536 px se pierde el 42 % de su alto.

### 1.7 Movimiento

- **Indicador de scroll.** Tiene dos animaciones continuas, `bounce` y `pulse`. Con «reducir movimiento» se paran (lo resolvió la auditoría).
- **Galería.** Al pasar el ratón por una foto, se amplía (`scale-105`, 300 ms) aunque esté activado «reducir movimiento».
- **Anclas.** El salto a una sección se hace con desplazamiento suave (`scroll-behavior: smooth`), sin animación con «reducir movimiento».

### 1.8 Accesibilidad visual

| Medida | 375 px | 1280 px |
|---|---|---|
| Textos por debajo del contraste AA (percentil 5 sobre el fondo real) | 7 de 82 | 8 de 87 |
| Textos con contraste justo (del umbral a umbral + 0,5) | 33 | 33 |
| Textos de menos de 16 px | 22 | — |
| Zonas táctiles de menos de 24 px (y de menos de 44 px) | 6 (14) de 20 | — |
| Paradas de foco que cumplen (área ≥ perímetro × 2 px, con contraste ≥ 3:1 entre foco y sin foco) | — | 2 de 18 |
| Espacio entre la cabecera y el título al saltar a una sección | 3 px | 3 px |

Además:
- axe da 0 infracciones en los 5 escenarios;
- hay un solo `h1`;
- el desbordamiento horizontal es 0 entre 320 y 1536 px;
- todo el contenido se ve sin JavaScript.

### 1.9 Peso y rendimiento de partida

- **Peso al cargar.** Es la suma de `transferSize` que da `museo-audit.mjs`:
  - móvil, 805 KiB (fotos 604, fuentes 66, JS 126 y CSS 8);
  - escritorio, 1131 KiB (fotos 931).
- **Lighthouse.** Como referencia, la auditoría lo midió al terminar sus PRs (§13.2 de `AUDIT_AND_IMPROVEMENT_PLAN.md`):
  - móvil: 86 / 100 / 100 / 100, con LCP de 4,2 s;
  - escritorio: 99 / 100 / 100 / 100.

  Este plan vuelve a medir el antes y el después en la misma ejecución (§9.2).

### 1.10 Lo que está bien y se conserva

- Las fotos son reales y del propio museo, y tienen buen material: la entrada, las motos, la maquinaria, las máquinas de coser, la barbería, los triciclos y el interior.
- Una sola página con un orden lógico para quien prepara la visita.
- El texto en Source Sans 3 se lee bien y tiene una buena gama de pesos.
- El funcionamiento ya es accesible:
  - la galería se maneja con el teclado (visor de Radix con foco, Escape y clic fuera);
  - el menú móvil tiene nombre y estado;
  - hay un solo `h1`;
  - la página es estática y rápida.

## 2. Diagnóstico

Prioridades:
- **P1:** defecto real, que incumple un criterio medible.
- **P2:** mejora clara.
- **P3:** opcional.

### 2.1 Defectos objetivos

| ID | Prio. | Área | Defecto y evidencia | Se resuelve en |
|---|---|---|---|---|
| D01 | P1 | Foco | **Miniaturas de la galería: foco invisible.** El anillo es `ring-inset` (una sombra interior) y la foto lo tapa. Cumplen 0 de los 2616 px necesarios con contraste ≥ 3:1; mediana 1,1:1 | PR-02 |
| D02 | P1 | Foco | **El resto de paradas, apenas visibles.** El anillo es gris al 50 % (`outline-ring/50`). Cumplen 2 de 18 (Facebook e Instagram, sobre el pie oscuro); en las demás, la mediana va de 1,4 a 2,1:1 | PR-02 |
| D03 | P1 | Contraste | **Pies de foto de la galería:** blanco sobre un degradado negro al 60 % encima de la foto. Percentil 5: 2,35–4,04 a 375 px y 2,42–4,04 a 1280 px; mínimo 1,82. En el visor, percentil 5 de 2,33–3,91 en 4–5 de las 6 fotos | PR-09 |
| D04 | P1 | Contraste | **Portada.** El subtítulo, blanco al 90 % sobre la foto con velo del 40 %, da un percentil 5 de 3,68 a 375 px y 3,95 a 1280 px. El h1 a 1280 px, 2,99 (umbral 3 para texto grande). «Ver Galería», de 14 px, 4,56 (justo) | PR-04 y PR-07 |
| D05 | P1 | Contraste y tamaño | **«Almodóvar del Río» en la cabecera:** 12 px en #737373 sobre la cabecera translúcida, entre 4,38 y 4,40 | PR-01 (color) y PR-06 (tamaño) |
| D06 | P2 | Contraste | **Contraste justo.** 33 textos en #737373 entre 4,5 y 5,0: 4,62 sobre #fcfcfc y 4,74 sobre blanco. Están en los párrafos de «Nuestra Historia», las tarjetas, las reseñas y el contacto | PR-01 |
| D07 | P1 | Portada | **Pantallas bajas.** A 320×568 la cabecera tapa 5 px del h1 y el indicador toca los botones. En el móvil apaisado (568×320, 667×375, 740×360 y 844×390) el h1 queda tapado entre 5 y 61 px y el indicador pisa los botones (de −1 a −56 px). Causa: `min-h-screen` y `overflow-hidden` con el contenido centrado bajo una cabecera fija de 77 px | PR-07 |
| D08 | P1 | Navegación | **Anclas sin aire.** Al saltar a una sección desde el menú, su título queda a 3 px de la cabecera, a 375 y a 1280 px | PR-06 |
| D09 | P2 | Composición | **Fondos alternos imperceptibles:** #fcfcfc frente a #ffffff, 1,03:1 | PR-01 |
| D10 | P1 | Tamaño | **Texto pequeño en el móvil.** 22 textos de menos de 16 px a 375 px (§1.3) | PR-04, PR-06, PR-10, PR-11 y PR-12 |
| D11 | P1 | Toque | **Zonas táctiles a 375 px.** 6 de menos de 24 px: los 5 enlaces del pie (22 px de alto) y el teléfono del pie (20 px). 14 de menos de 44 px: además, el botón de menú (36×36), «Ver en el mapa» (36), los botones de la portada y de las reseñas (40), Facebook e Instagram (40×40) y el teléfono de contacto (24). Los enlaces del menú móvil miden 24 px de alto | PR-04, PR-06, PR-11 y PR-12 |
| D12 | P2 | Lectura | **Líneas demasiado largas:** 87–89 caracteres a 1280 px y 107–108 a 1536 px en «Nuestra Historia» y en los subtítulos; 96–102 en las reseñas a 1536 px | PR-05 y PR-08 |
| D13 | P2 | Fotos | **Recortes que cambian con el ancho** por los altos fijos (`h-64` y `h-80`). Proporción mostrada a 375, 1280 y 1536 px: galería 1,33 / 1,55 / 1,89; interior 1,07 / 1,88 / 2,28 | PR-08 (interior) y PR-09 (galería) |
| D14 | P3 | Tipografía | **Palabras sueltas** en la última línea de subtítulos centrados a 1280 y 1536 px («Río») | PR-05 |
| D15 | P2 | Coherencia | **Componentes equivalentes con estilos distintos:** 3 radios (8, 10 y 14 px); botones de 36 y 40 px con 3 implementaciones; títulos del mismo nivel en pesos 600 y 700 | PR-01 (radios), PR-04 (botones), PR-08 y PR-12 (pesos) |
| D16 | P3 | Navegación | **Hover del menú imperceptible:** el texto pasa de #0a0a0a a #171717 | PR-06 |
| D17 | P2 | Contacto | **Horario.** En el móvil, «Lunes - Sábados» se apila y «Domingos» queda en fila: dos alineaciones en la misma tabla. En escritorio, la etiqueta y la hora quedan a unos 550 px | PR-11 |
| D18 | P2 | Jerarquía | **Botones de la portada:** el principal, casi negro sobre la foto oscurecida, pesa menos que el secundario de borde blanco | PR-07 |
| D19 | P3 | Iconos | **Reloj en «Misión»:** el reloj significa horario y además se repite en «Horarios de Visita» | PR-14 |
| D20 | P3 | Detalles | **Detalles de tarjetas.** En «Contacto», el icono del teléfono sale dos veces. En las reseñas, «Publicado en Google Maps» no se alinea entre tarjetas de la misma fila y las comillas tocan la primera letra | PR-10 y PR-11 |
| D21 | P2 | Contraste no textual | **Estrellas en #f0b100:** 1,91:1 sobre blanco y 2,59:1 dentro del distintivo verde. El mínimo para gráficos es 3:1 (WCAG 1.4.11) | PR-10 |
| D22 | P3 | Contacto | **Tarjeta del mapa** con bandas blancas de 24 px arriba y abajo y ninguna a los lados (§1.5). Se vio con el mapa simulado; en las capturas normales el mapa sale en blanco y no se distinguía | PR-11 |

### 2.2 Cuestiones de gusto

| ID | Cuestión y evidencia | Decisión |
|---|---|---|
| G01 | **Paleta sin color.** Es la gris de shadcn, con aspecto de plantilla; solo tienen color el distintivo verde y las estrellas | El propietario eligió «A · Madera y cal», con colores sacados de las fotos (PR-01) |
| G02 | **Monograma «M» como marca provisional** | No hay identidad oficial: se queda la «M», con los colores nuevos (PR-01, PR-06 y PR-12). No se inventa ninguna |
| G03 | **Portada.** La foto está muy cargada; en el móvil solo se ve la fuente y el cartel del museo aparece a partir de unos 1280 px, cortado | Elegida «1 · Como hoy, mejor resuelta»: texto abajo a la izquierda, velo más oscuro abajo y foto encuadrada a la izquierda (vetable) (PR-07) |
| G04 | **Todas las secciones con el mismo esquema:** título centrado, subtítulo y rejilla de tarjetas con borde y sombra | Dirección A: se conserva la composición, se quitan las sombras y los fondos alternos se distinguen (PR-01 y PR-05). Recomponer era la dirección B, descartada (§3.2) |
| G05 | **Mayúsculas en los títulos** («Colección de Motos») | Es contenido: no se toca y lo decide el propietario (§11.4) |
| G06 | **Galería en rejilla uniforme de 3×2**, con pies en negrita sobre la foto | Elegido «2 · Mosaico» (PR-09) |
| G07 | **Precio e información práctica al final**, en letra de 14 px | En A siguen al final (moverlos era la dirección B), pero más grandes: texto de 16 px y títulos de 18 px (PR-11) |
| G08 | **Pie casi negro** (#171717) | Marrón muy oscuro de la paleta (#2a211c) con títulos en ocre (PR-01 y PR-12) |
| G09 | **Títulos en Playfair Display**, una serif de alto contraste; con ella, 16 combinaciones de familia, tamaño y peso | Elegido «3 · Sin serifa»: Source Sans 3 también en los títulos; una fuente menos, 38 KB (PR-03) |

## 3. Dirección elegida y valores de diseño

### 3.1 A · Refresco

**Qué se mantiene:**
- la estructura y el orden de las secciones;
- el contenido;
- la composición de «Sobre el museo», «Reseñas» y «Contacto».

**Qué cambia:** la paleta, la letra de los títulos, los tamaños, los anchos y los componentes. Se rehacen la cabecera, la portada (como hoy, mejor resuelta), la galería (en mosaico) y el pie, e incluye todo el pulido de accesibilidad de §2.1.

**Principios** (salen de la entrevista):
1. **Público mayoritariamente adulto/mayor.** Que no parezca juvenil, pero que luzca:
   - letra de 16 px como mínimo y de 18 px en el texto largo;
   - botones y enlaces de 44–48 px;
   - contraste holgado, sin textos justos;
   - ningún efecto de moda y movimiento mínimo.
2. **Sobrio pero cálido.** Colores de las propias fotos (madera, cal, óxido y ocre), en lugar de un gris de plantilla.
3. **Lo práctico, claro:**
   - el horario se lee de un vistazo;
   - el precio va en letra normal;
   - hay un botón «Cómo llegar»;
   - la nota 4.8 se ve.
4. **Las fotos mandan.** Se ven enteras o con un recorte fijo y conocido, y los textos que van encima siempre se leen.
5. **Un solo estilo por pieza:** un botón, una tarjeta, una esquina y una escala de texto.

### 3.2 Alternativas descartadas

| Alternativa | Qué era | Por qué no |
|---|---|---|
| B · Rediseño de secciones | A más estos cambios: encabezados alineados a la izquierda; «Sobre el museo» sin tarjetas; la nota 4.8 grande junto al título de «Reseñas»; y en «Contacto», horario, precio, visitas guiadas y teléfono antes que la dirección y el mapa | El propietario prefirió A. Además, el peso móvil al cargar sube a 864 KiB (+59): al acortarse «Sobre el museo», una foto de la galería entra antes en la carga diferida |
| C · Rediseño clásico | B con los títulos en Lora | El propietario prefirió A, con títulos sin serifa. Peso móvil: 901 KiB |
| Otras paletas | «B · Piedra y pino», «C · Cielo y cartel» y el gris actual | Elegida «Madera y cal» |
| Otras letras para los títulos | Playfair actual, Playfair más fina y Lora | Elegida «Sin serifa» |
| Otras portadas | «Más baja» y «Texto junto a la foto» | Elegida «Como hoy, mejor resuelta» |
| Otras galerías | Rejilla con el pie debajo y rejilla con el pie sobre la foto | Elegido «Mosaico» |

### 3.3 Paleta «Madera y cal»

- **Formato:** hexadecimal en minúsculas (`#rrggbb`) en `app/globals.css`. Las transparencias se escriben con el modificador de Tailwind (`/85`, `/10`…).
- **Contrastes:** son los de WCAG, calculados con los valores exactos.

| Token (`:root`) | Valor | Clase | Uso | Contraste |
|---|---|---|---|---|
| `--background` | #faf7f2 | `bg-background` | Fondo de la página y de las secciones claras | — |
| `--foreground`, `--card-foreground`, `--popover-foreground`, `--secondary-foreground`, `--accent-foreground` | #2a211c | `text-foreground` | Texto principal | 14,74:1 sobre el fondo; 13,09:1 sobre `--secondary`; 15,76:1 sobre blanco |
| `--card`, `--popover` | #ffffff | `bg-card` | Tarjetas | Las separa del fondo el borde |
| `--primary` | #8b4a2b | `bg-primary`, `text-primary` | Títulos de sección, botones, logotipo, enlaces al pasar el ratón | 6,31:1 sobre el fondo; 5,60:1 sobre `--secondary`; 6,75:1 sobre blanco |
| `--primary-foreground` | #ffffff | `text-primary-foreground` | Texto sobre `--primary` | 6,75:1 |
| `--secondary`, `--muted`, `--accent` | #f1e9dd | `bg-secondary` | Fondo de «Sobre el museo» y «Reseñas»; fondo del menú al pasar el ratón | 1,13:1 frente al fondo (hoy 1,03:1) |
| `--muted-foreground` | #5f5248 | `text-muted-foreground` | Párrafos y textos secundarios | 7,05:1 sobre el fondo; 6,26:1 sobre `--secondary`; 7,53:1 sobre blanco |
| `--border`, `--input` | #ded1bf | `border-border` | Bordes de tarjetas y cabecera | Decorativo |
| `--ring` | #8b4a2b | — | Contorno de foco (§3.8) | 6,31:1 sobre el fondo |
| `--ochre` (nuevo) | #c79a5b | `text-ochre` | Títulos de columna del pie | 6,15:1 sobre `--inverse`. Sobre fondos claros (2,40:1) no se usa para texto |
| `--star` (nuevo) | #b7791f | `text-star fill-star` | Estrellas | 3,64:1 sobre blanco; 3,41:1 sobre el fondo; 4,33:1 sobre `--inverse` (mínimo 3:1) |
| `--inverse` (nuevo) | #2a211c | `bg-inverse` | Pie, distintivo 4.8 y banda de los pies de foto (al 85 %) | — |
| `--inverse-foreground` (nuevo) | #faf7f2 | `text-inverse-foreground` | Texto sobre `--inverse` | 14,74:1 |
| `--inverse-muted` (nuevo) | #d6cabb | `text-inverse-muted` | Texto secundario del pie | 9,77:1 |

- **Radio:** `--radius: 0.5rem` (hoy `0.625rem`).
- **Sin cambios:** `--destructive`, `--chart-*`, `--sidebar-*` y el bloque `.dark`, que no se usan; borrarlos sería limpieza de código (§5).
- **Fuera de los tokens** solo se usan `black` y `white` de Tailwind:
  - el velo de la portada;
  - el texto blanco sobre las fotos;
  - los fondos translúcidos `bg-white/10`, `/15`, `/20` y `/25` en el pie y el visor.
- **No se usan** otros colores de Tailwind (`green-*`, `yellow-*`…) en los componentes. Solo queda `text-gray-300` en las estrellas vacías, que no se ven porque todas las reseñas tienen 5.

### 3.4 Tipografía

- **Familia única: Source Sans 3**, variable de 200 a 900, autoalojada y con licencia OFL.
  - Los títulos usan el token `--font-heading`, que apunta a la misma familia. Así, la letra de los títulos se puede cambiar en una sola línea.
  - Se retira Playfair Display: 38 460 bytes y un archivo menos.
- **Tamaños:** escala de Tailwind 4 (tamaño / interlineado en px).

| Rol | Clases | 375 px | Desde el punto de corte |
|---|---|---|---|
| h1 de la portada | `font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl` | 36/40 | 48/48 (`sm`), 60/60 (`lg`) |
| h2 de sección | `font-heading text-3xl font-bold text-balance text-primary md:text-4xl` | 30/36 | 36/40 (`md`) |
| h3 de bloque | `font-heading text-2xl font-bold text-primary` | 24/32 | igual |
| Título de tarjeta | `font-heading text-xl font-semibold text-primary` | 20/28 | igual |
| Autor de reseña y título de columna del pie | `font-heading text-lg font-semibold` | 18/28 | igual |
| Nombre del museo en cabecera y pie | `font-heading text-lg font-bold` | 18 | igual |
| Subtítulo dentro de tarjeta (información para visitantes) | `text-lg font-semibold text-foreground` | 18/28 | igual |
| Entradilla (subtítulo de sección) | `text-lg text-balance text-muted-foreground md:text-xl` | 18/28 | 20/28 (`md`) |
| Entradilla de la portada | `text-lg text-pretty md:text-xl` | 18/28 | 20/28 (`md`) |
| Texto largo («Nuestra Historia») | `text-lg leading-relaxed` | 18/29 | igual |
| Texto | `text-base` | 16/24 | igual |
| Botón `default` y `sm` / `lg` | `text-base font-semibold` / `text-lg font-semibold` | 16/24 · 18/28 | igual |
| Menú | escritorio `text-base font-medium`; móvil `text-lg font-medium` | 18/28 | 16/24 (`md`) |
| Pie de foto | `text-base font-semibold`; foto destacada `sm:text-lg` | 16/24 | 18/28 (`sm`) |

**Reglas:**
- **Tamaño mínimo:** ningún texto visible baja de 16 px en ningún ancho; en textos visibles no se usan `text-xs` ni `text-sm`.
- **Pesos:**
  - 400 en el texto;
  - 500 en el menú;
  - 600 en botones, títulos de tarjeta, autores, pies de foto y títulos del pie;
  - 700 en el h1, los h2 y h3, el nombre del museo y la 404.
- **Saltos de línea:** los títulos y los subtítulos de sección van con `text-balance`; la entradilla de la portada, con `text-pretty`.
- **Medida:** como mucho 75 caracteres por línea en cualquier párrafo, a 375, 1280 y 1536 px, que son los anchos que se miden (§9.4). Los subtítulos se limitan con `max-w-xl`, y «Nuestra Historia» va a 18 px en su columna. Hay dos excepciones: la línea del copyright, que es una sola línea suelta, y el tramo de 608 a 767 px, con el diseño aún en una columna, donde llega a 101 caracteres (en `1811507`, 89); el propietario lo aceptó (§11.1) y no se añade ningún tope de ancho.
- **Espaciado entre letras:** `tracking-tight` solo en el h1.

### 3.5 Espaciado, anchura, esquinas, sombras y bordes

- **Contenedor común:** `mx-auto max-w-6xl px-4 sm:px-6 lg:px-8`. Mide 1152 px como máximo, con 1088 px de contenido desde 1024 px.
- **Ritmo vertical:**
  - secciones con `py-16 md:py-24` (64 y 96 px);
  - pie con `py-12 md:py-16` (48 y 64 px).
- **Encabezado de sección:** `mb-12 md:mb-16` (48 y 64 px), con `mb-4` (16 px) entre título y subtítulo.
- **Cabecera:** `h-16`, es decir, 64 px más 1 px de borde, y `scroll-padding-top: 4rem` en `html`.
- **Rejillas:** se mantienen las separaciones de hoy (`gap-12`, `gap-8`, `gap-6`), salvo en la galería, que pasa a `gap-4`.
- **Esquinas:**
  - `rounded-lg` (8 px) en todo lo rectangular: botones, tarjetas, fotos, logotipo, distintivo, botón «Cerrar» del visor y fondo de los enlaces del menú;
  - `rounded-full` solo en los círculos: iconos sociales y círculos de icono de «Sobre el museo».
- **Sombras: ninguna.** Separan las piezas el borde (#ded1bf) y los fondos alternos. Se quitan:
  - `shadow-sm` de las tarjetas;
  - `shadow-xs` de los botones;
  - `shadow-lg` de la foto del interior.
- **Bordes:**
  - 1 px `border-border` en tarjetas y cabecera;
  - 2 px `border-primary` en el botón secundario;
  - `border-white/15` como separador del pie.

### 3.6 Fotos

No cambia ningún archivo. Solo cambian el encuadre (`object-position`) y la proporción del hueco (`aspect-ratio`).

| Foto | Proporción | Dónde | Hueco y recorte |
|---|---|---|---|
| `foto-entrada-header.webp` | 1,78 | Portada | Pantalla completa con `object-left`. A 375×740 se ve el 28 % izquierdo de la foto, donde está el cartel «MUSEO ETNOLÓGICO» (entre el 2 % y el 15 % del ancho) |
| `foto-interior.webp` | 1,33 | «Sobre el museo» | `aspect-[4/3]`: entera en todos los anchos |
| Motos (1.ª de la galería, destacada) | 1,78 | Galería | 4:3 en el móvil; 16:9 en tableta (entera); 2×2 celdas en ordenador (≈ 1,32) |
| Herramientas agrícolas (exterior) y aperos | 1,78 y 1,45 | Galería | 4:3 |
| Máquinas de coser | 1,00 | Galería | 4:3: pierde el 25 % del alto (hoy, hasta el 58 %) |
| Barbería | 1,33 | Galería | 4:3: entera |
| Triciclos y patinete (última) | 1,33 | Galería | 4:3, salvo 16:9 en tableta (pierde el 25 % del alto) |

**Textos sobre las fotos:**
- **Portada:** el texto va abajo a la izquierda, sobre el degradado `bg-gradient-to-t from-black/85 via-black/50 to-black/10`.
- **Galería:** el título va en una banda opaca `bg-inverse/85`. Contraste: 9,81:1 en el peor caso, con la banda sobre blanco puro.
- **Visor:** el título va debajo de la foto, sobre el fondo oscuro del diálogo, no encima.

### 3.7 Componentes

**Botón** (`components/ui/button.tsx`):
- **Base:** `rounded-lg text-base font-semibold transition-colors`, sin sombra y con iconos de 20 px.
- **Variantes:**
  - `default`: `bg-primary text-primary-foreground hover:bg-primary/90`;
  - `outline`: `border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground`.
- **Tamaños:**
  - `default`: `h-11 px-5` (44 px);
  - `lg`: `h-12 px-7 text-lg` (48 px);
  - `icon`: `size-11` (44 px);
  - `sm`: `h-9` (36 px); no se usa.
- **Uso:**
  - `lg` para la llamada principal de una sección o página: la portada, «Ver todas las reseñas en Google» y «Volver al inicio» de la 404;
  - `default` dentro de las tarjetas: «Ver en el mapa» y «Cómo llegar»;
  - `icon` para el menú.
- **Enlaces con aspecto de botón:** van con `<Button asChild>`, sin repetir clases a mano.
- **Sobre la foto de la portada:**
  - el principal, en crema: `bg-background text-primary hover:bg-secondary`;
  - el secundario, con borde blanco: `border-white bg-transparent text-white hover:bg-white/15 hover:text-white`.

**Tarjeta** (`components/ui/card.tsx`): `rounded-lg border bg-card`, sin sombra. El relleno de shadcn (24 px) se mantiene.

**Distintivo 4.8:**
- clases `bg-inverse text-inverse-foreground rounded-lg px-3 py-1 text-base`;
- la nota en `text-lg font-bold`;
- las estrellas en `text-star`.

**Cabecera:**
- Fondo `bg-background/95` con desenfoque, como hoy, y 64 px de alto.
- Logotipo «M» de 40 px en `bg-primary`, con esquinas de 8 px.
- Nombre en `text-lg font-bold text-foreground` y localidad en `text-base text-muted-foreground`.
- Enlaces del menú: `rounded-lg px-3 py-2`, con fondo `bg-secondary` al pasar el ratón.
- En el menú móvil, los enlaces miden 52 px de alto (`py-3 text-lg`).

**Pie:**
- Fondo `bg-inverse` y títulos de columna en ocre.
- Textos de 16 px en `text-inverse-muted`.
- Enlaces de 44 px de alto e iconos sociales de 44 px.

### 3.8 Foco

- **Regla global:** `:focus-visible { outline: 3px solid var(--ring); outline-offset: 2px; }`. Se quitan `outline-none` y los anillos `ring` de los componentes.
- **Fondos oscuros:** el contenedor cambia `--ring`. La portada y el visor usan `[--ring:var(--background)]`, y el pie, `[--ring:var(--inverse-foreground)]`; en los dos casos el contorno sale en #faf7f2.
- **Contraste del contorno:**
  - 6,31:1 sobre el fondo, 5,60:1 sobre `--secondary` y 6,75:1 sobre blanco;
  - el contorno claro (#faf7f2) da 14,74:1 sobre `--inverse`.
- **Por qué 3 px:** con 2 px, las esquinas redondeadas de algunos botones no llegaban al área mínima (perímetro × 2 px con 3:1) en la medición de la fase 4.

### 3.9 Movimiento

- **Sin animaciones continuas:** se quita el indicador de scroll (bote y pulso).
- **Transiciones de color** de 150 ms (`transition-colors`) en botones y enlaces.
- **Zoom de las fotos de la galería** al pasar el ratón: `motion-safe:group-hover:scale-[1.03]` en 500 ms. Hoy es `scale-105` en 300 ms y también se aplica con «reducir movimiento».
- **Se conservan** el desplazamiento suave, que no se anima con «reducir movimiento», y la apertura del visor de Radix.

### 3.10 Iconos

- Se siguen usando los de lucide-react que ya tiene la web:
  - 20 px en los botones (`size-5`);
  - 24 px junto a los títulos;
  - 32 px en los círculos de «Sobre el museo».
- **Cambios:**
  - «Misión» pasa de `Clock` a `Landmark` (PR-14);
  - «Cómo llegar» usa `Navigation` (PR-13);
  - la tarjeta «Contacto» pierde el segundo icono de teléfono (PR-11).

## 4. Cambios y prioridades

Un cambio por PR. Prioridad: **P1** corrige un defecto real, **P2** es una mejora clara y **P3** es opcional.

| ID | Cambio | Motivo | Zonas que cambian | Riesgo | ¿Visible? | ¿Vetable? | Prio. |
|---|---|---|---|---|---|---|---|
| PR-01 | Paleta «Madera y cal», tokens nuevos, esquinas de 8 px, tarjetas sin sombra y fondos alternos visibles; el pie pasa a la superficie oscura nueva | D05 (color), D06, D09, D15 (radios), G01, G08 | Todas, pero solo de color y esquinas: la geometría no cambia | Bajo | Sí | Sí | P1 |
| PR-02 | Foco de teclado visible de 3 px | D01, D02 | Ninguna sin foco; con teclado, las 18 paradas | Bajo | Solo con teclado | El grosor | P1 |
| PR-03 | Títulos en Source Sans 3 y fuera Playfair Display | G09, D15 | Todas las que tienen títulos | Bajo: cambian las alturas por la letra | Sí | Sí | P2 |
| PR-04 | Botones: un solo estilo, de 44–48 px, y enlaces con `Button asChild` | D04 («Ver Galería»), D10, D11, D15 | Cabecera (móvil), portada, museo, reseñas y 404 | Bajo | Sí | No | P1 |
| PR-05 | Ancho, márgenes y ritmo vertical comunes; subtítulos de 75 caracteres como mucho y sin palabras sueltas | D12, D14 | Museo, galería, reseñas, contacto y pie | Bajo | Sí | No | P2 |
| PR-06 | Cabecera de 64 px con textos de 16–18 px, menú de 44 px, enlaces móviles de 52 px y aire al saltar a una sección | D05 (tamaño), D08, D10, D11, D16 | Cabecera y menú móvil | Bajo | Sí | No | P1 |
| PR-07 | Portada: texto abajo a la izquierda, velo degradado, foto encuadrada a la izquierda, botón principal crema y sin indicador de scroll | D04, D07, D18, G03 | Portada | Medio: cambia la primera impresión. Probado en 14 tamaños de pantalla | Sí | El encuadre y el indicador (§11.2) | P1 |
| PR-08 | «Sobre el museo»: texto largo de 18 px, foto entera (4:3) sin sombra y títulos de tarjeta en 600 | D12, D13, D15 | Museo | Bajo | Sí | No | P2 |
| PR-09 | Galería en mosaico con recortes fijos, títulos en banda opaca y, en el visor, el título debajo de la foto | D03, D13, G06 | Galería y visor | Medio: cambia la composición, que eligió el propietario | Sí | Sí | P1 |
| PR-10 | Reseñas: textos de 16 px, estrellas a 3:1, distintivo oscuro, tarjetas alineadas y comillas con aire | D10, D20, D21 | Reseñas | Bajo | Sí | No | P1 |
| PR-11 | Contacto: textos de 16 px, horario en dos columnas alineadas, un solo icono de teléfono con enlace de 44 px, mapa sin bandas y precio y visitas a 18 px | D10, D11, D17, D20, D22, G07 | Contacto | Bajo | Sí | No | P1 |
| PR-12 | Pie oscuro con títulos en ocre, textos de 16 px y enlaces e iconos de 44 px | D10, D11, D15, G08 | Pie | Bajo | Sí | No | P1 |
| PR-13 | Botón «Cómo llegar» a Google Maps, con las coordenadas que ya usa la web | Respuesta del propietario (fase 3) | Contacto | Bajo: es un enlace nuevo que aquí no se puede abrir | Sí | Sí | P2 |
| PR-14 | Icono `Landmark` en «Misión» | D19 | Museo (solo el icono) | Bajo | Sí | Sí | P3 |

- **«No» en la columna «¿Vetable?»:** el PR corrige defectos medidos y, sin él, no se cumplen los criterios de §10.
- **Revertir:** cualquier PR se puede revertir después por separado, con las dependencias que indica cada uno en §7.

## 5. Qué no se toca y qué queda fuera de alcance

### 5.1 Qué no se toca

- **Contenido y datos:**
  - textos, horarios, precio, dirección, reseñas y la nota 4.8;
  - enlaces existentes y `alt` de las fotos;
  - datos estructurados (`app/page.tsx`).
- **Estructura:** el orden de las secciones, sus `id` y los enlaces del menú.
- **Archivos públicos:** las fotos (`public/*.webp`), `og-image.jpg` y los favicons.
- **Configuración y SEO:**
  - `next.config.mjs`: las 5 cabeceras de seguridad, `poweredByHeader` e `images.unoptimized`;
  - `app/robots.ts` y `app/sitemap.ts`;
  - los metadatos de `app/layout.tsx`: de ese archivo solo cambia la carga de fuentes.
- **Dependencias:** `package.json` y `pnpm-lock.yaml` no cambian; ni dependencias nuevas ni cambios de versión. Se mantienen Next.js 15.5.29, React 19, Tailwind CSS 4, shadcn/ui, Radix, lucide-react y tw-animate-css.
- **Otros archivos de código:** `lib/site.ts`, `lib/utils.ts`, `components/ui/badge.tsx` y `components/ui/dialog.tsx`.
- **Comportamiento:**
  - galería y visor con teclado;
  - menú móvil;
  - anclas;
  - página estática;
  - fuentes autoalojadas.
- **Tokens sin uso:** `--destructive`, `--chart-*`, `--sidebar-*` y el bloque `.dark`, además de `text-gray-300` en las estrellas vacías. Quitarlos es limpieza de código, no diseño.
- **La «M» provisional:** no se inventa otra identidad.

### 5.2 Fuera de alcance

- SEO, metadatos y datos estructurados.
- **Arquitectura y técnica:**
  - arquitectura;
  - dependencias y versiones (Next 16);
  - rendimiento más allá de no empeorarlo; las imágenes adaptables están en §11.4 de la auditoría.
- Modo oscuro.
- **Contenido nuevo:** textos, fotos, historia del museo, traducciones o analítica.
- Recomponer secciones (dirección B) o poner los títulos en Lora (dirección C).
- Identidad visual: logotipo y colores oficiales. No existen y no se inventan.
- Vercel, dominio y secretos.
- **Comprobaciones que aquí no se pueden hacer** (§9.5):
  - producción;
  - Safari, Firefox y dispositivos reales;
  - lectores de pantalla.

## 6. Archivos que se modifican

| Archivo | PR | Cambio |
|---|---|---|
| `DESIGN_IMPROVEMENT_PLAN.md` (nuevo) | 00, 15 | Este plan y, al final, los resultados |
| `app/globals.css` | 01, 02, 03, 06 | Paleta, tokens nuevos y radio; foco; `--font-heading`; `scroll-padding-top` |
| `components/ui/card.tsx` | 01 | `rounded-lg`, sin sombra |
| `components/ui/button.tsx` | 02, 04 | Sin `outline-none` ni anillo; estilo y tamaños |
| `app/layout.tsx` | 03 | Sin Playfair Display |
| `app/fonts/playfair-display-latin-variable.woff2`, `app/fonts/OFL-PlayfairDisplay.txt` | 03 | Se borran |
| `app/fonts/README.md` | 03 | Sin la fila de Playfair; ejemplo de actualización con Source Sans 3 |
| `app/not-found.tsx` | 03, 04 | `font-heading`; `Button asChild` |
| `components/header.tsx` | 03, 06 | `font-heading`; cabecera nueva |
| `components/hero.tsx` | 02, 03, 07 | Contorno de foco claro; `font-heading`; portada nueva |
| `components/about.tsx` | 01, 03, 04, 05, 08, 14 | Fondo; `font-heading`; botón; ancho y ritmo; texto, foto y títulos; icono |
| `components/gallery.tsx` | 02, 03, 05, 09 | Foco; `font-heading`; ancho y ritmo; mosaico y visor |
| `components/reviews.tsx` | 01, 02, 03, 04, 05, 10 | Fondo; foco; `font-heading`; botón; ancho y ritmo; tamaños, estrellas, distintivo y tarjetas |
| `components/contact.tsx` | 03, 05, 11, 13 | `font-heading`; ancho y ritmo; tamaños, horario, teléfono y mapa; «Cómo llegar» |
| `components/footer.tsx` | 01, 02, 03, 05, 12 | Superficie oscura; contorno de foco claro; `font-heading`; contenedor; pie nuevo |

**No se tocan:**
- `next.config.mjs`, `package.json` y `pnpm-lock.yaml`;
- `app/page.tsx`, `app/robots.ts` y `app/sitemap.ts`;
- `lib/` y `public/`;
- `components/ui/badge.tsx` y `components/ui/dialog.tsx`;
- `components.json`, `postcss.config.mjs`, `tsconfig.json` y `eslint.config.mjs`;
- `README.md` y `AUDIT_AND_IMPROVEMENT_PLAN.md`.

## 7. PRs con los pasos exactos

| PR | Rama (sale de la anterior) | Contenido | Prio. | ¿Visible? |
|---|---|---|---|---|
| 00 | `design/00-plan` (desde `1811507`) | Este plan | — | No |
| 01 | `design/01-paleta` | Paleta, esquinas y fondos alternos | P1 | Sí |
| 02 | `design/02-foco` | Foco visible | P1 | Solo con teclado |
| 03 | `design/03-titulos` | Títulos en Source Sans 3; fuera Playfair | P2 | Sí |
| 04 | `design/04-botones` | Botones de 44–48 px con un solo estilo | P1 | Sí |
| 05 | `design/05-ancho-ritmo` | Ancho, márgenes y ritmo comunes | P2 | Sí |
| 06 | `design/06-cabecera` | Cabecera | P1 | Sí |
| 07 | `design/07-portada` | Portada | P1 | Sí |
| 08 | `design/08-museo` | Sobre el museo | P2 | Sí |
| 09 | `design/09-galeria` | Galería en mosaico y visor | P1 | Sí |
| 10 | `design/10-resenas` | Reseñas | P1 | Sí |
| 11 | `design/11-contacto` | Contacto | P1 | Sí |
| 12 | `design/12-pie` | Pie | P1 | Sí |
| 13 | `design/13-como-llegar` | Botón «Cómo llegar» (vetable) | P2 | Sí |
| 14 | `design/14-icono-mision` | Icono de «Misión» (vetable) | P3 | Sí |
| 15 | `design/15-resultados` | Resultados en §13 de este plan | — | No |

**Cómo leer cada PR:**
- **Diseño:** las clases y el comportamiento que debe dejar el código. Los **Pasos** traen el código completo, ya probado.
- **Zonas:** cabecera, portada, museo, galería, reseñas, contacto y pie, a 375 y a 1280 px; además, el menú móvil abierto, el visor abierto y la página 404.
- **«Zonas que no cambian»:** deben dar **0 píxeles distintos y el mismo alto** en la comparación por zonas (§7.1).

### 7.0 Preparación (una sola vez)

Las herramientas (§12) y los resultados viven fuera del repositorio, en una carpeta de trabajo. Las rutas son de ejemplo: cámbialas por las tuyas.

```bash
export REPO=~/museo-etnologico-web           # el repositorio, en la rama design/00-plan
export S=~/diseno-museo                      # carpeta de trabajo, fuera del repositorio
export TOOLS=$S/tools OUT=$S/verificacion    # herramientas (§12) y resultados
mkdir -p "$S" "$OUT"
```

**Herramientas.** Se instalan una sola vez, como dice §12 (las de la auditoría y las nuevas). Esta línea debe terminar con «herramientas: ok»:

```bash
ls "$TOOLS"/{verificar.sh,diseno.sh,museo-audit.mjs,pixel-diff.mjs,scan-espacios.mjs,recorte.mjs,capturar.mjs,medir.mjs,estados-rapidos.mjs,comparar-zonas.mjs,comparar-medidas.mjs,lighthouse.sh,lighthouse-mediana.sh,lighthouse-mediana.mjs,aplicar-plan.py,opslib.py} > /dev/null && echo "herramientas: ok"
```

**Comprobaciones de partida.** Cada línea debe terminar con «ok». Si alguna falla, parar y preguntar (§0, regla 1):

```bash
cd "$REPO"
test -z "$(git status --short)" && echo "árbol limpio: ok"
test "$(git branch --show-current)" = design/00-plan && echo "rama design/00-plan: ok"
test "$(git rev-parse --short=7 origin/main)" = 1811507 && echo "origin/main en 1811507: ok"
test -n "$(git config user.name)" -a -n "$(git config user.email)" && echo "identidad de git: ok"
node -v | grep -q '^v22\.' && echo "Node 22: ok"
pnpm -v | grep -q '^10\.' && echo "pnpm 10: ok"
```

**Worktree «antes».** Es una copia de la rama anterior a cada PR, para medir el antes y el después en la misma ejecución. Se crea una vez, y en cada PR se mueve a la rama anterior (§7.1, paso 1):

```bash
git worktree add --detach "$S/design-antes" design/00-plan
```

Ningún paso de este plan toca `package.json` ni `pnpm-lock.yaml`: `verificar.sh` ejecuta `pnpm install --frozen-lockfile` en las dos copias y no instala nada nuevo.

### 7.1 Procedimiento común a todos los PRs

En cada PR, con `ANT` como rama anterior y `RAMA` como rama nueva:
1. Crear `RAMA` desde `ANT` y poner el worktree «antes» en `ANT`.
2. Aplicar los pasos del PR.
3. Ejecutar `verificar.sh` (build de los dos lados, rutas, cabeceras, axe en 5 escenarios, consola, `h1`, imágenes, animaciones, teclado, galería, menú móvil, texto visible, espacios pegados y píxeles de página completa).
4. **Comparar por zonas**, a 375 y a 1280 px, más 768 px cuando el PR lo indique. Por cada zona, el resultado es «idéntica (0 px)», «N px distintos» o «alto distinto: A → B px», y se guardan las capturas de las dos versiones con las diferencias en rojo:
   - la cabecera se captura con `main` oculto, para que su fondo translúcido no recoja lo que hay debajo;
   - cada sección y el pie, solos en la página (las demás zonas, con `display:none`): Chromium rasteriza los degradados y las capas semitransparentes de forma algo distinta según su posición en la página, y un PR que mueve una zona 8 px daría píxeles distintos en las de debajo sin haberlas tocado;
   - el menú móvil abierto, el visor abierto (abierto con el teclado) y la 404, aparte.
5. Ejecutar `medir.mjs` en los dos lados:
   - contraste sobre el fondo real, tamaños de texto y zonas táctiles;
   - foco, longitud de línea y palabras sueltas;
   - portada en 14 tamaños de pantalla, anclas y fondos de sección;
   - desbordamiento de 320 a 1536 px y recortes de las fotos.
6. `pnpm lint` y `pnpm typecheck`, sin errores ni avisos.
7. Mirar las capturas de las zonas que cambian.
8. Ejecutar la comprobación de privacidad (§0, regla 5): vacía y `0`.
9. `git add -A`, comprobar que `git status --short` muestra exactamente los archivos del PR, y hacer el commit con el mensaje del PR y las líneas de atribución vigentes.

Cada PR da, en su apartado «Verificación», sus tres variables: el número (`N`, de dos cifras), la rama anterior (`ANT`) y la rama nueva (`RAMA`). Por ejemplo, las de PR-01:

```bash
N=01; ANT=design/00-plan; RAMA=design/01-paleta
```

**Paso 1 · Rama y worktree «antes».**

```bash
git -C "$REPO" checkout -b "$RAMA" "$ANT"
git -C "$S/design-antes" checkout --detach "$ANT"
```

**Paso 2 · Aplicar los «Pasos» del PR**, en el orden en que están numerados (los pasos de cada PR llevan su propia numeración):
- «contenido completo»: se escribe el archivo entero;
- «sustituir»: el texto de «Buscar» debe aparecer exactamente las veces que se indica; si no, parar (§0, regla 1);
- «terminal»: se ejecuta en la raíz de `$REPO`, con bash y GNU sed (Linux, WSL o Git Bash; en macOS, `sed -i ''`).

Sin copiar a mano, `aplicar-plan.py` lee los pasos de este documento y los aplica en ese orden (las órdenes de «terminal» también). Se detiene con «NO COINCIDE» en el primer «Buscar» que no aparezca las veces indicadas. Los pasos anteriores ya están aplicados: como el árbol estaba limpio, `git -C "$REPO" checkout -- . && git -C "$REPO" clean -fd` lo deja como estaba, y entonces se para y se pregunta (§0, regla 1):

```bash
python3 "$TOOLS/aplicar-plan.py" "$REPO/DESIGN_IMPROVEMENT_PLAN.md" "$REPO" "$((10#$N))"
```

**Paso 3 · Auditoría de los dos lados.** Instala, compila y sirve «antes» y «después» (puertos 4310 y 4311), y los para al terminar. Tarda unos 2 minutos:

```bash
bash "$TOOLS/verificar.sh" "$S/design-antes" "$REPO" "pr-$N" 2>&1 | tee "$OUT/pr-$N.log"
```

**Pasos 4 y 5 · Zonas y medidas.** Una sola orden hace los dos pasos: compara por zonas (4) y ejecuta `medir.mjs` en los dos lados (5), además de sacar las capturas. Usa los dos `.next` que acaba de compilar el paso 3 (puertos 4312 y 4313). Las opciones de cada PR están en su apartado «Verificación»; sin opciones, solo informa:

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" 2>&1 | tee "$OUT/pr-$N-d.log"
```

Opciones, por si el PR las pide:
- `--identicas zonas`: esas zonas deben dar 0 px (separadas por comas; «todas», «zona» o «ancho:zona»);
- `--mismo-alto zonas`: pueden cambiar de aspecto, pero no de alto;
- `--solo-cerrar`: el visor solo puede cambiar dentro del botón «Cerrar» (PR-02);
- `--anchos 375,768,1280`: anchos de la comparación (por defecto, 375 y 1280).

Si alguna zona exigida falla, la salida lo dice en su línea («← DEBÍA SER IDÉNTICA» o «← DEBÍA TENER EL MISMO ALTO»), termina con «N zona(s) no cumplen lo exigido» y `diseno.sh` sale con código 1 (con `tee`, el código se ve en `${PIPESTATUS[0]}`).

**Paso 6 · Lint y tipos**, sin errores ni avisos:

```bash
cd "$REPO" && pnpm lint && pnpm typecheck
```

**Paso 7 · Mirar las capturas** de las zonas que cambian (§0, regla 7):
- por zona: `$OUT/pr-$N-d/zonas/<ancho>/<zona>-antes.png`, `<zona>-despues.png` y, si difieren, `<zona>-diferencias.png` (lo distinto, en rojo);
- página y estados a densidad 2: `$OUT/pr-$N-d/capturas/antes` y `$OUT/pr-$N-d/capturas/despues`.

**Paso 8 · Privacidad** (§0, regla 5): debe salir vacío y luego `0`:

```bash
cd "$REPO"
T=$(sed -n 's/.*e164: "+34\(.*\)".*/\1/p' lib/site.ts); V=$(sed -n 's/.*visible: "+34 \(.*\)".*/\1/p' lib/site.ts)
grep -rlF -e "$T" -e "$V" --include=*.md --exclude-dir=node_modules . ; git log --format=%B origin/main..HEAD | grep -cF -e "$T" -e "$V"
```

**Paso 9 · Commit.** Solo los archivos del PR, con el mensaje de su apartado y, al final, las líneas de atribución que indique el entorno:

```bash
git add -A && git status --short
```

`git status --short` debe mostrar exactamente los archivos que el PR dice en «Archivos»; después, `git commit` con el asunto y el cuerpo de «Commit».

**Qué mirar en la salida de cada herramienta.** Los valores de la última columna son los de `1811507`:

| Salida | Qué se mira | Debe salir | En `1811507` |
|---|---|---|---|
| `verificar.sh` · «Build» | compila y no hay avisos nuevos | `Compiled successfully` y 4 rutas `○` | `/`: 20,2 kB y 123 kB de primera carga |
| «Rutas» | códigos de respuesta | 200 en 6 rutas y 404 en `/no-existe` | igual |
| «Cabeceras de seguridad» | las 5 de `next.config.mjs` | las mismas 5 líneas | 5 |
| «SEO» y «Página 404» | título, canónica, datos estructurados | igual que antes del PR (PR-03 cambia la clase del `h1` de la 404) | JSON-LD `Museum` con 3 bloques de horario |
| «Auditoría en navegador» | por escenario: `axe`, `err`, `fail`, `h1`, `img`, `ovf`, `anim` y `ocultos` | `axe`, `err`, `fail`, `ovf` y `ocultos` a 0 y `h1` a 1 en los 5 escenarios; `img` y `anim`, como antes del PR | `anim` 2 (0 con movimiento reducido); `img` 8 (5 en móvil) |
| «galería» y «menú móvil» | teclado y menú | Enter abre el visor, el foco va a «Cerrar», Escape lo cierra y el foco vuelve a la miniatura; el menú pasa de «Abrir menú» (`expanded` false) a «Cerrar menú» (true) | igual |
| «Peso al cargar» | KiB al cargar | no sube más de 2 KiB, salvo que el PR lo diga | móvil 805 (fotos 604, fuentes 66, JS 126, CSS 8); escritorio 1131 (fotos 931) |
| «Texto visible» | diff del texto | `(sin cambios de texto)`; solo PR-13 añade «Cómo llegar» | sin diferencias |
| «Espacios pegados» | palabras unidas a etiquetas | `0 coincidencias` | 0 |
| «Píxeles» | página completa, antes y después | informativo: 0 solo si el PR no cambia nada visible | 0 en una copia sin cambios |
| `diseno.sh` · «Zonas» | una línea por zona y ancho | `idéntica (0 px)` en las zonas que no cambian | altos a 375: museo 2068, galería 2028, reseñas 1910, contacto 1896, pie 777 |
| `diseno.sh` · «Medidas de diseño» | tabla antes → después | solo cambian las filas que dice el PR | tabla de abajo |

**Valores de partida de «Medidas de diseño»**, medidos en `1811507` (Chromium de Playwright, mapa simulado, sin animaciones). Los textos de contraste «justo» son los que superan el umbral por menos de 0,5; el percentil 5 (p5) deja fuera el 5 % de píxeles más desfavorables:

| Medida | Valor en `1811507` |
|---|---|
| Textos bajo el contraste AA (375 / 1280) | 7 / 8 |
| Textos con contraste justo (375 / 1280) | 33 / 33 |
| Peor contraste frente a su umbral, p5/umbral (375 / 1280) | 0,52 / 0,54 |
| Textos secundarios (text-muted-foreground): peor contraste p5 (375 / 1280) | 4,4 / 4,38 |
| Textos de menos de 16 px a 375 | 22 |
| Zonas táctiles a 375: <24 px / <44 px, del total | 6 / 14 de 20 |
| Paradas de foco que cumplen (1280) | 2 de 18 |
| Espacio al saltar a una sección, mínimo (375 / 1280) | 3 / 3 px |
| Línea más larga de párrafo multilínea (375 / 1280 / 1536) | 56 / 89 / 108 |
| Párrafos de una sola línea, la más larga (1536) | 76 |
| Palabras sueltas en la última línea (375 / 1280 / 1536) | 0 / 1 / 1 |
| Portada: h1 tapado por la cabecera (de 14 tamaños) | 5 |
| Portada: botones fuera de la primera pantalla (de 14) | 0 |
| Desbordamiento horizontal, máximo (320–1536) | 0 px |
| Alto de la cabecera, mínimo / máximo de los 14 tamaños (px) | 77 / 77 |
| Menú móvil abierto: alto de los enlaces (375) | 24 px |
| Mapa: bandas entre el iframe y su tarjeta, arriba / abajo / lados (375 y 1280) | 24 / 24 / 0 y 24 / 24 / 0 px |
| Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie) | 800 / 1006 / 876 / 1058 / 1070 / 377 |
| Textos de menos de 16 px a 375 por zona (cabecera / portada / museo / galería / reseñas / contacto / pie) | 1 / 2 / 1 / 0 / 10 / 3 / 5 |
| Línea más larga por zona, sin subtítulos, a 1280 (museo / galería / reseñas / contacto / pie) | 89 / — / 81 / — / 60 |
| Línea más larga por zona, sin subtítulos, a 1536 (museo / galería / reseñas / contacto / pie) | 108 / — / 102 / — / 60 |
| Subtítulos de sección: línea más larga a 1280 y a 1536 | 87 (1 suelta) y 87 (1 suelta) |
| Visor: textos bajo el contraste AA a 375 y a 1280 (p5/umbral del peor) | 5 de 6, peor 0,52; 4 de 6, peor 0,55 |
| Estrellas de valoración: peor contraste con su fondo (se pide 3:1) | 1,91:1 |
| Reseñas: diferencia entre los pies de una misma fila (768 / 1280 / 1536) | 24 / 24 / 0 px |
| Horario: alineación según el ancho (una = todo en una columna, horas = horas alineadas) | 375:no 639:no 640:no 768:no 1280:no |
| Interior: proporción mostrada (375 / 1280 / 1536) | 1,07 / 1,88 / 2,28 |
| Máquinas de coser (galería): proporción (375 / 1280 / 1536) | 1,33 / 1,55 / 1,89 |

Las medidas completas de cada ejecución quedan en `$OUT/pr-$N-d/medidas-antes/medidas.txt` y `medidas-despues/medidas.txt` (con todos los textos, paradas de foco y tamaños), y en `medidas.json`.

---

### PR-01 · `design/01-paleta` (desde `design/00-plan`)

**Objetivo:** D05 (color), D06, D09 y D15 (radios); G01 y G08.

**Archivos:** `app/globals.css`, `components/ui/card.tsx`, `components/about.tsx`, `components/reviews.tsx`, `components/footer.tsx`.

**Diseño:**
- **`:root`:** los valores de §3.3 sustituyen a los oklch grises:
  - de `--background` a `--accent-foreground`;
  - `--border`, `--input` y `--ring`.

  Además, `--radius: 0.5rem`, y los cinco tokens nuevos, cada uno con un comentario de su contraste. No cambian `--destructive`, `--chart-*`, `--sidebar-*` ni `.dark`.
- **`@theme inline`:** `--color-ochre`, `--color-star`, `--color-inverse`, `--color-inverse-foreground` y `--color-inverse-muted`.
- **`card.tsx`:** `rounded-xl … shadow-sm` pasa a `rounded-lg`, sin sombra.
- **`about.tsx` y `reviews.tsx`:** `bg-secondary/30` pasa a `bg-secondary`.
- **`footer.tsx`:** `bg-primary text-primary-foreground` pasa a `bg-inverse text-inverse-foreground`. Sin esto, el pie se volvería color óxido y el copyright (blanco al 60 %) bajaría de 4,5:1.

**Pasos:**

**Paso 1 · `app/globals.css` — sustituir**

Buscar (exactamente 1 vez):

```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.646 0.222 41.116);
```

Poner:

```css
:root {
  /* Paleta «Madera y cal»: colores tomados de las fotos del museo.
     Contrastes (WCAG): --foreground 14,74:1 y --muted-foreground 7,05:1 sobre --background;
     --primary 6,31:1 como texto y 6,75:1 con texto blanco encima. */
  --background: #faf7f2;
  --foreground: #2a211c;
  --card: #ffffff;
  --card-foreground: #2a211c;
  --popover: #ffffff;
  --popover-foreground: #2a211c;
  --primary: #8b4a2b;
  --primary-foreground: #ffffff;
  --secondary: #f1e9dd;
  --secondary-foreground: #2a211c;
  --muted: #f1e9dd;
  --muted-foreground: #5f5248;
  --accent: #f1e9dd;
  --accent-foreground: #2a211c;
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.577 0.245 27.325);
  --border: #ded1bf;
  --input: #ded1bf;
  --ring: #8b4a2b;
  /* Ocre: solo decorativo sobre fondos claros (2,40:1); como texto, solo sobre --inverse (6,15:1) */
  --ochre: #c79a5b;
  /* Estrellas de valoración: 3,64:1 sobre blanco y 3,41:1 sobre --background (mínimo 3:1) */
  --star: #b7791f;
  /* Superficie oscura (pie): --inverse-foreground 14,74:1 y --inverse-muted 9,77:1 sobre ella */
  --inverse: #2a211c;
  --inverse-foreground: #faf7f2;
  --inverse-muted: #d6cabb;
  --chart-1: oklch(0.646 0.222 41.116);
```

**Paso 2 · `app/globals.css` — sustituir**

Buscar (exactamente 1 vez):

```css
--radius: 0.625rem;
```

Poner:

```css
--radius: 0.5rem;
```

**Paso 3 · `app/globals.css` — sustituir**

Buscar (exactamente 1 vez):

```css
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
```

Poner:

```css
  --color-ring: var(--ring);
  --color-ochre: var(--ochre);
  --color-star: var(--star);
  --color-inverse: var(--inverse);
  --color-inverse-foreground: var(--inverse-foreground);
  --color-inverse-muted: var(--inverse-muted);
  --color-chart-1: var(--chart-1);
```

**Paso 4 · `components/ui/card.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
rounded-xl border py-6 shadow-sm
```

Poner:

```tsx
rounded-lg border py-6
```

**Paso 5 · `components/about.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
bg-secondary/30
```

Poner:

```tsx
bg-secondary
```

**Paso 6 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
bg-secondary/30
```

Poner:

```tsx
bg-secondary
```

**Paso 7 · `components/footer.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
bg-primary text-primary-foreground py-12
```

Poner:

```tsx
bg-inverse text-inverse-foreground py-12
```

**Zonas que cambian:** todas, solo de color y esquinas:
- fondos;
- títulos en óxido y textos secundarios en #5f5248;
- logotipo y botón principal de la portada en óxido;
- tarjetas sin sombra;
- pie en #2a211c.

**Zonas que no cambian:** el alto de cada zona a 375 y 1280 px (el de §1.1) y el texto visible.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=01; ANT=design/00-plan; RAMA=design/01-paleta
```

En los pasos 4 y 5, `--mismo-alto todas` exige que ninguna zona cambie de alto ni a 375 ni a 1280 px (cambian de color, no de medidas):

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --mismo-alto todas 2>&1 | tee "$OUT/pr-$N-d.log"
```

Contraste del texto secundario y de la localidad de la cabecera, antes → después (opción `--texto` de `comparar-medidas.mjs`):

```bash
node "$TOOLS/comparar-medidas.mjs" "$OUT/pr-$N-d/medidas-antes/medidas.json" "$OUT/pr-$N-d/medidas-despues/medidas.json" --texto "Almodóvar del Río"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): ninguna. Cambian de aspecto y no de alto: 404, cabecera, portada, museo, galería, reseñas, contacto, pie, menú abierto, visor abierto.
- **Zonas a 1280 px.** Idénticas (0 px): ninguna. Cambian de aspecto y no de alto: 404, cabecera, portada, museo, galería, reseñas, contacto, pie, visor abierto.
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Textos bajo el contraste AA (375 / 1280) | 7 / 8 | 6 / 7 |
  | Textos con contraste justo (375 / 1280) | 33 / 33 | 3 / 3 |
  | Textos secundarios (text-muted-foreground): peor contraste p5 (375 / 1280) | 4,4 / 4,38 | 6,26 / 6,26 |
  | Paradas de foco que cumplen (1280) | 2 de 18 | 0 de 18 |
- **Peso al cargar** (KiB): sin cambios (móvil 805; escritorio 1131).
- **Altura de la página completa** (375 / 1280 px): 9419 (igual) / 5187 (igual) px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- altos idénticos: las 19 zonas (10 a 375 px y 9 a 1280 px) conservan su alto, el de §1.1;
- ningún texto gris por debajo de 6,26:1: el peor texto secundario (percentil 5) pasa de 4,40 y 4,38:1 a 6,26 y 6,26:1 (375 y 1280 px);
- «Almodóvar del Río» de la cabecera por encima de 4,5:1: pasa de 4,40 a 6,53:1 a 375 px y de 4,38 a 6,50:1 a 1280 px;
- axe 0 en los 5 escenarios, texto visible sin cambios y 0 espacios pegados.

**Estado intermedio.** Con solo PR-01, las paradas de foco que cumplen bajan de 2 de 18 a 0 de 18: el contorno que hay hoy (`outline-ring/50`) pasa a ser el óxido nuevo al 50 % y no llega a 3:1 con el fondo. PR-02 lo deja en 18 de 18, así que se aplica justo después de PR-01.

**Lo que queda por corregir** tras este PR: los pies de foto de la galería (PR-09) y el título y la entradilla de la portada (PR-07) siguen por debajo del umbral; la tabla de arriba pasa de 7 y 8 textos bajo el umbral a 6 y 7.

**Commit:**

```
Paleta madera y cal, esquinas de 8 px y fondos alternos visibles

Sustituye los grises de shadcn por colores tomados de las fotos del museo:
fondo #faf7f2, texto #2a211c, óxido #8b4a2b y gris cálido #5f5248 para el
texto secundario. Añade los tokens ochre, star, inverse, inverse-foreground
e inverse-muted.

El radio base pasa a 8 px y las tarjetas pierden la sombra. «Sobre el museo»
y «Reseñas» usan #f1e9dd entero: los fondos alternos pasan de 1,03:1 a
1,13:1. El pie usa la superficie oscura nueva para conservar su contraste.

El texto secundario pasa de 4,62–4,74:1 a 6,26–7,53:1.
```

**Vetar o revertir:**
- **Revertir** el commit devuelve los grises. Antes hay que revertir PR-09, PR-10 y PR-12, que usan `inverse`, `star` y `ochre`.
- **Vetar la paleta:** no se aplica ningún PR de la serie. Ya no sería la dirección A, así que habría que volver a decidir con el propietario.

---

### PR-02 · `design/02-foco`

**Objetivo:** D01 y D02.

**Archivos:** `app/globals.css`, `components/ui/button.tsx`, `components/gallery.tsx`, `components/reviews.tsx`, `components/hero.tsx`, `components/footer.tsx`.

**Diseño:**
- **`globals.css`:**
  - capa base: `* { @apply border-border; }` (sin `outline-ring/50`);
  - la regla `:focus-visible` de §3.8, con un comentario.
- **`button.tsx`:** se quita `outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]` de la base.
- **`gallery.tsx`:**
  - el botón de cada miniatura pasa de `outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring` a `focus-visible:outline-none`: la `Card` tiene `overflow-hidden` y recortaría el contorno global;
  - por eso la `Card` recibe `has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring`, y el contorno rodea la tarjeta entera cuando su botón tiene el foco de teclado (PR-09 lo sustituye por el contorno global del botón);
  - en «Cerrar», se quita `focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/70`;
  - `DialogContent` recibe `[--ring:var(--background)]`.
- **`reviews.tsx`:** en «Ver todas las reseñas en Google», se quita `ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`.
- **`hero.tsx`:** la `section` recibe `[--ring:var(--background)]`.
- **`footer.tsx`:** el `footer` recibe `[--ring:var(--inverse-foreground)]`.
- **Por qué una regla global y no clases:** en Tailwind 4, `outline-none` pone `--tw-outline-style: none`, y eso anula `focus-visible:outline-2`.

**Pasos:**

**Paso 1 · `app/globals.css` — sustituir**

Buscar (exactamente 1 vez):

```css
  * {
    @apply border-border outline-ring/50;
  }
```

Poner:

```css
  * {
    @apply border-border;
  }
  /* Foco de teclado: contorno de 3 px del color --ring separado 2 px del elemento.
     Sobre fondos oscuros (portada, pie y visor de fotos) el contenedor cambia --ring. */
  :focus-visible {
    outline: 3px solid var(--ring);
    outline-offset: 2px;
  }
```

**Paso 2 · `components/ui/button.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20
```

Poner:

```tsx
aria-invalid:ring-destructive/20
```

**Paso 3 · `components/gallery.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<Card key={image.id} className="overflow-hidden group py-0 gap-0">
```

Poner:

```tsx
<Card key={image.id} className="overflow-hidden group py-0 gap-0 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
```

**Paso 4 · `components/gallery.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
className="relative block w-full cursor-pointer text-left outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring"
```

Poner:

```tsx
className="relative block w-full cursor-pointer text-left focus-visible:outline-none"
```

**Paso 5 · `components/gallery.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
hover:bg-white/20 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/70
```

Poner:

```tsx
hover:bg-white/20
```

**Paso 6 · `components/gallery.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
className="sm:max-w-4xl border-none bg-transparent p-0 shadow-none text-white"
```

Poner:

```tsx
className="sm:max-w-4xl border-none bg-transparent p-0 shadow-none text-white [--ring:var(--background)]"
```

**Paso 7 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none
```

Poner:

```tsx
transition-colors disabled:pointer-events-none
```

**Paso 8 · `components/hero.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
className="relative min-h-screen flex items-center justify-center overflow-hidden"
```

Poner:

```tsx
className="relative min-h-screen flex items-center justify-center overflow-hidden [--ring:var(--background)]"
```

**Paso 9 · `components/footer.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
className="bg-inverse text-inverse-foreground py-12"
```

Poner:

```tsx
className="bg-inverse text-inverse-foreground py-12 [--ring:var(--inverse-foreground)]"
```

**Zonas que cambian:** ninguna sin foco. Con el teclado, las 18 paradas muestran el contorno.

**Zonas que no cambian:** sin foco, todas. Deben dar 0 px en:
- cabecera, portada, museo, galería, reseñas, contacto y pie;
- menú abierto y 404;
- visor abierto, salvo el botón «Cerrar»: el visor se abre con el teclado, que deja el foco en «Cerrar», y ese botón pasa a tener contorno. Todo lo que cambia queda dentro del botón, con 12 px de margen (`--solo-cerrar`).

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=02; ANT=design/01-paleta; RAMA=design/02-foco
```

En los pasos 4 y 5, las zonas sin foco deben dar 0 px. El visor se abre con el teclado, y eso deja el foco en «Cerrar», que ahora sí lleva contorno: `--solo-cerrar` exige que lo único que cambie en el visor quede dentro de ese botón (con 12 px de margen).

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas cabecera,portada,museo,galeria,resenas,contacto,pie,404,menu --solo-cerrar 2>&1 | tee "$OUT/pr-$N-d.log"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, cabecera, portada, museo, galería, reseñas, contacto, pie, menú abierto. Cambian de aspecto y no de alto: visor abierto.
- **Zonas a 1280 px.** Idénticas (0 px): 404, cabecera, portada, museo, galería, reseñas, contacto, pie. Cambian de aspecto y no de alto: visor abierto.
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Paradas de foco que cumplen (1280) | 0 de 18 | 18 de 18 |
- **Peso al cargar** (KiB): sin cambios (móvil 805; escritorio 1131).
- **Altura de la página completa** (375 / 1280 px): 9419 (igual) / 5187 (igual) px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- paradas de foco que cumplen: 18 de 18 (antes de este PR, con PR-01 sola, 0 de 18). Las dos de la portada («Visítanos», con 985 px de contraste de los 630 que se piden, y «Ver Galería», con 966 de 617) ya cumplen en este estado intermedio, con el velo uniforme del 40 %, así que no queda ninguna cifra que repetir en PR-07;
- axe 0 en los 5 escenarios;
- ningún píxel cambia en la página completa (0 píxeles distintos a 375 y a 1280 px) ni en las zonas, salvo en el visor abierto: el foco queda en «Cerrar» y su contorno cambia 900 px a 375 px y 865 px a 1280 px, todos dentro del botón y de su contorno (el botón ocupa x 323–359 e y 226–262 a 375 px, y lo que cambia, x 318–364 e y 220–266).

**Commit:**

```
Foco de teclado visible en toda la página

Contorno de 3 px del color --ring, separado 2 px, con :focus-visible. Se
quitan outline-none y los anillos de Button, de las miniaturas de la
galería, del botón «Cerrar» del visor y del enlace de las reseñas: el anillo
interior de las miniaturas quedaba tapado por la foto y el gris al 50 % no
se distinguía.

Sobre la portada, el visor y el pie, el contorno es claro (#faf7f2). Sin
foco no cambia ningún píxel.
```

**Vetar o revertir:** es independiente; se revierte el commit. Si el propietario prefiere 2 px: `outline: 2px solid var(--ring)` (§11.2). No se recomienda.

---

### PR-03 · `design/03-titulos`

**Objetivo:** G09, decisión del propietario, y 38 KB menos en cada carga.

**Archivos:**
- `app/globals.css`, `app/layout.tsx` y `app/not-found.tsx`;
- `app/fonts/README.md`; se borran `app/fonts/playfair-display-latin-variable.woff2` y `app/fonts/OFL-PlayfairDisplay.txt`;
- `components/{header,hero,about,gallery,reviews,contact,footer}.tsx`.

**Diseño:**
- **`@theme inline`:** `--font-serif: var(--font-playfair);` pasa a `--font-heading: var(--font-source-sans);`.
- **Clases:** `font-serif` pasa a `font-heading` en todas sus apariciones: 7 componentes y la 404.
- **`layout.tsx`:**
  - se quita la constante `playfair`;
  - `<html lang="es" className={sourceSans.variable}>`;
  - el comentario de la tipografía, en singular.
- **README de `app/fonts`:** se quita la fila de Playfair, y el ejemplo de actualización pasa a Source Sans 3 (`family=Source+Sans+3:wght@200..900`).

**Pasos:**

**Paso 1 · `app/globals.css` — sustituir**

Buscar (exactamente 1 vez):

```css
  --font-serif: var(--font-playfair);
```

Poner:

```css
  --font-heading: var(--font-source-sans);
```

**Paso 2 · `app/layout.tsx` — sustituir**

Buscar (exactamente 1 vez):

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
```

Poner:

```tsx
// Tipografía autoalojada (subconjunto latino de Google Fonts, licencia OFL; ver app/fonts/README.md).
// Se sirve desde el propio dominio y el build no depende de la red. Títulos y texto usan la misma familia.
const sourceSans = localFont({
```

**Paso 3 · `app/layout.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<html lang="es" className={`${playfair.variable} ${sourceSans.variable}`}>
```

Poner:

```tsx
<html lang="es" className={sourceSans.variable}>
```

**Paso 4 · terminal — los títulos pasan de la clase font-serif a font-heading**

```bash
sed -i 's/font-serif/font-heading/g' app/not-found.tsx components/{header,hero,about,gallery,reviews,contact,footer}.tsx
```

**Paso 5 · terminal — borrar la fuente Playfair y su licencia**

```bash
rm app/fonts/playfair-display-latin-variable.woff2 app/fonts/OFL-PlayfairDisplay.txt
```

**Paso 6 · `app/fonts/README.md` — contenido completo**

```md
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
```

**Paso 7 · terminal — comprobar que no queda ninguna referencia**

```bash
if grep -rniE 'font-serif|playfair' app components; then echo "QUEDAN RESTOS"; exit 1; fi
echo sin restos de Playfair ni de font-serif
```

**Zonas que cambian:** todas las que tienen títulos:
- la cabecera (el nombre y la «M») y la portada (el h1);
- museo, galería, reseñas, contacto y pie;
- la 404.

Solo cambian los títulos; el resto ya estaba en Source Sans 3.

**Zonas que no cambian:** el texto visible, cuyo diff debe salir vacío.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=03; ANT=design/02-foco; RAMA=design/03-titulos
```

Los pasos 4 y 5 van sin opciones: cambian los títulos de todas las zonas y el alto de «Contacto» a 375 px, así que solo se mira.

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" 2>&1 | tee "$OUT/pr-$N-d.log"
```

Fuentes servidas y restos de Playfair, antes → después:

```bash
ls "$S/design-antes/.next/static/media" | grep -c woff2      # antes: 2
ls "$REPO/.next/static/media" | grep -c woff2                # después: 1
grep -rniE 'font-serif|playfair' "$REPO/app" "$REPO/components"   # debe salir vacío
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): visor abierto. Cambian de aspecto y no de alto: 404, cabecera, portada, museo, galería, reseñas, pie, menú abierto. Cambian de alto: contacto (1896 → 1860 px).
- **Zonas a 1280 px.** Idénticas (0 px): visor abierto. Cambian de aspecto y no de alto: 404, cabecera, portada, museo, galería, reseñas, contacto, pie.
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Textos bajo el contraste AA (375 / 1280) | 6 / 7 | 6 / 6 |
  | Textos con contraste justo (375 / 1280) | 3 / 3 | 3 / 4 |
- **Peso al cargar** (KiB): móvil 805 → 767 (fuentes 66 → 28); escritorio 1131 → 1093.
- **Altura de la página completa** (375 / 1280 px): 9419 → 9383 / 5187 (igual) px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- fuentes al cargar: de 66 a 28 KiB, en móvil y en escritorio (el total baja de 805 a 767 KiB y de 1131 a 1093 KiB);
- un solo `.woff2` servido (28 KiB) y ninguna petición con «playfair»: `fontFaces` solo lista `sourceSans`, y las peticiones pasan de 19 a 18 en móvil y de 20 a 19 en escritorio;
- `grep -rn font-serif app components` sale vacío, y el `h1`, el `h2` y el cuerpo usan `sourceSans`.

**Commit:**

```
Títulos en Source Sans 3 y fuera Playfair Display

Los títulos usan el token --font-heading, que apunta a Source Sans 3, la
misma familia del texto. Es la opción «sin serifa» que eligió el
propietario, y la letra de los títulos se puede cambiar en una sola línea.

Se borran el archivo de Playfair Display y su licencia: una fuente menos y
38 KB menos en cada carga. El README de las fuentes queda al día.
```

**Vetar o revertir:**
- **Vetar** (mantener Playfair): `--font-heading: var(--font-playfair)`, conservando la constante de `layout.tsx` y los dos archivos. No está probado: cambian las alturas.
- **Revertir** después de aplicar los PRs siguientes: es mejor cambiar solo ese token, porque revertir el commit choca con las líneas que reescriben ellos.

---

### PR-04 · `design/04-botones`

**Objetivo:** D10 (botones de 14 px), D11 (botones de 36–40 px), D15 (tres implementaciones) y parte de D04 («Ver Galería»).

**Archivos:** `components/ui/button.tsx`, `components/about.tsx`, `components/reviews.tsx`, `app/not-found.tsx`.

**Diseño:** el de §3.7.
- **Base:** `rounded-lg text-base font-semibold transition-colors` (antes `rounded-md text-sm font-medium transition-all`), con iconos `[&_svg:not([class*='size-'])]:size-5`.
- **Variantes:** `default`, sin `shadow-xs`; `outline`, la nueva.
- **Tamaños:**
  - `default`: `h-11 px-5 has-[>svg]:px-4`;
  - `sm`: `h-9 gap-1.5 px-3 has-[>svg]:px-2.5`;
  - `lg`: `h-12 px-7 text-lg has-[>svg]:px-6`;
  - `icon`: `size-11`.
- **«Ver en el mapa»:** `<Button asChild><a href="#contacto"><MapPin />Ver en el mapa</a></Button>`.
- **«Ver todas las reseñas en Google»:** `<Button asChild size="lg">`, con el mismo `<a>` (mismos `href`, `target` y `rel`).
- **«Volver al inicio» de la 404:** `<Button asChild size="lg"><Link href="/">…</Link></Button>`.

**Pasos:**

**Paso 1 · `components/ui/button.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
rounded-md text-sm font-medium transition-all
```

Poner:

```tsx
rounded-lg text-base font-semibold transition-colors
```

**Paso 2 · `components/ui/button.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
[&_svg:not([class*='size-'])]:size-4
```

Poner:

```tsx
[&_svg:not([class*='size-'])]:size-5
```

**Paso 3 · `components/ui/button.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
"bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
```

Poner:

```tsx
"bg-primary text-primary-foreground hover:bg-primary/90",
```

**Paso 4 · `components/ui/button.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
"border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
```

Poner:

```tsx
"border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
```

**Paso 5 · `components/ui/button.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
```

Poner:

```tsx
        default: "h-11 px-5 has-[>svg]:px-4",
        sm: "h-9 gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-12 px-7 text-lg has-[>svg]:px-6",
        icon: "size-11",
```

**Paso 6 · terminal — quitar los espacios al final de las líneas de los dos enlaces que se reescriben (así los textos de abajo coinciden exactamente)**

```bash
sed -i 's/[ \t]*$//' components/about.tsx components/reviews.tsx
git diff --stat -- components/about.tsx components/reviews.tsx
```

**Paso 7 · `components/about.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
import { Card, CardContent } from "@/components/ui/card"
```

Poner:

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
```

**Paso 8 · `components/about.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
              <a
                href="#contacto"
                className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium text-sm gap-2"
              >
                <MapPin className="h-4 w-4" />
                Ver en el mapa
              </a>
```

Poner:

```tsx
              <Button asChild>
                <a href="#contacto">
                  <MapPin />
                  Ver en el mapa
                </a>
              </Button>
```

**Paso 9 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
import { Badge } from "@/components/ui/badge"
```

Poner:

```tsx
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
```

**Paso 10 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<div className="mt-12 text-center">
            <a
              href="https://
```

Poner:

```tsx
<div className="mt-12 text-center">
            <Button asChild size="lg">
              <a
                href="https://
```

**Paso 11 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
            >
              Ver todas las reseñas en Google
            </a>
```

Poner:

```tsx
?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver todas las reseñas en Google
              </a>
            </Button>
```

**Paso 12 · `app/not-found.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
import Link from "next/link"
```

Poner:

```tsx
import Link from "next/link"
import { Button } from "@/components/ui/button"
```

**Paso 13 · `app/not-found.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
      <Link
        href="/"
        className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        Volver al inicio
      </Link>
```

Poner:

```tsx
      <Button asChild size="lg">
        <Link href="/">Volver al inicio</Link>
      </Button>
```

**Zonas que cambian:**
- la cabecera a 375 px: el botón de menú pasa de 36 a 44 px;
- la portada: botones de 48 px con texto de 18 px;
- el botón de «Ubicación» en museo y el botón final de reseñas;
- la 404.

**Zonas que no cambian (0 px):**
- la cabecera a 1280 px;
- galería, contacto y pie.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=04; ANT=design/03-titulos; RAMA=design/04-botones
```

En los pasos 4 y 5, esas zonas deben dar 0 px: la galería, «Contacto», el pie, el visor y la cabecera a 1280 px. Museo y reseñas cambian de alto (los botones nuevos son 8 px más altos), y el resto cambia de aspecto:

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas galeria,contacto,pie,visor,1280:cabecera 2>&1 | tee "$OUT/pr-$N-d.log"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): galería, contacto, pie, visor abierto. Cambian de aspecto y no de alto: 404, cabecera, portada, menú abierto. Cambian de alto: museo (2068 → 2076 px), reseñas (1910 → 1918 px).
- **Zonas a 1280 px.** Idénticas (0 px): cabecera, galería, contacto, pie, visor abierto. Cambian de aspecto y no de alto: 404, portada. Cambian de alto: museo (1006 → 1014 px), reseñas (1058 → 1066 px).
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Textos bajo el contraste AA (375 / 1280) | 6 / 6 | 7 / 7 |
  | Textos con contraste justo (375 / 1280) | 3 / 4 | 2 / 3 |
  | Textos de menos de 16 px a 375 | 22 | 18 |
  | Zonas táctiles a 375: <24 px / <44 px, del total | 6 / 14 de 20 | 6 / 9 de 20 |
  | Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie) | 800 / 1006 / 876 / 1058 / 1070 / 377 | 800 / 1014 / 876 / 1066 / 1070 / 377 |
  | Textos de menos de 16 px a 375 por zona (cabecera / portada / museo / galería / reseñas / contacto / pie) | 1 / 2 / 1 / 0 / 10 / 3 / 5 | 1 / 0 / 0 / 0 / 9 / 3 / 5 |
- **Peso al cargar** (KiB): sin cambios (móvil 767; escritorio 1093).
- **Altura de la página completa** (375 / 1280 px): 9383 → 9399 / 5187 → 5203 px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- a 375 px, entre las zonas táctiles de menos de 44 px ya no hay botones ni el menú: quedan 9 de 20 (antes, 14), y son los enlaces del pie, el teléfono de «Contacto» y los dos iconos de redes (PR-11 y PR-12). El botón de menú pasa de 36×36 a 44×44 px;
- textos de menos de 16 px a 375 px: de 22 a 18 (portada, de 2 a 0; museo, de 1 a 0; reseñas, de 10 a 9);
- texto visible sin cambios, con los mismos `href`, `target` y `rel` en los tres enlaces que pasan a `Button`.

**Estado intermedio.** La portada todavía lleva el velo uniforme del 40 % (PR-07 lo sustituye) y sus botones son más altos, así que el contenido sube sobre otra parte de la foto. Los textos bajo el contraste AA pasan de 6 y 6 a 7 y 7: «Ver Galería» a 375 px baja de 4,77 a 4,30:1, y el h1 a 1280 px de 3,24 a 3,00:1, justo por debajo de su umbral de 3:1. Los dos se corrigen en PR-07 (§3.9).

**Commit:**

```
Botones con un solo estilo y de 44 a 48 px de alto

Button pasa a esquinas de 8 px, texto de 16 px en seminegrita y sin sombra.
Los tamaños son de 44 px (default e icon) y de 48 px (lg), y la variante
outline lleva un borde de 2 px del color principal.

«Ver en el mapa», «Ver todas las reseñas en Google» y «Volver al inicio»
pasan a Button asChild: hasta ahora eran enlaces con clases copiadas a mano,
de 36 y 40 px y con texto de 14 px.
```

**Vetar o revertir:** se revierte el commit. PR-13 usa `Button` con los tamaños nuevos.

---

### PR-05 · `design/05-ancho-ritmo`

**Objetivo:** D12 (subtítulos), D14 y la base común de §3.5.

**Archivos:** `components/about.tsx`, `components/gallery.tsx`, `components/reviews.tsx`, `components/contact.tsx`, `components/footer.tsx`.

**Diseño:**
- **En las cuatro secciones:**
  - contenedor: `container mx-auto px-4` pasa a `mx-auto max-w-6xl px-4 sm:px-6 lg:px-8`;
  - relleno: `py-20` pasa a `py-16 md:py-24`;
  - encabezado: `text-center mb-16` pasa a `text-center mb-12 md:mb-16`;
  - h2: con `text-balance`;
  - subtítulo: `text-lg text-muted-foreground max-w-2xl mx-auto` pasa a `text-lg md:text-xl text-balance text-muted-foreground max-w-xl mx-auto`.
- **Pie:** solo el contenedor.

**Pasos:**

**Paso 1 · `components/about.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<section id="sobre-nosotros" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">Sobre el Museo</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
```

Poner:

```tsx
<section id="sobre-nosotros" className="py-16 md:py-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance text-primary mb-4">Sobre el Museo</h2>
          <p className="text-lg md:text-xl text-balance text-muted-foreground max-w-xl mx-auto">
```

**Paso 2 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<section id="reseñas" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">Lo que dicen nuestros visitantes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
```

Poner:

```tsx
<section id="reseñas" className="py-16 md:py-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance text-primary mb-4">Lo que dicen nuestros visitantes</h2>
          <p className="text-lg md:text-xl text-balance text-muted-foreground max-w-xl mx-auto">
```

**Paso 3 · `components/contact.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<section id="contacto" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">Información de Contacto</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
```

Poner:

```tsx
<section id="contacto" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance text-primary mb-4">Información de Contacto</h2>
          <p className="text-lg md:text-xl text-balance text-muted-foreground max-w-xl mx-auto">
```

**Paso 4 · `components/gallery.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<section id="galeria" className="py-20">
			<div className="container mx-auto px-4">
				<div className="text-center mb-16">
					<h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
						Galería
					</h2>
					<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
```

Poner:

```tsx
<section id="galeria" className="py-16 md:py-24">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-12 md:mb-16">
					<h2 className="font-heading text-3xl md:text-4xl font-bold text-balance text-primary mb-4">
						Galería
					</h2>
					<p className="text-lg md:text-xl text-balance text-muted-foreground max-w-xl mx-auto">
```

**Paso 5 · `components/footer.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<div className="container mx-auto px-4">
```

Poner:

```tsx
<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
```

**Zonas que cambian:** museo, galería, reseñas, contacto y pie (ancho y alturas).

**Zonas que no cambian (0 px):** cabecera, portada y 404.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=05; ANT=design/04-botones; RAMA=design/05-ancho-ritmo
```

En los pasos 4 y 5, esas zonas deben dar 0 px. El resto (museo, galería, reseñas, contacto y pie) cambia de ancho y de alto:

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas cabecera,portada,404,menu,visor 2>&1 | tee "$OUT/pr-$N-d.log"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, cabecera, portada, pie, menú abierto, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: museo (2076 → 2028 px), galería (2028 → 1980 px), reseñas (1918 → 1870 px), contacto (1860 → 1812 px).
- **Zonas a 1280 px.** Idénticas (0 px): 404, cabecera, portada, visor abierto. Cambian de aspecto y no de alto: pie. Cambian de alto: museo (1014 → 1062 px), galería (876 → 908 px), reseñas (1066 → 1126 px), contacto (1070 → 1122 px).
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Peor contraste frente a su umbral, p5/umbral (375 / 1280) | 0,52 / 0,54 | 0,52 / 0,52 |
  | Espacio al saltar a una sección, mínimo (375 / 1280) | 3 / 3 px | -13 / 19 px |
  | Línea más larga de párrafo multilínea (375 / 1280 / 1536) | 56 / 89 / 108 | 56 / 80 / 80 |
  | Palabras sueltas en la última línea (375 / 1280 / 1536) | 0 / 1 / 1 | 0 / 0 / 0 |
  | Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie) | 800 / 1014 / 876 / 1066 / 1070 / 377 | 800 / 1062 / 908 / 1126 / 1122 / 377 |
  | Línea más larga por zona, sin subtítulos, a 1280 (museo / galería / reseñas / contacto / pie) | 89 / — / 81 / — / 60 | 76 / — / 70 / 53 / 60 |
  | Línea más larga por zona, sin subtítulos, a 1536 (museo / galería / reseñas / contacto / pie) | 108 / — / 102 / — / 60 | 76 / — / 70 / 53 / 60 |
  | Subtítulos de sección: línea más larga a 1280 y a 1536 | 87 (1 suelta) y 87 (1 suelta) | 68 (0 sueltas) y 68 (0 sueltas) |
  | Reseñas: diferencia entre los pies de una misma fila (768 / 1280 / 1536) | 24 / 24 / 0 px | 24 / 0 / 0 px |
  | Interior: proporción mostrada (375 / 1280 / 1536) | 1,07 / 1,88 / 2,28 | 1,07 / 1,63 / 1,63 |
  | Máquinas de coser (galería): proporción (375 / 1280 / 1536) | 1,33 / 1,55 / 1,89 | 1,33 / 1,35 / 1,35 |
- **Peso al cargar** (KiB): sin cambios (móvil 767; escritorio 1093).
- **Altura de la página completa** (375 / 1280 px): 9399 → 9207 / 5203 → 5395 px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- subtítulos de 75 caracteres por línea como mucho y sin palabras sueltas, a 1280 y a 1536 px: la línea más larga pasa de 87 a 68 caracteres, con 0 palabras sueltas (antes, 1) en los dos anchos;
- desbordamiento horizontal 0 de 320 a 1536 px, y 0 en los 5 escenarios de la auditoría.

**Estado intermedio.** Con el relleno de sección más pequeño (`py-16`), el espacio al saltar a una sección con el menú pasa de 3 / 3 px a -13 / 19 px (375 / 1280 px): a 375 px, el título queda 13 px debajo de la cabecera. PR-06 añade `scroll-padding-top` y lo deja en 63 y 95 px (§8.1), así que PR-06 se aplica justo después de PR-05.

**Lo que queda por corregir** tras este PR: en «Sobre el museo» la línea más larga mide 76 caracteres a 1280 y a 1536 px (PR-08 la deja en 68), y los pies de las reseñas ya coinciden a 1280 px (0 px de diferencia) pero no a 768 (24 px; PR-10).

**Commit:**

```
Ancho, márgenes y ritmo vertical comunes en las secciones

Contenedor de 1152 px como máximo, con márgenes de 16, 24 y 32 px. Antes
el contenido llegaba a 1504 px y los subtítulos pasaban de 100 caracteres
por línea.

Las secciones tienen 64 px de relleno en el móvil y 96 px desde 768 px, y
todos los encabezados de sección llevan el mismo margen. Los subtítulos
miden 18–20 px, se limitan a max-w-xl y se equilibran con text-balance, así
que ya no dejan palabras sueltas.
```

**Vetar o revertir:** se revierte el commit. Si ya están aplicados los PRs de secciones (08 a 12), hay que revertirlos antes, porque reescriben esas líneas.

---

### PR-06 · `design/06-cabecera`

**Objetivo:** D05 (tamaño), D08, D10, D11 (menú) y D16.

**Archivos:** `components/header.tsx`, `app/globals.css`.

**Diseño:** el de §3.7.
- **Estructura:**
  - contenedor `mx-auto max-w-6xl px-4 sm:px-6 lg:px-8`;
  - fila `flex h-16 items-center justify-between gap-4`.
- **Logotipo:** `flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary`, con la «M» en `font-heading text-xl font-bold text-primary-foreground`. El grupo del logotipo y los textos va en `flex items-center gap-3` (hoy `space-x-2`).
- **Textos** (bloque `leading-tight`):
  - nombre: `font-heading text-lg font-bold text-foreground`;
  - localidad: `text-base text-muted-foreground`.
- **Menú de escritorio:** `hidden md:flex items-center gap-1`, con enlaces `rounded-lg px-3 py-2 text-base font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary`.
- **Botón de menú:** iconos `size-6`.
- **Menú móvil:**
  - contenedor `md:hidden border-t border-border py-2`;
  - lista `flex flex-col`;
  - enlaces `rounded-lg px-3 py-3 text-lg font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary`.
- **`globals.css`:** `scroll-padding-top: 4rem` en `html`, con un comentario.

**Pasos:**

**Paso 1 · `components/header.tsx` — contenido completo**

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
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary" aria-hidden="true">
              <span className="font-heading text-xl font-bold text-primary-foreground">M</span>
            </div>
            <div className="leading-tight">
              <p className="font-heading text-lg font-bold text-foreground">Museo Etnológico</p>
              <p className="text-base text-muted-foreground">Almodóvar del Río</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-base font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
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
            {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav id="menu-movil" aria-label="Navegación principal" className="md:hidden border-t border-border py-2">
            <div className="flex flex-col">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-lg font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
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

**Paso 2 · `app/globals.css` — sustituir**

Buscar (exactamente 1 vez):

```css
  html {
    scroll-behavior: smooth;
  }
```

Poner:

```css
  html {
    scroll-behavior: smooth;
    /* Altura de la cabecera fija (h-16): al saltar a una sección, su título no queda debajo */
    scroll-padding-top: 4rem;
  }
```

**Zonas que cambian:** la cabecera (de 77 a 65 px) y el menú móvil abierto.

**Zonas que no cambian (0 px):**
- la portada, capturada sin la cabecera;
- museo, galería, reseñas, contacto y pie;
- la 404.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=06; ANT=design/05-ancho-ritmo; RAMA=design/06-cabecera
```

En los pasos 4 y 5, esas zonas deben dar 0 px y el mismo alto, a 375 y a 1280 px. La portada se captura sin la cabecera, así que no cambia aunque ahora la cabecera mida 12 px menos:

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas portada,museo,galeria,resenas,contacto,pie,404,visor 2>&1 | tee "$OUT/pr-$N-d.log"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, portada, museo, galería, reseñas, contacto, pie, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: cabecera (77 → 65 px), menú abierto (310 → 342 px).
- **Zonas a 1280 px.** Idénticas (0 px): 404, portada, museo, galería, reseñas, contacto, pie, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: cabecera (77 → 65 px).
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Textos de menos de 16 px a 375 | 18 | 17 |
  | Espacio al saltar a una sección, mínimo (375 / 1280) | -13 / 19 px | 63 / 95 px |
  | Portada: h1 tapado por la cabecera (de 14 tamaños) | 5 | 4 |
  | Alto de la cabecera, mínimo / máximo de los 14 tamaños (px) | 77 / 77 | 65 / 65 |
  | Menú móvil abierto: alto de los enlaces (375) | 24 px | 52 px |
  | Textos de menos de 16 px a 375 por zona (cabecera / portada / museo / galería / reseñas / contacto / pie) | 1 / 0 / 0 / 0 / 9 / 3 / 5 | 0 / 0 / 0 / 0 / 9 / 3 / 5 |
- **Peso al cargar** (KiB): sin cambios (móvil 767; escritorio 1093).
- **Altura de la página completa** (375 / 1280 px): 9207 (igual) / 5395 (igual) px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- espacio al saltar a una sección: 63 px a 375 y 95 px a 1280 (con PR-05, -13 y 19; antes de la serie, 3 y 3);
- enlaces del menú móvil de 52 px los 5 (antes, 24 px; fila «Menú móvil abierto: alto de los enlaces»);
- «Almodóvar del Río» a 16 px (antes, 12 px), con contraste p5 de 6,53:1 a 375 px y de 6,54:1 a 1280 px; los textos de menos de 16 px de la cabecera pasan de 1 a 0, y en total de 18 a 17;
- alto de la cabecera: de 77 a 65 px en los 14 tamaños de pantalla y en las dos comparaciones por zonas; el menú abierto a 375 px pasa de 310 a 342 px;
- menú: «Abrir menú» con `aria-expanded=false` pasa a «Cerrar menú» con `true`, como antes (el botón mide 44×44 px).

**Efecto en la portada.** Con la cabecera más baja, el h1 queda tapado en 4 de los 14 tamaños de pantalla (antes, 5). PR-07 lo deja en 0.

**Commit:**

```
Cabecera de 64 px con textos legibles y menú más fácil de pulsar

La cabecera baja de 77 a 65 px y se alinea con el contenido, de 1152 px. El
nombre del museo va en 18 px y la localidad en 16 px (antes, 12 px con
contraste justo). Los enlaces del menú cambian de fondo al pasar el ratón,
el botón de menú mide 44 px y, en el móvil, los enlaces miden 52 px.

Con scroll-padding-top, al saltar a una sección su título deja de quedar a
3 px de la cabecera.
```

**Vetar o revertir:** se revierte el commit; es independiente.

---

### PR-07 · `design/07-portada`

**Objetivo:** D04, D07 y D18; G03.

**Archivos:** `components/hero.tsx`.

**Diseño:**
- **`section`:** `relative flex min-h-[100svh] flex-col justify-end pt-16 [--ring:var(--background)]`. Se quitan `min-h-screen items-center justify-center overflow-hidden`.
- **Foto:** `w-full h-full object-cover object-left`, con `fetchPriority="high"` como hoy.
- **Velo:** `absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/10`.
- **Contenido:** `relative z-10 mx-auto w-full max-w-6xl px-4 pt-10 pb-16 text-white sm:px-6 md:pb-24 lg:px-8`, con un bloque `max-w-3xl` alineado a la izquierda.
- **h1:** `font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl`.
- **Entradilla:** `mt-5 max-w-xl text-lg text-pretty md:text-xl`, sin `opacity-90`.
- **Botones:** contenedor `mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4`.
  - «Visítanos»: `size="lg"` con `bg-background text-primary hover:bg-secondary`, y `ArrowRight` con `size-5` (sin `ml-2`).
  - «Ver Galería»: `size="lg" variant="outline"` con `border-white bg-transparent text-white hover:bg-white/15 hover:text-white`.
- **Indicador de scroll:** se borra.

**Pasos:**

**Paso 1 · `components/hero.tsx` — contenido completo**

```tsx
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] flex-col justify-end pt-16 [--ring:var(--background)]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/foto-entrada-header.webp"
          alt="Museo Etnológico de Almodóvar del Río"
          fetchPriority="high"
          className="w-full h-full object-cover object-left"
        />
        {/* Velo más oscuro abajo, donde va el texto */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-10 pb-16 text-white sm:px-6 md:pb-24 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Descubre la Historia Viva de Almodóvar del Río
          </h1>
          <p className="mt-5 max-w-xl text-lg text-pretty md:text-xl">
            Explora nuestras colecciones etnológicas y sumérgete en la cultura local que ha definido nuestra región
            durante siglos.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button asChild size="lg" className="bg-background text-primary hover:bg-secondary">
              <a href="#contacto">
                Visítanos
                <ArrowRight className="size-5" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white bg-transparent text-white hover:bg-white/15 hover:text-white"
            >
              <a href="#galeria">Ver Galería</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
```

**Zonas que cambian:** la portada.

**Zonas que no cambian (0 px):**
- la cabecera, capturada sin `main`;
- museo, galería, reseñas, contacto y pie;
- la 404.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=07; ANT=design/06-cabecera; RAMA=design/07-portada
```

En los pasos 4 y 5, solo cambia la portada: las demás zonas, a 375 y a 1280 px, deben dar 0 px y el mismo alto.

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas cabecera,museo,galeria,resenas,contacto,pie,404,menu,visor 2>&1 | tee "$OUT/pr-$N-d.log"
```

La portada en los 14 tamaños de pantalla, antes → después (opción `--portada` de `comparar-medidas.mjs`), y el contraste de sus textos:

```bash
node "$TOOLS/comparar-medidas.mjs" "$OUT/pr-$N-d/medidas-antes/medidas.json" "$OUT/pr-$N-d/medidas-despues/medidas.json" --portada --texto "Descubre la Historia" --texto "Explora nuestras" --texto "Ver Galer" --texto "Visítanos"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, cabecera, museo, galería, reseñas, contacto, pie, menú abierto, visor abierto. Cambian de aspecto y no de alto: portada.
- **Zonas a 1280 px.** Idénticas (0 px): 404, cabecera, museo, galería, reseñas, contacto, pie, visor abierto. Cambian de aspecto y no de alto: portada.
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Textos bajo el contraste AA (375 / 1280) | 7 / 7 | 5 / 5 |
  | Textos con contraste justo (375 / 1280) | 2 / 3 | 2 / 2 |
  | Línea más larga de párrafo multilínea (375 / 1280 / 1536) | 56 / 80 / 80 | 56 / 76 / 76 |
  | Portada: h1 tapado por la cabecera (de 14 tamaños) | 4 | 0 |
  | Portada: botones fuera de la primera pantalla (de 14) | 0 | 1 |
- **Peso al cargar** (KiB): móvil 767 → 767; escritorio 1093 → 1093.
- **Altura de la página completa** (375 / 1280 px): 9207 (igual) / 5395 (igual) px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- en los 14 tamaños de pantalla de `medir.mjs`, el h1 nunca queda bajo la cabecera: 0 de 14 (antes, 4; en `1811507`, 5), y el h1 queda a 39 px o más de la cabecera (a 47 px en 320×568);
- a 568×320 la portada crece de 320 a 464 px y los botones terminan a 400 px: debajo de la primera pantalla, a 80 px de su borde, sin tapar nada. Es el único tamaño de los 14 donde los botones no caben (antes, 0); a 667×375, 740×360 y 844×390 la portada crece (a 420, 420 y 452 px) y los botones caben;
- el h1 y la entradilla superan su umbral (percentil 5): el h1, 12,54:1 a 375 px y 7,46:1 a 1280 px (umbral 3:1; antes, 3,68 y 3,00); la entradilla, 10,87:1 y 9,67:1 (umbral 4,5:1; antes, 3,62 y 3,93). «Ver Galería» sube de 4,30 a 15,32:1 a 375 px y «Visítanos» queda en 6,31:1;
- 0 animaciones continuas: `anim` pasa de 2 a 0 en los escenarios `desktop`, `tablet`, `mobile` y `no-js` (con movimiento reducido ya era 0);
- foco: las 18 paradas cumplen, y las dos de la portada («Visítanos», con 1214 px de 776 necesarios, y «Ver Galería», con 1202 de 768) llevan el contorno claro;
- el peso no cambia: móvil 767 KiB y escritorio 1093 KiB.

**Lo que queda por corregir** tras este PR: los textos bajo el contraste AA bajan de 7 y 7 a 5 y 5, y son los 5 títulos de la galería de cada ancho (PR-09). Además, a 1280 px y a 1536 px la línea más larga de un párrafo baja de 80 a 76 caracteres (la entradilla de la portada ya no es la peor).

**Commit:**

```
Portada con el texto abajo a la izquierda y velo degradado

La portada ocupa el alto visible (100svh) y deja el contenido al final de
la sección, así que el título ya no queda bajo la cabecera en pantallas
bajas ni en el móvil apaisado. El velo es un degradado (85 % abajo, 10 %
arriba) y la foto se encuadra a la izquierda: en el móvil se ve el cartel
del museo en lugar de solo la fuente.

El botón principal pasa a crema con texto óxido y pesa más que el
secundario. Se quita el indicador animado de scroll, que pisaba los botones
en pantallas bajas.
```

**Vetar o revertir:**
- **Encuadre a la izquierda:** se quita `object-left`, y la foto vuelve a centrarse.
- **Indicador:** recuperarlo exige reservarle sitio en la composición nueva y volver a medir D07; no está probado.
- **Todo el PR:** se revierte el commit.

---

### PR-08 · `design/08-museo`

**Objetivo:** D12 (párrafos), D13 (foto del interior) y D15 (pesos).

**Archivos:** `components/about.tsx`.

**Diseño:**
- **Párrafos de «Nuestra Historia»:** se añade `text-lg` (18 px), con el mismo `leading-relaxed` y el mismo color.
- **Foto del interior:** `w-full h-80 object-cover rounded-lg shadow-lg` pasa a `aspect-[4/3] w-full rounded-lg object-cover`.
- **Títulos de las tres tarjetas (`h4`):** `font-bold` pasa a `font-semibold`.

**Pasos:**

**Paso 1 · `components/about.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<p className="text-muted-foreground mb-4 leading-relaxed">
```

Poner:

```tsx
<p className="text-lg text-muted-foreground mb-4 leading-relaxed">
```

**Paso 2 · `components/about.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<p className="text-muted-foreground leading-relaxed">
```

Poner:

```tsx
<p className="text-lg text-muted-foreground leading-relaxed">
```

**Paso 3 · `components/about.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
className="w-full h-80 object-cover rounded-lg shadow-lg"
```

Poner:

```tsx
className="aspect-[4/3] w-full rounded-lg object-cover"
```

**Paso 4 · `components/about.tsx` — sustituir**

Buscar (exactamente 3 veces; se sustituyen todas):

```tsx
<h4 className="font-heading text-xl font-bold text-primary mb-2">
```

Poner:

```tsx
<h4 className="font-heading text-xl font-semibold text-primary mb-2">
```

**Zonas que cambian:** museo.

**Zonas que no cambian (0 px):** todas las demás.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=08; ANT=design/07-portada; RAMA=design/08-museo
```

En los pasos 4 y 5, solo cambia «Sobre el museo» (de alto, sobre todo a 1280 px): las demás zonas deben dar 0 px y el mismo alto.

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas cabecera,portada,galeria,resenas,contacto,pie,404,menu,visor 2>&1 | tee "$OUT/pr-$N-d.log"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, cabecera, portada, galería, reseñas, contacto, pie, menú abierto, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: museo (2028 → 2031 px).
- **Zonas a 1280 px.** Idénticas (0 px): 404, cabecera, portada, galería, reseñas, contacto, pie, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: museo (1062 → 1132 px).
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Línea más larga de párrafo multilínea (375 / 1280 / 1536) | 56 / 76 / 76 | 56 / 70 / 70 |
  | Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie) | 800 / 1062 / 908 / 1126 / 1122 / 377 | 800 / 1132 / 908 / 1126 / 1122 / 377 |
  | Línea más larga por zona, sin subtítulos, a 1280 (museo / galería / reseñas / contacto / pie) | 76 / — / 70 / 53 / 60 | 68 / — / 70 / 53 / 60 |
  | Línea más larga por zona, sin subtítulos, a 1536 (museo / galería / reseñas / contacto / pie) | 76 / — / 70 / 53 / 60 | 68 / — / 70 / 53 / 60 |
  | Interior: proporción mostrada (375 / 1280 / 1536) | 1,07 / 1,63 / 1,63 | 1,33 / 1,33 / 1,33 |
- **Peso al cargar** (KiB): sin cambios (móvil 767; escritorio 1093).
- **Altura de la página completa** (375 / 1280 px): 9207 → 9209 / 5395 → 5465 px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- líneas de «Nuestra Historia» de 75 caracteres como mucho, a 1280 y a 1536 px: la línea más larga de la zona pasa de 76 a 68 caracteres (y la de cualquier párrafo de la página, de 76 a 70, en las reseñas);
- foto del interior a 1,33 en 375, 1280 y 1536 px (antes, 1,07 / 1,63 / 1,63);
- peso móvil al cargar de 805 KiB como mucho: 767 KiB, sin cambios, y las mismas 5 fotos al cargar (ninguna foto más de la galería entra en la carga diferida).

**Títulos de las tarjetas.** Con `font-semibold` (peso 600), los `h4` de «Ubicación», «Misión» y «Comunidad» (20 px) dejan de contar como texto grande, y su umbral pasa de 3:1 a 4,5:1. Siguen por encima, con un percentil 5 de 6,75:1.

**Commit:**

```
Sobre el museo: texto de 18 px, foto entera y títulos coherentes

Los párrafos de «Nuestra Historia» pasan a 18 px: en su columna dejan de
superar los 75 caracteres por línea. La foto del interior deja el alto fijo
y la sombra y se muestra en su proporción, 4:3, entera a cualquier ancho
(antes perdía hasta el 42 % del alto). Los títulos de las tarjetas van en
seminegrita, como los demás títulos de tarjeta.
```

**Vetar o revertir:** se revierte el commit; es independiente.

---

### PR-09 · `design/09-galeria`

**Objetivo:** D03, D13 (galería) y G06. Mantiene resuelto D01.

**Archivos:** `components/gallery.tsx`.

**Diseño:**
- **Estructura:** sin `Card`. Cada foto es el botón que abre su visor, con Radix como hoy. Se importa `cn`.
- **Rejilla:** `grid gap-4 sm:grid-cols-2 lg:grid-cols-3`.
- **Botón de cada foto:** `group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg bg-secondary text-left`, más el mosaico:
  - la primera: `sm:col-span-2 sm:aspect-video lg:row-span-2 lg:aspect-auto`;
  - la última: `sm:col-span-2 sm:aspect-video lg:col-span-1 lg:aspect-[4/3]`.
- **Foto:** `absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]`, con `alt=""`, `loading="lazy"` y `decoding="async"` como hoy. Se quita la capa que oscurecía al pasar el ratón.
- **Título:** banda `absolute inset-x-0 bottom-0 bg-inverse/85 px-4 py-3`, con el texto en `block text-base font-semibold text-white` (y `sm:text-lg` en la destacada).
- **Visor:**
  - `DialogContent`: `sm:max-w-4xl gap-3 border-none bg-transparent p-0 shadow-none text-white [--ring:var(--background)]`;
  - «Cerrar», en una fila propia (`flex justify-end`): `inline-flex size-11 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/25`, con el icono en `size-6`;
  - foto: `mx-auto max-h-[70vh] max-w-full rounded-lg object-contain`;
  - título debajo de la foto: `DialogTitle` con `text-center text-lg font-semibold leading-snug text-white md:text-xl`;
  - `DialogDescription`: `sr-only` con el `alt`, como hoy.
- **Sin cambios:** `aria-label` («Ampliar imagen: …»), textos, `alt` y orden de las fotos.

**Pasos:**

**Paso 1 · `components/gallery.tsx` — contenido completo**

```tsx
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
									{/* Banda oscura opaca al 85 %: el título se lee sobre cualquier foto (9,8:1 en el peor caso) */}
									<span className="absolute inset-x-0 bottom-0 bg-inverse/85 px-4 py-3">
										<span className={cn("block text-base font-semibold text-white", index === 0 && "sm:text-lg")}>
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
```

**Zonas que cambian:** la galería y el visor abierto. Se revisa también a 768 px (dos columnas).

**Zonas que no cambian (0 px):** todas las demás.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=09; ANT=design/08-museo; RAMA=design/09-galeria
```

En los pasos 4 y 5, solo cambian la galería y el visor abierto: las demás zonas deben dar 0 px. La galería lleva dos columnas desde 640 px, así que se compara también a 768 px (`--anchos 375,768,1280`):

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas cabecera,portada,museo,resenas,contacto,pie,404,menu --anchos 375,768,1280 2>&1 | tee "$OUT/pr-$N-d.log"
```

Los títulos de la galería, antes → después (opción `--sec`), y la proporción mostrada de cada foto (opción `--fotos`):

```bash
node "$TOOLS/comparar-medidas.mjs" "$OUT/pr-$N-d/medidas-antes/medidas.json" "$OUT/pr-$N-d/medidas-despues/medidas.json" --sec "#galeria" --fotos
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, cabecera, portada, museo, reseñas, contacto, pie, menú abierto. Cambian de aspecto y no de alto: visor abierto. Cambian de alto: galería (1980 → 1936 px).
- **Zonas a 768 px.** Idénticas (0 px): 404, cabecera, portada, museo, reseñas, contacto, pie. Cambian de aspecto y no de alto: visor abierto. Cambian de alto: galería (1190 → 1754 px).
- **Zonas a 1280 px.** Idénticas (0 px): 404, cabecera, portada, museo, reseñas, contacto, pie. Cambian de aspecto y no de alto: visor abierto. Cambian de alto: galería (908 → 1192 px).
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Textos bajo el contraste AA (375 / 1280) | 5 / 5 | 0 / 0 |
  | Peor contraste frente a su umbral, p5/umbral (375 / 1280) | 0,52 / 0,52 | 1,10 / 1,10 |
  | Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie) | 800 / 1132 / 908 / 1126 / 1122 / 377 | 800 / 1132 / 1192 / 1126 / 1122 / 377 |
  | Visor: textos bajo el contraste AA a 375 y a 1280 (p5/umbral del peor) | 5 de 6, peor 0,52; 4 de 6, peor 0,55 | 0 de 6, peor 2,85; 0 de 6, peor 2,85 |
  | Máquinas de coser (galería): proporción (375 / 1280 / 1536) | 1,33 / 1,35 / 1,35 | 1,33 / 1,33 / 1,33 |
- **Peso al cargar** (KiB): móvil 767 → 767; escritorio 1093 → 1094.
- **Altura de la página completa** (375 / 1280 px): 9209 → 9165 / 5465 → 5749 px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- los 6 títulos a 4,5:1 o más (percentil 5), en la rejilla y en el visor. En la rejilla, de 2,35–6,08:1 a 10,61–12,85:1 a 375 px y de 2,35–6,00:1 a 10,94–12,94:1 a 1280 px (el cálculo del peor caso, con la banda sobre blanco puro, daba 9,81:1). En el visor, de 2,33–6,01:1 (375 px) y 2,48–8,47:1 (1280 px) a 12,83–19,52:1 en los dos anchos. Los textos bajo el umbral AA pasan de 5 y 5 a 0 y 0;
- recortes fijos en cada punto de corte, como en la tabla de §3.6. La opción `--fotos` da la proporción mostrada a 375 / 639 / 640 / 767 / 768 / 1023 / 1024 / 1280 / 1536 px: las motos, 1,33 / 1,33 / 1,78 / 1,78 / 1,78 / 1,78 / 1,32 / 1,32 / 1,32; la última, 1,33 / 1,33 / 1,78 / 1,78 / 1,78 / 1,78 / 1,33 / 1,33 / 1,33; las otras cuatro, 1,33 en los nueve anchos. Antes (con PR-01 a PR-08 aplicados) las seis daban 1,33 / 2,36 / 2,3 / 2,8 / 1,35 / 1,85 / 1,18 / 1,35 / 1,35 (en `1811507`, antes de PR-05, 1,33 / 2,36 / 2,37 / 2,37 / 1,38 / 1,38 / 1,22 / 1,55 / 1,89). Las máquinas de coser (cuadradas) pasan a perder siempre el 25 % del alto, en lugar de hasta el 64 % (a 767 px, con PR-01 a PR-08 aplicados);
- teclado: Enter abre el visor y el foco va a «Cerrar»; Escape lo cierra y el foco vuelve a la miniatura («Ampliar imagen: Colección de Motos»); el clic fuera también lo cierra, como antes;
- foco: las 18 paradas cumplen, y las 6 miniaturas conservan el contorno de 3 px, que ahora lo dibuja el propio botón (antes, la tarjeta, con `has-focus-visible`);
- peso móvil al cargar de 805 KiB como mucho: 767 KiB, sin cambios (las mismas 5 fotos al cargar). En escritorio pasa de 1093 a 1094 KiB.

**Alto de la galería.** Baja a 375 px y sube a 768 y a 1280 px porque la rejilla pasa de fotos de 256 px de alto fijo a un mosaico de huecos 4:3: la primera foto va a todo el ancho desde 640 px (en 16:9) y ocupa 2×2 huecos desde 1024 px, y la última va a todo el ancho entre 640 y 1023 px.

**Commit:**

```
Galería en mosaico con recortes fijos y títulos legibles

La primera foto es la destacada (2×2 en ordenador, a todo el ancho en
tableta) y las demás van en huecos de 4:3. El recorte ya no cambia con el
ancho: antes la foto cuadrada de las máquinas de coser perdía hasta el 58 %
del alto.

El título de cada foto va sobre una banda oscura opaca al 85 % (9,8:1 en el
peor caso; antes, 2,35:1 en el percentil 5). En el visor, el título va debajo de la
foto y «Cerrar» mide 44 px. El zoom al pasar el ratón es más suave y se
desactiva con «reducir movimiento».
```

**Vetar o revertir:** se revierte el commit; es independiente. Con él vuelve la rejilla actual con el foco nuevo de PR-02.

---

### PR-10 · `design/10-resenas`

**Objetivo:** D10 y D21; la parte de D20 que toca a las reseñas.

**Archivos:** `components/reviews.tsx`.

**Diseño:**
- **Estrellas llenas:** `text-yellow-500 fill-yellow-500` pasa a `text-star fill-star`.
- **Distintivo:** `bg-green-700 text-white px-3 py-1 text-sm` pasa a `bg-inverse text-inverse-foreground rounded-lg px-3 py-1 text-base`; el resto, igual.
- **Fecha y «Publicado en Google Maps»:** `text-xs` pasa a `text-base`.
- **Pie de cada tarjeta:** `CardFooter` con `mt-auto pt-0`, para que quede abajo y alineado con el de la tarjeta vecina.
- **Comillas:** el icono pasa a `absolute left-0 top-0 h-6 w-6 text-primary/20 rotate-180` (hoy `-top-2 -left-2`), y el texto, a `pl-8` (hoy `pl-4`).

**Pasos:**

**Paso 1 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
index < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
```

Poner:

```tsx
index < rating ? "text-star fill-star" : "text-gray-300"
```

**Paso 2 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<Badge className="bg-green-700 text-white px-3 py-1 text-sm flex items-center gap-2">
```

Poner:

```tsx
<Badge className="bg-inverse text-inverse-foreground rounded-lg px-3 py-1 text-base flex items-center gap-2">
```

**Paso 3 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<p className="text-xs text-muted-foreground">{review.date}</p>
```

Poner:

```tsx
<p className="text-base text-muted-foreground">{review.date}</p>
```

**Paso 4 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<CardFooter className="pt-0">
                  <p className="text-xs text-muted-foreground italic">Publicado en Google Maps</p>
```

Poner:

```tsx
<CardFooter className="mt-auto pt-0">
                  <p className="text-base text-muted-foreground italic">Publicado en Google Maps</p>
```

**Paso 5 · `components/reviews.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<Quote className="absolute -top-2 -left-2 h-6 w-6 text-primary/20 rotate-180" />
                    <p className="text-muted-foreground pl-4">{review.text}</p>
```

Poner:

```tsx
<Quote className="absolute left-0 top-0 h-6 w-6 text-primary/20 rotate-180" />
                    <p className="text-muted-foreground pl-8">{review.text}</p>
```

**Zonas que cambian:** reseñas.

**Zonas que no cambian (0 px):** todas las demás.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=10; ANT=design/09-galeria; RAMA=design/10-resenas
```

En los pasos 4 y 5, solo cambian las reseñas (de alto): las demás zonas deben dar 0 px y el mismo alto, a 375 y a 1280 px.

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas cabecera,portada,museo,galeria,contacto,pie,404,menu,visor 2>&1 | tee "$OUT/pr-$N-d.log"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, cabecera, portada, museo, galería, contacto, pie, menú abierto, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: reseñas (1870 → 1958 px).
- **Zonas a 1280 px.** Idénticas (0 px): 404, cabecera, portada, museo, galería, contacto, pie, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: reseñas (1126 → 1182 px).
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Textos con contraste justo (375 / 1280) | 2 / 2 | 0 / 0 |
  | Peor contraste frente a su umbral, p5/umbral (375 / 1280) | 1,10 / 1,10 | 1,39 / 1,39 |
  | Textos de menos de 16 px a 375 | 17 | 8 |
  | Línea más larga de párrafo multilínea (375 / 1280 / 1536) | 56 / 70 / 70 | 56 / 68 / 68 |
  | Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie) | 800 / 1132 / 1192 / 1126 / 1122 / 377 | 800 / 1132 / 1192 / 1182 / 1122 / 377 |
  | Textos de menos de 16 px a 375 por zona (cabecera / portada / museo / galería / reseñas / contacto / pie) | 0 / 0 / 0 / 0 / 9 / 3 / 5 | 0 / 0 / 0 / 0 / 0 / 3 / 5 |
  | Línea más larga por zona, sin subtítulos, a 1280 (museo / galería / reseñas / contacto / pie) | 68 / — / 70 / 53 / 60 | 68 / — / 68 / 53 / 60 |
  | Línea más larga por zona, sin subtítulos, a 1536 (museo / galería / reseñas / contacto / pie) | 68 / — / 70 / 53 / 60 | 68 / — / 68 / 53 / 60 |
  | Estrellas de valoración: peor contraste con su fondo (se pide 3:1) | 1,91:1 | 3,64:1 |
  | Reseñas: diferencia entre los pies de una misma fila (768 / 1280 / 1536) | 24 / 0 / 0 px | 0 / 0 / 0 px |
- **Peso al cargar** (KiB): sin cambios (móvil 767; escritorio 1094).
- **Altura de la página completa** (375 / 1280 px): 9165 → 9253 / 5749 → 5805 px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- 0 textos de menos de 16 px en las reseñas: de 9 a 0 a 375 px (en toda la página, de 17 a 8; los que quedan son los de «Contacto», 3, y los del pie, 5);
- estrellas a 3:1 o más sobre su fondo: de 1,91:1 a 3,64:1 (el peor caso, sobre la tarjeta blanca);
- pies de las dos tarjetas de una misma fila a la misma altura: diferencia de 0 / 0 / 0 px a 768 / 1280 / 1536 px (antes, 24 / 0 / 0);
- los textos con contraste justo pasan de 2 y 2 a 0 y 0, y el peor percentil 5 frente a su umbral, de 1,10 a 1,39.

**Commit:**

```
Reseñas: textos de 16 px, estrellas con contraste y tarjetas alineadas

Las fechas y «Publicado en Google Maps» pasan de 12 a 16 px, y el
distintivo «4.8 en Google», de 14 a 16 px, sobre el marrón oscuro de la
paleta. Las estrellas pasan a ocre oscuro: 3,64:1 sobre blanco frente al
1,91:1 del amarillo.

El pie de cada tarjeta queda abajo, alineado con el de su vecina, y las
comillas dejan de tocar la primera letra.
```

**Vetar o revertir:** se revierte el commit; es independiente.

---

### PR-11 · `design/11-contacto`

**Objetivo:** D10, D11 (teléfono), D17, D22 y la parte de D20 que toca al teléfono; G07.

**Archivos:** `components/contact.tsx`.

**Diseño:**
- **Horario:**
  - una rejilla común para las dos filas, `grid gap-y-1 sm:grid-cols-[auto_1fr] sm:gap-x-6 sm:gap-y-2`, con los `span` directamente en ella;
  - la etiqueta en `font-semibold text-foreground` y las horas en `text-muted-foreground`;
  - en el móvil, etiqueta encima, horas debajo y un margen entre filas; desde `sm`, dos columnas con las horas alineadas;
  - las horas de «Lunes - Sábados» van en dos `span` con `whitespace-nowrap`, partidos tras la barra, sin cambiar el texto visible («9:30 - 14:00 / 17:00 - 20:00»).
- **Tarjeta «Contacto»:**
  - se quita el icono de teléfono de la línea; el del título se queda;
  - el enlace pasa a `inline-flex min-h-11 items-center hover:text-primary transition-colors`.
- **Tarjeta del mapa:** `Card className="h-full overflow-hidden py-0"`. El mapa llega a los bordes, sin bandas; el `iframe` no cambia.
- **«Información para Visitantes»:** los `h4` llevan `text-lg` (18 px), y los párrafos pasan de `text-sm` a `text-base`.

**Pasos:**

**Paso 1 · `components/contact.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex flex-wrap justify-between gap-x-4">
                    <span className="whitespace-nowrap">Lunes - Sábados:</span>
                    <span>9:30 - 14:00 / 17:00 - 20:00</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-x-4">
                    <span className="whitespace-nowrap">Domingos:</span>
                    <span>10:00 - 14:00</span>
                  </div>
                </div>
```

Poner:

```tsx
                <div className="grid gap-y-1 text-muted-foreground sm:grid-cols-[auto_1fr] sm:gap-x-6 sm:gap-y-2">
                  <span className="font-semibold text-foreground">Lunes - Sábados:</span>
                  <span>
                    <span className="whitespace-nowrap">9:30 - 14:00 /</span>{" "}
                    <span className="whitespace-nowrap">17:00 - 20:00</span>
                  </span>
                  <span className="mt-2 font-semibold text-foreground sm:mt-0">Domingos:</span>
                  <span>10:00 - 14:00</span>
                </div>
```

**Paso 2 · `components/contact.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
                  <Phone className="mr-3 h-4 w-4" />
                  <a href={`tel:${telefono.e164}`} className="hover:text-primary transition-colors">
```

Poner:

```tsx
                  <a href={`tel:${telefono.e164}`} className="inline-flex min-h-11 items-center hover:text-primary transition-colors">
```

**Paso 3 · `components/contact.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<Card className="h-full">
```

Poner:

```tsx
<Card className="h-full overflow-hidden py-0">
```

**Paso 4 · `components/contact.tsx` — sustituir**

Buscar (exactamente 3 veces; se sustituyen todas):

```tsx
<h4 className="font-semibold text-foreground mb-2">
```

Poner:

```tsx
<h4 className="text-lg font-semibold text-foreground mb-2">
```

**Paso 5 · `components/contact.tsx` — sustituir**

Buscar (exactamente 3 veces; se sustituyen todas):

```tsx
<p className="text-sm">
```

Poner:

```tsx
<p className="text-base">
```

**Zonas que cambian:** contacto.

**Zonas que no cambian (0 px):** todas las demás.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=11; ANT=design/10-resenas; RAMA=design/11-contacto
```

En los pasos 4 y 5, solo cambia «Contacto» (de alto): las demás zonas deben dar 0 px y el mismo alto, a 375 y a 1280 px. En las comparaciones por zonas el `iframe` del mapa va oculto; la tarjeta del mapa se mira en las capturas de página (`capturas/despues/1280-contacto.png`), donde el mapa va simulado.

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas cabecera,portada,museo,galeria,resenas,pie,404,menu,visor 2>&1 | tee "$OUT/pr-$N-d.log"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, cabecera, portada, museo, galería, reseñas, pie, menú abierto, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: contacto (1812 → 1856 px).
- **Zonas a 1280 px.** Idénticas (0 px): 404, cabecera, portada, museo, galería, reseñas, pie, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: contacto (1122 → 1154 px).
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Textos de menos de 16 px a 375 | 8 | 5 |
  | Zonas táctiles a 375: <24 px / <44 px, del total | 6 / 9 de 20 | 6 / 8 de 20 |
  | Mapa: bandas entre el iframe y su tarjeta, arriba / abajo / lados (375 y 1280) | 24 / 24 / 0 y 24 / 24 / 0 px | 0 / 0 / 0 y 0 / 0 / 0 px |
  | Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie) | 800 / 1132 / 1192 / 1182 / 1122 / 377 | 800 / 1132 / 1192 / 1182 / 1154 / 377 |
  | Textos de menos de 16 px a 375 por zona (cabecera / portada / museo / galería / reseñas / contacto / pie) | 0 / 0 / 0 / 0 / 0 / 3 / 5 | 0 / 0 / 0 / 0 / 0 / 0 / 5 |
  | Línea más larga por zona, sin subtítulos, a 1280 (museo / galería / reseñas / contacto / pie) | 68 / — / 68 / 53 / 60 | 68 / — / 68 / 49 / 60 |
  | Línea más larga por zona, sin subtítulos, a 1536 (museo / galería / reseñas / contacto / pie) | 68 / — / 68 / 53 / 60 | 68 / — / 68 / 49 / 60 |
  | Horario: alineación según el ancho (una = todo en una columna, horas = horas alineadas) | 375:no 639:no 640:no 768:no 1280:no | 375:una 639:una 640:horas 768:horas 1280:horas |
- **Peso al cargar** (KiB): sin cambios (móvil 767; escritorio 1094).
- **Altura de la página completa** (375 / 1280 px): 9253 → 9297 / 5805 → 5837 px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- 0 textos de menos de 16 px en «Contacto»: de 3 a 0 a 375 px (en toda la página, de 8 a 5; los 5 que quedan son los del pie, PR-12);
- teléfono de 44 px de alto: de 24 a 44 px (108 px de ancho) a 375 px. Las zonas táctiles de menos de 44 px pasan de 9 a 8, y las 8 que quedan están en el pie (PR-12);
- horas alineadas desde 640 px y una sola alineación en el móvil: a 375 y a 639 px, las horas empiezan en el mismo borde que las etiquetas (una sola alineación); a 640 y 768 px, las horas de las dos filas empiezan a 188,4 px, y a 1280 px, a 260,4 px (alineadas). Antes, en ningún ancho: 375, 639, 640, 768 y 1280 px daban «no»;
- texto visible idéntico, también el del horario («sin cambios de texto»), y 0 espacios pegados;
- con el mapa simulado, tarjeta del mapa sin bandas: el `iframe` llena su tarjeta, con 0 px de banda arriba y abajo (antes, 24 px) y a los lados (fila «Mapa» de la tabla).

**Lo que queda por corregir** tras este PR: el pie (PR-12), con 5 textos de menos de 16 px y los 8 enlaces e iconos de menos de 44 px a 375 px (los 5 enlaces de 22 px, los 2 iconos de redes de 40×40 px y el teléfono, de 20 px de alto).

**Commit:**

```
Contacto: horario alineado, textos de 16 px y mapa sin bandas

El horario va en dos columnas con las horas alineadas; en el móvil, cada
etiqueta va encima de sus horas. Antes tenía dos alineaciones distintas en
la misma tabla. El texto no cambia.

La tarjeta «Contacto» deja un solo icono de teléfono y el enlace mide 44 px.
El mapa llega a los bordes de su tarjeta, sin las bandas de 24 px. En
«Información para Visitantes», el precio y las visitas guiadas pasan a
títulos de 18 px y textos de 16 px.
```

**Vetar o revertir:** se revierte el commit. Si ya está aplicado PR-13, hay que revertirlo antes, porque toca la misma tarjeta.

---

### PR-12 · `design/12-pie`

**Objetivo:** D10, D11 y D15 (pesos); G08.

**Archivos:** `components/footer.tsx`.

**Diseño:**
- **`footer`:** `bg-inverse text-inverse-foreground py-12 md:py-16 [--ring:var(--inverse-foreground)]`, con la rejilla en `grid gap-10 md:grid-cols-4 md:gap-8`.
- **Logotipo:** `flex size-10 items-center justify-center rounded-lg bg-primary`, con la «M» en `font-heading text-xl font-bold text-primary-foreground`. El grupo del logotipo y la marca va en `flex items-center gap-3 mb-4` (hoy `space-x-2`).
- **Marca:** bloque `leading-tight`, con la localidad en `text-base text-inverse-muted`.
- **Párrafo:** `text-base leading-relaxed text-inverse-muted mb-5 max-w-md`.
- **Iconos sociales:** `flex size-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20`, con los iconos en `size-5` y separación `gap-3`.
- **Títulos de columna:** `font-heading text-lg font-semibold text-ochre mb-2`.
- **Enlaces rápidos:** lista `text-base text-inverse-muted`, sin `space-y`, con enlaces `flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4`.
- **Columna «Contacto»:** `space-y-1 text-base text-inverse-muted`, y el teléfono en `inline-flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4`.
- **Copyright:** `border-t border-white/15 mt-10 pt-8 text-center text-base text-inverse-muted`.

**Pasos:**

**Paso 1 · `components/footer.tsx` — contenido completo**

```tsx
import { Facebook, Instagram } from "lucide-react"
import { telefono } from "@/lib/site"

export function Footer() {
  return (
    <footer className="bg-inverse text-inverse-foreground py-12 md:py-16 [--ring:var(--inverse-foreground)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4 md:gap-8">
          {/* Museum Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-primary-foreground font-heading font-bold text-xl">M</span>
              </div>
              <div className="leading-tight">
                <h3 className="font-heading font-bold text-lg">Museo Etnológico</h3>
                <p className="text-base text-inverse-muted">Almodóvar del Río</p>
              </div>
            </div>
            <p className="text-base leading-relaxed text-inverse-muted mb-5 max-w-md">
              Preservando y compartiendo la rica herencia cultural de Almodóvar del Río para las generaciones presentes
              y futuras.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/16RLpfPnLn/?mibextid=wwXIfr"
                className="flex size-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Facebook"
              >
                <Facebook className="size-5" />
              </a>
              <a
                href="https://www.instagram.com/museo_etnologico/"
                className="flex size-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Instagram"
              >
                <Instagram className="size-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg text-ochre mb-2">Enlaces Rápidos</h4>
            <ul className="text-base text-inverse-muted">
              <li>
                <a href="#inicio" className="flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#sobre-nosotros" className="flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#galeria" className="flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  Galería
                </a>
              </li>
              <li>
                <a href="#reseñas" className="flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  Reseñas
                </a>
              </li>
              <li>
                <a href="#contacto" className="flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg text-ochre mb-2">Contacto</h4>
            <div className="space-y-1 text-base text-inverse-muted">
              <p>CC-431, 14720 Almodóvar del Río</p>
              <p>Córdoba, España</p>
              <p className="mt-2">
                <a href={`tel:${telefono.e164}`} className="inline-flex min-h-11 items-center hover:text-inverse-foreground hover:underline underline-offset-4">
                  {telefono.visible}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 mt-10 pt-8 text-center text-base text-inverse-muted">
          <p>&copy; {new Date().getFullYear()} Museo Etnológico de Almodóvar del Río. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
```

**Zonas que cambian:** pie.

**Zonas que no cambian (0 px):** todas las demás.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=12; ANT=design/11-contacto; RAMA=design/12-pie
```

En los pasos 4 y 5, solo cambia el pie (de alto y de aspecto): las demás zonas deben dar 0 px y el mismo alto, a 375 y a 1280 px.

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas cabecera,portada,museo,galeria,resenas,contacto,404,menu,visor 2>&1 | tee "$OUT/pr-$N-d.log"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, cabecera, portada, museo, galería, reseñas, contacto, menú abierto, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: pie (777 → 903 px).
- **Zonas a 1280 px.** Idénticas (0 px): 404, cabecera, portada, museo, galería, reseñas, contacto, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: pie (377 → 481 px).
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Peor contraste frente a su umbral, p5/umbral (375 / 1280) | 1,39 / 1,39 | 1,37 / 1,37 |
  | Textos de menos de 16 px a 375 | 5 | 0 |
  | Zonas táctiles a 375: <24 px / <44 px, del total | 6 / 8 de 20 | 0 / 0 de 20 |
  | Línea más larga de párrafo multilínea (375 / 1280 / 1536) | 56 / 68 / 68 | 47 / 68 / 68 |
  | Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie) | 800 / 1132 / 1192 / 1182 / 1154 / 377 | 800 / 1132 / 1192 / 1182 / 1154 / 481 |
  | Textos de menos de 16 px a 375 por zona (cabecera / portada / museo / galería / reseñas / contacto / pie) | 0 / 0 / 0 / 0 / 0 / 0 / 5 | 0 / 0 / 0 / 0 / 0 / 0 / 0 |
- **Peso al cargar** (KiB): sin cambios (móvil 767; escritorio 1094).
- **Altura de la página completa** (375 / 1280 px): 9297 → 9423 / 5837 → 5941 px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- enlaces e iconos de 44 px: a 375 px no queda ninguna zona táctil de menos de 44 px (0 de 20; antes, 8, con 6 por debajo de 24 px). Los 5 enlaces rápidos pasan de 22 a 44 px, el teléfono de 20 a 44 px y los iconos de redes de 40×40 a 44×44 px;
- textos de 16 px: 0 textos de menos de 16 px en toda la página a 375 px (antes, 5, todos en el pie);
- textos secundarios a 9,77:1 o más (percentil 5): los 11 textos secundarios del pie (localidad, párrafo, 5 enlaces, 2 líneas de dirección, teléfono y copyright) dan 9,77:1 a 375 y a 1280 px; antes, de 6,54 a 10,52:1 (el copyright, 6,54:1, era el peor). Los títulos de columna, en ocre, dan 6,15:1 (umbral 4,5:1).

**El peor contraste de la página** pasa de 6,26:1 (el texto secundario sobre fondo claro) a 6,15:1: son los dos títulos de columna del pie, en ocre (p5/umbral de 1,39 a 1,37). Siguen por encima de 4,5:1.

**Commit:**

```
Pie oscuro con enlaces de 44 px y textos de 16 px

El pie usa el marrón oscuro de la paleta, con los títulos de columna en
ocre y los textos secundarios a 9,77:1. Los enlaces rápidos y el teléfono
miden 44 px de alto (antes, 20–22 px) y los iconos sociales, 44 px. Los
textos de 14 px (la localidad, la dirección, el teléfono y el copyright)
pasan a 16 px.
```

**Vetar o revertir:** se revierte el commit; es independiente.

---

### PR-13 · `design/13-como-llegar`

**Objetivo:** el botón «Cómo llegar». En la fase 3, el propietario marcó «Cómo llegar» entre lo que debe destacar, y la pregunta decía que sería un enlace nuevo a Google Maps.

**Archivos:** `components/contact.tsx`.

**Diseño:** en la tarjeta «Ubicación», debajo de la dirección, va `<Button asChild className="mt-4">` con este enlace:

```html
<a href="https://www.google.com/maps/dir/?api=1&destination=37.8158512%2C-5.0078649" target="_blank" rel="noopener noreferrer"><Navigation />Cómo llegar</a>
```

- **Coordenadas:** son las que ya usan el mapa y el enlace de las reseñas.
- **Formato:** es la URL de rutas documentada de Google Maps (`api=1`).
- **Importaciones:** `Button` y `Navigation`.

**Pasos:**

**Paso 1 · `components/contact.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Clock } from "lucide-react"
```

Poner:

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Clock, Navigation } from "lucide-react"
```

**Paso 2 · `components/contact.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
Córdoba, España
                </p>
```

Poner:

```tsx
Córdoba, España
                </p>
                <Button asChild className="mt-4">
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=37.8158512%2C-5.0078649"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation />
                    Cómo llegar
                  </a>
                </Button>
```

**Zonas que cambian:** contacto; la tarjeta «Ubicación» crece.

**Zonas que no cambian (0 px):** todas las demás.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=13; ANT=design/12-pie; RAMA=design/13-como-llegar
```

En los pasos 4 y 5, solo cambia «Contacto» (la tarjeta «Ubicación» crece 60 px: el botón, de 44 px, y 16 px de margen): las demás zonas deben dar 0 px y el mismo alto, a 375 y a 1280 px.

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas cabecera,portada,museo,galeria,resenas,pie,404,menu,visor 2>&1 | tee "$OUT/pr-$N-d.log"
```

El enlace en el HTML generado. No se puede abrir aquí (§9.5), así que se comprueba que su destino, `target` y `rel` son los del diseño (el `&amp;` es el `&` de la URL, escrito como HTML):

```bash
grep -o '<a href="https://www.google.com/maps/dir[^"]*" target="[^"]*" rel="[^"]*"' "$REPO/.next/server/app/index.html"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, cabecera, portada, museo, galería, reseñas, pie, menú abierto, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: contacto (1856 → 1916 px).
- **Zonas a 1280 px.** Idénticas (0 px): 404, cabecera, portada, museo, galería, reseñas, pie, visor abierto. Cambian de aspecto y no de alto: ninguna. Cambian de alto: contacto (1154 → 1214 px).
- **Cifras de «Medidas de diseño» que cambian** (las demás filas quedan como antes del PR):

  | Medida | Antes | Después |
  |---|---|---|
  | Zonas táctiles a 375: <24 px / <44 px, del total | 0 / 0 de 20 | 0 / 0 de 21 |
  | Paradas de foco que cumplen (1280) | 18 de 18 | 19 de 19 |
  | Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie) | 800 / 1132 / 1192 / 1182 / 1154 / 481 | 800 / 1132 / 1192 / 1182 / 1214 / 481 |
- **Peso al cargar** (KiB): sin cambios (móvil 767; escritorio 1094).
- **Altura de la página completa** (375 / 1280 px): 9423 → 9483 / 5941 → 6001 px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: con cambios (ver el diff). Espacios pegados: 0.

**Criterios, con lo medido:**
- botón de 44 px: 142×44 px a 375 px (`Button` de tamaño `default`, `h-11`); las zonas táctiles pasan de 20 a 21, y siguen 0 por debajo de 44 px;
- paradas de foco que cumplen: 19 de 19 (antes, 18 de 18). El botón nuevo lleva el contorno de 3 px: 1136 px con contraste de los 745 que se piden;
- texto visible: solo se añade «Cómo llegar» (el diff sale con una sola línea, `> Cómo llegar`), y hay 0 espacios pegados;
- el enlace no se puede abrir aquí (§9.5): en el HTML apunta a `https://www.google.com/maps/dir/?api=1&destination=37.8158512%2C-5.0078649`, con `target="_blank"` y `rel="noopener noreferrer"`; las coordenadas son las del mapa incrustado.

**Commit:**

```
Añade el botón Cómo llegar en la tarjeta de ubicación

Abre en Google Maps la ruta hasta el museo, con las coordenadas que ya usan
el mapa y el enlace de las reseñas (URL de rutas con api=1). Va en una
pestaña nueva, como el enlace de las reseñas. Lo pidió el propietario en la
entrevista.
```

**Vetar o revertir:** no se aplica, o se revierte el commit. Es el último que toca `contact.tsx`.

---

### PR-14 · `design/14-icono-mision`

**Objetivo:** D19.

**Archivos:** `components/about.tsx`.

**Diseño:** `Clock` pasa a `Landmark`, en la importación y en la tarjeta «Misión», con el mismo tamaño y color (`h-8 w-8 text-primary`).

**Pasos:**

**Paso 1 · `components/about.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
import { MapPin, Clock, Users } from "lucide-react"
```

Poner:

```tsx
import { MapPin, Landmark, Users } from "lucide-react"
```

**Paso 2 · `components/about.tsx` — sustituir**

Buscar (exactamente 1 vez):

```tsx
<Clock className="h-8 w-8 text-primary" />
```

Poner:

```tsx
<Landmark className="h-8 w-8 text-primary" />
```

**Zonas que cambian:** museo, solo el icono.

**Zonas que no cambian (0 px):** todas las demás.

**Verificación y resultado esperado:**

**Comandos.** Los pasos 1 y 3 a 9 de §7.1 (el paso 2 son los «Pasos» de este PR), con las variables de este PR:

```bash
N=14; ANT=design/13-como-llegar; RAMA=design/14-icono-mision
```

En los pasos 4 y 5, solo cambia «Sobre el museo», y dentro de ella solo el icono de «Misión»: las demás zonas deben dar 0 px y el mismo alto, a 375 y a 1280 px, y en «museo» lo que cambia debe caber en el recuadro del icono (32×32 px).

```bash
bash "$TOOLS/diseno.sh" "$S/design-antes" "$REPO" "pr-$N-d" --identicas cabecera,portada,galeria,resenas,contacto,pie,404,menu,visor 2>&1 | tee "$OUT/pr-$N-d.log"
```

**Resultado medido** (en la copia de pruebas; cualquier diferencia en estas cifras cuenta como «no coincide», §0, regla 1):
- **Zonas a 375 px.** Idénticas (0 px): 404, cabecera, portada, galería, reseñas, contacto, pie, menú abierto, visor abierto. Cambian de aspecto y no de alto: museo.
- **Zonas a 1280 px.** Idénticas (0 px): 404, cabecera, portada, galería, reseñas, contacto, pie, visor abierto. Cambian de aspecto y no de alto: museo.
- **Cifras de «Medidas de diseño».** Ninguna cambia.
- **Peso al cargar** (KiB): sin cambios (móvil 767; escritorio 1094).
- **Altura de la página completa** (375 / 1280 px): 9483 (igual) / 6001 (igual) px.
- **Navegador.** axe 0, consola y red sin errores, `h1` 1, desbordamiento 0 y texto oculto 0 en los 5 escenarios. Texto visible: sin cambios. Espacios pegados: 0.

**Criterios, con lo medido:**
- solo cambia el icono: «museo» da 604 píxeles distintos, dentro de un recuadro de 30×30 px (a 375 px, x 173–202 e y 1404–1433; a 1280 px, x 625–654 e y 792–821), y la página completa da esos mismos 604 píxeles distintos, con el mismo alto;
- mismo tamaño y color: el cambio de `about.tsx` es la importación y la etiqueta del icono (`h-8 w-8 text-primary` queda como estaba), y ninguna cifra de «Medidas de diseño» cambia;
- axe 0 en los 5 escenarios y texto visible sin cambios.

**Commit:**

```
Icono de museo en la tarjeta Misión

Cambia el reloj por el icono Landmark: el reloj significa horario y ya se
usa en «Horarios de Visita».
```

**Vetar o revertir:** no se aplica, o se revierte el commit.

---

### PR-15 · `design/15-resultados`

**Objetivo:** rellenar §13 con los resultados de la ejecución.

**Archivos:** este documento.

**Pasos:**

**Paso 1 · Rama.**

```bash
git -C "$REPO" checkout -b design/15-resultados design/14-icono-mision
```

**Paso 2 · Verificación final.** Los comandos 1 a 7 de §9.2, en ese orden. Los registros quedan en `$OUT/final.log`, `$OUT/final-d.log` y `$OUT/lh-final.log`.

**Paso 3 · §13.1, ramas y commits.** Imprime una línea por rama, de `design/00` a `design/14`: el commit (7 caracteres) y los archivos que cambia respecto a la rama anterior:

```bash
cd "$REPO"
for r in $(git branch --list 'design/0*' 'design/1[0-4]*' --format='%(refname:short)' | sort); do
  printf '%-26s %s  %s\n' "$r" "$(git rev-parse --short=7 "$r")" "$(git diff --shortstat "$r^" "$r" | sed 's/^ *//')"
done
```

Se copian a la tabla de §13.1: el commit en «Commit» y los archivos («N files changed» pasa a «N archivos») en «Archivos». En la fila de PR-15 se escribe «este commit» (su código no se conoce hasta hacerlo) y «1 archivo». En «Notas» solo se escribe lo que no sea evidente; por ejemplo, que PR-02 se aplicó justo después de PR-01 (§7, PR-01).

**Paso 4 · §13.2, cifras finales.** Se rellena la columna «Obtenido». Cada fila se lee en un sitio:

| Fila de §13.2 | Dónde se lee |
|---|---|
| Build, `pnpm lint` y `pnpm typecheck` | La orden 3 de §9.2: sin errores ni avisos |
| axe (5 escenarios) | `final.log`, «Auditoría en navegador», columna `axe` |
| Textos por debajo del contraste AA; textos con contraste justo | `final-d.log`, «Medidas de diseño»: «Textos bajo el contraste AA» y «Textos con contraste justo» |
| Gráficos por debajo de 3:1 | «Estrellas de valoración: peor contraste con su fondo»: debe ser 3 o más |
| Textos de menos de 16 px a 375 | «Textos de menos de 16 px a 375» |
| Zonas táctiles de menos de 24 / de menos de 44 px | «Zonas táctiles a 375: <24 px / <44 px, del total» |
| Paradas de foco que cumplen | «Paradas de foco que cumplen (1280)» |
| Espacio al saltar a una sección | «Espacio al saltar a una sección, mínimo» |
| Línea más larga de párrafo a 1536 | «Línea más larga por zona, sin subtítulos, a 1536»; el copyright del pie no cuenta (§10) |
| Palabras sueltas en subtítulos (1280 / 1536) | «Palabras sueltas en la última línea» (las cifras de 1280 y de 1536) |
| Portada: h1 tapado | «Portada: h1 tapado por la cabecera» |
| Animaciones continuas | `final.log`, «Auditoría en navegador», columna `anim` |
| `h1` / desbordamiento / `ocultos` | `final.log`, columnas `h1`, `ovf` y `ocultos` de los 5 escenarios |
| CLS; Lighthouse móvil y escritorio | `lh-final.log`: tabla de medianas y CLS de cada pasada |
| Peso al cargar; fuentes al cargar | `final.log`, «Peso al cargar», y el número de `.woff2` de `.next/static/media` |
| Altura de la página | `final.log`, «Píxeles»: las alturas de «después» |
| Texto visible | `final.log`, «Texto visible»: el diff solo debe mostrar «Cómo llegar» |
| Píxeles distintos en las zonas que no debían cambiar | La orden 5 de §9.2: debe salir «zonas exigidas de los 14 PRs: ok»; el detalle de cada PR está en su `pr-NN-d.log` |
| Archivos intocables | La orden 4 de §9.2: las dos, vacías |
| Teléfono en Markdown y en commits | La orden 6 de §9.2: vacío y `0` |

**Paso 5 · §13.3 a §13.6.** Se escribe lo que haya, y «Ninguno» donde no haya nada:
- **§13.3, desviaciones:** cada cifra que no fue la esperada, con la esperada y la obtenida, y cómo se resolvió;
- **§13.4, vetos:** los de §11.2 que el propietario indicó antes de aplicar el plan;
- **§13.5, lo que no se pudo comprobar:** lo de §9.5, y lo que no se haya podido comprobar en esta ejecución;
- **§13.6, pendiente del propietario:** las comprobaciones en producción (§11.5) y las decisiones de §11.3 y §11.4 que sigan abiertas.

Sin copiar el teléfono ni el nombre ni el correo del propietario (§0, regla 5).

**Paso 6 · Privacidad:** la comprobación de §0, regla 5. Debe salir vacía y luego `0`.

**Paso 7 · Commit.** Solo cambia este documento:

```bash
git -C "$REPO" add DESIGN_IMPROVEMENT_PLAN.md
git -C "$REPO" status --short
```

`git status --short` debe mostrar una sola línea (`M  DESIGN_IMPROVEMENT_PLAN.md`). Después, `git commit` con el asunto y el cuerpo de «Commit» y las líneas de atribución vigentes.

**Paso 8 · Rama de desarrollo y limpieza** (§0, regla 2; §10, «Además»). Sin push. En `RAMA_SESION` se pone la rama de desarrollo de la sesión, la que indique el entorno:

```bash
RAMA_SESION=claude/busy-knuth-gw33j8
git -C "$REPO" checkout "$RAMA_SESION" && git -C "$REPO" merge --ff-only design/15-resultados
git -C "$REPO" worktree remove --force "$S/design-antes"
git -C "$REPO" worktree remove --force "$S/base-1811507"
git -C "$REPO" worktree prune
rm -rf "$S/copia-final"
for p in 4310 4311 4312 4313 4316 4317; do curl -s -o /dev/null --noproxy '*' --max-time 2 "http://localhost:$p/" && echo "¡el puerto $p sigue en uso!"; done; echo "puertos revisados"
```

Si `merge --ff-only` falla, la rama de la sesión ya no es un antecesor de `design/15-resultados`: parar y preguntar (§0, regla 1). Los servidores que siguieran vivos se paran por su PID (§0, regla 10).

**Commit:**

```
Resultados de la ejecución del plan de mejora visual

Rellena §13: ramas y commits, cifras finales frente a 1811507, desviaciones,
lo que no se pudo comprobar y lo que queda pendiente del propietario.
```

## 8. Dependencias

### 8.1 Entre PRs

Las ramas van apiladas: cada una parte del resultado de la anterior. El orden importa por esto:

- **PR-01, primero.** Define los tokens que usan:
  - PR-02, en el pie (`--inverse-foreground`);
  - PR-09 (`bg-inverse/85`);
  - PR-10 (`star`, `inverse`);
  - PR-12 (`inverse`, `inverse-muted`, `ochre`).
- **PR-02 y PR-03, antes de los PRs de componentes.**
  - PR-02 deja resuelto el foco, y cada PR posterior lo conserva (las variables `[--ring:…]` de la portada, el visor y el pie).
  - Con PR-03, todos los PRs posteriores escriben ya `font-heading`.
- **PR-04, antes de PR-07 y PR-13:** la portada y «Cómo llegar» usan los tamaños nuevos de `Button`.
- **PR-05, antes de PR-08 a PR-12:** esos PRs de sección parten del contenedor común. Si se veta una sección, conserva el ancho y el ritmo de las demás.
- **PR-06 lleva `scroll-padding-top`**, porque depende del alto de la cabecera (64 px).
- **PR-11, antes de PR-13:** los dos tocan la tarjeta «Ubicación».
- **PR-14 es independiente**: solo cambia un icono.
- **PR-15 solo registra resultados.**

### 8.2 Paquetes

**Ninguno.** No se añade, quita ni actualiza ningún paquete: `package.json` y `pnpm-lock.yaml` deben quedar idénticos a los de `1811507`. Todo lo que usa el plan ya está instalado:
- Tailwind CSS 4: `aspect-*`, `text-balance`, `text-pretty`, `min-h-[100svh]`, `motion-safe:` y las variables arbitrarias `[--ring:…]`;
- lucide-react ^0.454: incluye `Landmark` y `Navigation`;
- `@radix-ui/react-slot` (`Button asChild`) y `@radix-ui/react-dialog` (el visor).

Las herramientas de verificación (§12) viven fuera del repositorio.

## 9. Pruebas

### 9.1 En cada PR

Los pasos de §7.1. Lo que se espera de cada PR está en su apartado de §7.

### 9.2 Al final (PR-15)

- **Copia final.** En una copia limpia desde `design/00-plan` (`1811507` más este documento) se aplican PR-01 a PR-14 en orden, y el árbol resultante debe coincidir con el de `design/14-icono-mision`.
- **Verificación completa** de `1811507` frente al final:
  - `verificar.sh`;
  - comparación por zonas, para mirar las capturas: aquí cambian todas;
  - `medir.mjs` en los dos lados;
  - Lighthouse: 3 pasadas por lado, en móvil y escritorio.
- `pnpm lint`, `pnpm typecheck` y build.
- **Archivos intocables:** `git diff --stat 1811507 -- next.config.mjs package.json pnpm-lock.yaml app/page.tsx lib public` sale vacío.
- **Privacidad:** la comprobación de §0, regla 5.
- Los criterios de §10.

**Comandos.** Con `REPO` en la rama `design/14-icono-mision` y el árbol limpio.

**1. Copia final.** Un clon limpio de `design/00-plan` (`1811507` más este documento), al que se aplican PR-01 a PR-14 leyendo los pasos de **este documento**, no de ningún otro sitio. Su árbol debe ser igual que el de `design/14-icono-mision`. Si algún texto de «Buscar» no coincide, `aplicar-plan.py` se detiene con «NO COINCIDE» (§0, regla 1):

```bash
rm -rf "$S/copia-final"
git clone -q "$REPO" "$S/copia-final"
git -C "$S/copia-final" checkout -q --detach origin/design/00-plan
python3 "$TOOLS/aplicar-plan.py" "$S/copia-final/DESIGN_IMPROVEMENT_PLAN.md" "$S/copia-final"
git -C "$S/copia-final" add -A
git -C "$S/copia-final" -c user.name=copia-final -c user.email=copia-final@localhost commit -q -m "Copia final (desechable)"
test "$(git -C "$S/copia-final" rev-parse 'HEAD^{tree}')" = "$(git -C "$REPO" rev-parse 'design/14-icono-mision^{tree}')" && echo "árbol de la copia final = design/14-icono-mision: ok"
```

Debe terminar con «árbol de la copia final = design/14-icono-mision: ok». La copia es desechable: no se sube y se borra al terminar (§10, «Además», 4).

**2. Verificación completa de `1811507` frente al final.** `verificar.sh` y `diseno.sh` se ejecutan sin opciones: aquí cambian todas las zonas, y las capturas de `$OUT/final-d` son para mirarlas. Con la caché de pnpm caliente, la prueba de este plan tardó unos 2 minutos en `verificar.sh`, 3 en `diseno.sh` y 3 en Lighthouse (3 pasadas por lado):

```bash
git -C "$REPO" worktree add --detach "$S/base-1811507" 1811507
bash "$TOOLS/verificar.sh" "$S/base-1811507" "$REPO" final 2>&1 | tee "$OUT/final.log"
bash "$TOOLS/diseno.sh" "$S/base-1811507" "$REPO" final-d 2>&1 | tee "$OUT/final-d.log"
bash "$TOOLS/lighthouse-mediana.sh" "$S/base-1811507" "$REPO" "$OUT/lh/final" 3 2>&1 | tee "$OUT/lh-final.log"
```

- `verificar.sh` sirve «antes» en el puerto 4310 y «después» en el 4311, y los para al terminar.
- `diseno.sh` usa el 4312 y el 4313 (paso 4 de §7.1).
- `lighthouse-mediana.sh` arranca sus propios servidores en el 4316 y el 4317, alterna las pasadas de los dos lados y para sus servidores al terminar (§12.3).

**3. Lint, tipos y build** del resultado final, sin errores ni avisos:

```bash
cd "$REPO" && pnpm lint && pnpm typecheck && pnpm build
```

**4. Archivos intocables.** Las dos órdenes deben salir vacías (la primera es la de este apartado; la segunda, el resto de «No se tocan» de §6):

```bash
git -C "$REPO" diff --stat 1811507 -- next.config.mjs package.json pnpm-lock.yaml app/page.tsx lib public
git -C "$REPO" diff --stat 1811507 -- app/robots.ts app/sitemap.ts components/ui/badge.tsx components/ui/dialog.tsx components.json postcss.config.mjs tsconfig.json eslint.config.mjs README.md AUDIT_AND_IMPROVEMENT_PLAN.md
```

**5. Zonas que no debían cambiar.** En los registros de los 14 PRs no puede haber ninguna zona exigida que falle. Debe salir «zonas exigidas de los 14 PRs: ok». Si falta algún registro no sale, y si alguno tiene una zona que falla, `grep` lista ese registro (un `grep` sin coincidencias termina con código 1, de ahí el `!`):

```bash
test "$(ls "$OUT"/pr-[0-9][0-9]-d.log | wc -l)" -eq 14 && ! grep -l -E "DEBÍA|no cumplen lo exigido" "$OUT"/pr-[0-9][0-9]-d.log && echo "zonas exigidas de los 14 PRs: ok"
```

**6. Privacidad:** la comprobación de §0, regla 5. Debe salir vacía y luego `0`.

**7. Criterios de §10.** Con `final.log`, `final-d.log` y `lh-final.log`, se rellena la columna «Obtenido» de §13.2 (la tabla de PR-15 dice en qué línea de cada registro se lee cada cifra). Cualquier cifra que no sea la esperada se anota en §13.3 y se avisa al propietario (§0, regla 1).

**Registro de la copia final** (la de este plan; ver §13.2 para las cifras completas):

Resultado de ejecutar los comandos 1 a 6 de §9.2 sobre un clon limpio, con las herramientas extraídas de este mismo documento (§12.1) y cada PR aplicado con `aplicar-plan.py`, con Node 22.23, pnpm 10.28 y Playwright 1.63:

| Comando | Resultado en la prueba |
|---|---|
| 1. Copia final | «árbol de la copia final = design/14-icono-mision: ok» |
| 2. `verificar.sh`, `diseno.sh` y Lighthouse | Sin errores. `lh-final.log` acaba en «RESULTADO: ninguna puntuación baja y el CLS es 0» |
| 3. Lint, tipos y build | `pnpm lint` y `pnpm typecheck` no imprimen ningún error ni aviso; `next build` termina bien, con las 4 rutas estáticas (`/`, `/_not-found`, `/robots.txt` y `/sitemap.xml`) |
| 4. Archivos intocables | Las dos órdenes, vacías |
| 5. Zonas que no debían cambiar | «zonas exigidas de los 14 PRs: ok» |
| 6. Privacidad | Vacío y `0` |

Las cifras, tal como salen de `final.log`, `final-d.log` y `lh-final.log` (se leen igual que en PR-15, paso 4). Se cumplen todas las de la columna «Esperado» de §13.2; lo único que no cuadraba con lo que decía el plan, y que el propietario aceptó, se explica debajo de la tabla:

| Medida | Obtenido en la prueba (antes → después, si cambia) |
|---|---|
| Build, `pnpm lint` y `pnpm typecheck` | Correctos, sin avisos; 4 de 4 rutas estáticas |
| axe (5 escenarios) | 0 / 0 / 0 / 0 / 0 (desktop / tablet / mobile / no-js / reduced-motion) |
| Errores de consola y fallos de red | 0 / 0 |
| `h1` / desbordamiento / `ocultos` | 1 / 0 / 0 |
| Animaciones continuas (`anim`) | 2 → 0 |
| Peso al cargar, móvil / escritorio (KiB) | 805 → 768 / 1131 → 1094 |
| Fuentes al cargar (KiB), móvil / escritorio | 66 → 28 / 66 → 28 |
| Archivos `.woff2` de `.next/static/media` | 2 → 1 |
| Altura de la página (375 / 1280 px) | 9483 / 6001 (antes, 9419 / 5187) |
| Texto visible, diff antes → después | Solo se añade «Cómo llegar» |
| Espacios pegados en el HTML generado | 0 |
| Textos por debajo del contraste AA (375 / 1280) | 7 / 8 → 0 / 0 |
| Textos con contraste justo (375 / 1280) | 33 / 33 → 0 / 0 |
| Peor contraste frente a su umbral, p5/umbral (375 / 1280) | 0,52 / 0,54 → 1,37 / 1,37 |
| Estrellas de valoración: peor contraste con su fondo | 1,91:1 → 3,64:1 |
| Textos de menos de 16 px a 375 | 22 → 0 |
| Zonas táctiles a 375: <24 px / <44 px, del total | 6 / 14 de 20 → 0 / 0 de 21 |
| Paradas de foco que cumplen (1280) | 2 de 18 → 19 de 19 |
| Espacio al saltar a una sección, mínimo (375 / 1280) | 3 / 3 px → 63 / 95 px |
| Línea más larga de párrafo multilínea (375 / 1280 / 1536) | 56 / 89 / 108 → 47 / 68 / 68 |
| Párrafo de una sola línea, el más largo (1536) | 76 → 76 |
| Palabras sueltas en la última línea (375 / 1280 / 1536) | 0 / 1 / 1 → 0 / 0 / 0 |
| Subtítulos de sección: línea más larga a 1280 y a 1536 | 87 (1 suelta) y 87 (1 suelta) → 68 (0 sueltas) y 68 (0 sueltas) |
| Portada: h1 tapado por la cabecera (de 14 tamaños) | 5 → 0 |
| Portada: botones fuera de la primera pantalla (de 14) | 0 → 1 |
| Alto de la cabecera, mínimo / máximo (px) | 77 / 77 → 65 / 65 |
| Menú móvil abierto: alto de los enlaces (375) | 24 px → 52 px |
| Mapa: bandas entre el iframe y su tarjeta (375 y 1280) | 24 / 24 / 0 y 24 / 24 / 0 px → 0 / 0 / 0 y 0 / 0 / 0 px |
| Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie) | 800 / 1006 / 876 / 1058 / 1070 / 377 → 800 / 1132 / 1192 / 1182 / 1214 / 481 |
| Visor: textos bajo el contraste AA a 375 y a 1280 | 5 de 6, peor 0,52; 4 de 6, peor 0,55 → 0 de 6, peor 2,85; 0 de 6, peor 2,85 |
| Lighthouse móvil, mediana de 3 (rendimiento / accesibilidad / buenas prácticas / SEO) | 86 / 100 / 100 / 100 → 88 / 100 / 100 / 100 |
| Lighthouse escritorio, mediana de 3 (rendimiento / accesibilidad / buenas prácticas / SEO) | 99 / 100 / 100 / 100 → 99 / 100 / 100 / 100 |
| CLS móvil / escritorio (mediana) | 0,000 / 0,000 |
| LCP móvil (s) y TBT (ms), mediana | 4,1 → 3,9 y 83 → 67 |
| LCP escritorio (s) y TBT (ms), mediana | 0,9 → 0,8 y 6 → 0 |
| Peticiones al cargar a servidores que no son el propio (móvil y escritorio) | `www.google.com` (1), igual que antes |
| Enlaces de la página (`href`) | 18 → 19; el único nuevo es `https://www.google.com/maps/dir/?api=1&destination=37.8158512%2C-5.0078649` (`target="_blank"`, `rel="noopener noreferrer"`) |
| Datos estructurados (JSON-LD) | Idénticos |
| Línea más larga de párrafo multilínea a anchos intermedios (de 320 a 1536 px, sin la línea del copyright) | `1811507`: más de 75 caracteres desde 544 px hasta 1536 px (entre 87 y 108 desde 768 px). Copia final: más de 75 solo entre 608 y 767 px, con 101 a 767 px; de 768 a 1536 px, 67 o 68 |

**Longitud de línea entre 608 y 767 px.** Es lo único de esta prueba que no cumplía lo que decía el plan. §3.4 pedía «como mucho 75 caracteres por línea en cualquier párrafo y a cualquier ancho»; §9.4 lo mide a 375, 1280 y 1536 px y §10 lo exige a 1536 px, y en esos anchos se cumple (68 como mucho). Pero entre 608 y 767 px, con el diseño todavía en una sola columna, hay párrafos de 79 a 101 caracteres: el peor es de «Sobre el museo» a 767 px, y también pasa en las reseñas. A 768 px el diseño pasa a dos columnas y la línea más larga baja a 67. En `1811507` ya había más de 75 desde 544 px hasta 1536 px (89 entre 639 y 767 px), de modo que la medida de §10 no empeora, pero a 767 px sube de 89 a 101. El propietario decidió aceptarlo y no añadir ningún tope de ancho (§11.1), y §3.4 dice ahora que los 75 caracteres se miden a 375, 1280 y 1536 px. Si algún día se quisiera arreglar (por ejemplo, con un tope de ancho en esos párrafos), habría que repetir la verificación de los PRs que lo cambien.

### 9.3 Comprobaciones de comportamiento

| Comprobación | Esperado al final |
|---|---|
| Orden de tabulación | Los 5 enlaces del menú, «Visítanos», «Ver Galería», «Ver en el mapa», las 6 miniaturas, «Ver todas las reseñas en Google», «Cómo llegar», el teléfono, el mapa, Facebook, Instagram, los 5 enlaces del pie y el teléfono del pie. Todos con un contorno que cumple el criterio de área, salvo el mapa: el foco entra en el iframe de Google, que aquí no carga |
| Galería con teclado | Enter abre el visor, el foco va a «Cerrar», Escape cierra y el foco vuelve a la miniatura. Un clic fuera también cierra. El fondo no se desplaza mientras el visor está abierto |
| Menú móvil | «Abrir menú» (`aria-expanded=false`) pasa a «Cerrar menú» (`true`). Al tocar un enlace, el menú se cierra y la página baja a la sección |
| Anclas | El título de la sección queda a 63 px de la cabecera a 375 y a 95 px a 1280. `#reseñas` funciona |
| Sin JavaScript | Todo el contenido visible (`ocultos: 0`); el menú y los botones son anclas normales |
| Reducir movimiento | `anim: 0`, sin zoom en la galería y desplazamiento sin animación |
| Responsive | Desbordamiento 0 a 320, 360, 375, 414, 768, 1024, 1280, 1440 y 1536 px |
| Texto visible | Igual que hoy, salvo «Cómo llegar» (PR-13) |
| Espacios pegados | 0 |

### 9.4 Cómo se mide

- **Contraste sobre el fondo real.** Cada texto se compone sobre los píxeles de la captura que tiene debajo, y se informa del percentil 5 y del mínimo.
  - Umbral: 4,5:1, o 3:1 si el texto es grande (≥ 24 px, o ≥ 18,66 px con peso ≥ 700).
  - Contraste «justo»: entre el umbral y el umbral + 0,5.
- **Contraste no textual:** 3:1 como mínimo frente a lo que tienen al lado. Se aplica a gráficos y componentes: las estrellas, el borde del botón secundario y el contorno de foco.
- **Foco.** Se cuentan los píxeles que cambian entre «con foco» y «sin foco» con un contraste de 3:1 o más, y deben cubrir al menos el perímetro del elemento × 2 px (criterio de WCAG 2.4.13). Antes de medir, cada elemento se centra en la ventana.
  - `medir.mjs` mide las paradas distintas por texto: hoy, 18, y 19 con «Cómo llegar».
  - Los enlaces del pie se comprueban en la tabulación de §9.3.
- **Zonas táctiles.** Se mide la caja de cada enlace y botón visible a 375 px. El mínimo exigido es 24 px (WCAG 2.5.8); el objetivo del plan, 44 px.
- **Tamaño de texto:** el tamaño calculado de cada texto visible a 375 px; 16 px como mínimo.
- **Longitud de línea:** los caracteres de la línea más larga de cada párrafo a 375, 1280 y 1536 px; objetivo, 45–75.
- **Peso:** la suma de `transferSize` al cargar (`museo-audit.mjs`), en móvil y en escritorio.
- **Lighthouse.** 3 pasadas por lado (antes y después), en móvil y escritorio, en la misma ejecución y contra `next start`. Se compara la mediana de cada puntuación, y el CLS se mira en todas las pasadas.
- **Píxeles por zona.** Capturas a densidad 1, sin animaciones y con el mapa simulado. Donde se exige «idéntica», 0 px exactos.
- **Capturas para mirar:** a densidad 2.

### 9.5 Lo que no se puede comprobar en este entorno

- **El mapa de Google y «Cómo llegar».** google.com está bloqueado:
  - el mapa se sustituye por un recuadro gris del mismo tamaño, que solo sirve para ver la composición de su tarjeta;
  - el enlace no se puede abrir.

  Hay que comprobar los dos en producción (§11.5).
- **Otros navegadores y dispositivos.** Solo se prueba Chromium; quedan sin probar Safari (iOS y macOS), Firefox y los móviles reales. `100svh`, `text-wrap: balance` y `text-wrap: pretty` son propiedades recientes: donde no se admiten, se ignoran y el texto se parte como hoy.
- **Lectores de pantalla** (NVDA, VoiceOver, TalkBack). Solo se comprueban axe y la estructura accesible (roles, nombres y foco).
- **Producción.** No se sube ni se despliega nada: lo decide el propietario.
- **Lighthouse en Vercel.** Se mide en local, contra `next start`. Sirve para comparar el antes y el después de una misma ejecución, no como dato de campo.
- **El gusto.** Las cifras dicen si se lee mejor; si «luce», lo decide el propietario con las capturas.

## 10. Criterios de finalización

**Cada PR está terminado cuando:**
1. El build termina bien, y `pnpm lint` y `pnpm typecheck` dan 0 problemas.
2. La salida coincide con lo esperado en su apartado de §7:
   - las zonas que no cambian dan 0 px y el mismo alto;
   - axe da 0 y no hay errores de consola;
   - el texto visible no cambia (salvo en PR-13);
   - hay 0 espacios pegados.
3. Se han mirado las capturas de antes y después de cada zona que cambia, y lo que se ve es lo previsto.
4. La comprobación de privacidad da vacío y `0`.
5. El commit contiene exactamente los archivos del PR, con el mensaje indicado y las líneas de atribución vigentes.

**El plan está terminado cuando, comparado con `1811507`:**

| Criterio | Hoy | Al final |
|---|---|---|
| axe (5 escenarios) | 0 | 0 |
| Textos por debajo del contraste AA (375 / 1280) | 7 / 8 | 0 / 0 |
| Textos con contraste justo (375 / 1280) | 33 / 33 | 0 / 0 |
| Gráficos por debajo de 3:1 | Estrellas a 1,91:1 | 0 |
| Textos de menos de 16 px a 375 | 22 | 0 |
| Zonas táctiles de menos de 24 px / de menos de 44 px a 375 | 6 / 14 | 0 / 0 |
| Paradas de foco que cumplen | 2 de 18 | Todas (19 de 19 con «Cómo llegar») |
| Espacio al saltar a una sección (375 / 1280) | 3 / 3 px | 48 px o más (esperado: 63 / 95) |
| Línea más larga de párrafo a 1536 | 108 | 75 como mucho (salvo la línea del copyright) |
| Palabras sueltas en subtítulos (1280 / 1536) | 1 / 1 | 0 / 0 |
| Portada: h1 tapado por la cabecera (14 tamaños de pantalla) | 5 de 14 | 0 |
| Recorte de las fotos | Cambia con el ancho | Fijo en cada punto de corte (§3.6) |
| Animaciones continuas | 2 | 0 |
| `h1` | 1 | 1 |
| Desbordamiento horizontal (320–1536) | 0 | 0 |
| Contenido sin JavaScript (`ocultos`) | 0 | 0 |
| CLS (Lighthouse) | Se mide en §9.2 | 0 |
| Lighthouse móvil y escritorio (mediana de 3) | Se mide en §9.2 | Ninguna puntuación por debajo de la de hoy. Si alguna baja, parar y preguntar |
| Peso al cargar, móvil / escritorio | 805 / 1131 KiB | 805 / 1131 KiB como mucho |
| Fuentes al cargar | 66 KiB (2 archivos) | 28 KiB (1 archivo) |
| Peticiones a Google Fonts u otro CDN de fuentes | 0 | 0 |
| Rutas en `next build` | Estáticas | Estáticas |
| `next.config.mjs`, `package.json`, `pnpm-lock.yaml`, `app/page.tsx`, `lib/` y `public/` | — | Sin cambios |
| Texto visible | — | Igual, salvo «Cómo llegar» |
| Teléfono en Markdown y en commits | — | Ninguno (vacío y `0`) |

**Además:**
1. Existen las ramas locales `design/00` a `design/15`, y la rama de desarrollo de la sesión apunta a `design/15-resultados`.
2. No se ha hecho push ni se ha abierto ningún PR.
3. §13 de este documento está relleno.
4. El worktree «antes» está eliminado y no queda ningún servidor arrancado.

## 11. Decisiones del propietario y vetos

### 11.1 Decisiones ya tomadas

| Pregunta | Respuesta | Cómo la aplica el plan |
|---|---|---|
| ¿Para qué entra la gente? | Las dos cosas por igual: preparar la visita y ver la colección | Refuerza lo práctico (horario, precio, «Cómo llegar», nota) sin quitar sitio a la galería |
| ¿Hay identidad propia? | No hay nada oficial | Se queda la «M», con los colores nuevos, y los colores salen de las fotos |
| ¿Cuánto cambio? | En la fase 3, rediseño de secciones; en la fase 4, al ver los prototipos, «A · Refresco» | Se aplica A: «Sobre el museo», «Reseñas» y «Contacto» conservan su composición, y se rehacen la cabecera, la portada, la galería y el pie |
| ¿Qué destacar? | El horario; el precio y las visitas guiadas; cómo llegar; la nota 4.8 y las reseñas | Horario alineado y legible, y precio y visitas a 18 px (PR-11); botón «Cómo llegar» (PR-13); distintivo con más contraste y texto de 16 px (PR-10) |
| Colores | «A · Madera y cal» | PR-01 |
| Letra de los títulos | «3 · Sin serifa» | PR-03 |
| Portada | «1 · Como hoy, mejor resuelta» | PR-07 |
| Galería | «2 · Mosaico» | PR-09 |
| Nota del propietario | Público mayoritariamente adulto/mayor: que no quede juvenil, pero que luzca | Principios de §3.1 |
| Dirección visual (fase 4) | «A · Refresco», frente a B y C | Todo el plan |
| Longitud de línea entre 608 y 767 px (al probar el plan) | Se acepta que pase de 75 caracteres (hasta 101 a 767 px; en `1811507`, 89) y no se añade tope de ancho | §3.4 pide los 75 caracteres a 375, 1280 y 1536 px, que son los anchos que se miden (§9.4) |

### 11.2 Vetables, con su valor por defecto

Se pueden vetar antes de decir «aplica los cambios». Cada uno está en un PR, así que también se pueden revertir después.

| # | Por defecto | PR | Si se veta |
|---|---|---|---|
| 1 | Portada encuadrada a la izquierda (`object-left`): en el móvil se ve el cartel «MUSEO ETNOLÓGICO» en lugar de solo la fuente | PR-07 | Se quita `object-left` y la foto vuelve a centrarse, como hoy |
| 2 | Sin el indicador animado de scroll, que en pantallas bajas pisaba los botones | PR-07 | Hay que reservarle sitio en la composición nueva y volver a medir la portada. No está probado en este plan |
| 3 | Botón «Cómo llegar» en la tarjeta «Ubicación» de Contacto | PR-13 | No se aplica PR-13 |
| 4 | Se retira Playfair Display, porque los títulos pasan a ir sin serifa | PR-03 | `--font-heading` apunta a Playfair y se conservan sus archivos. No está probado, y vuelven los 38 KB |
| 5 | Contorno de foco de 3 px | PR-02 | Con 2 px algunas esquinas no llegan al área mínima, así que no se recomienda |
| 6 | Icono `Landmark` en «Misión», en lugar del reloj | PR-14 | No se aplica PR-14 |

### 11.3 Otros cambios visibles que conviene conocer

No se pueden vetar por separado del PR que los contiene, pero se revierten con él.
- **Distintivo «4.8 en Google»:** pasa del verde al marrón oscuro, con texto de 16 px (PR-10).
- **Estrellas:** pasan a ocre oscuro (#b7791f) en lugar de amarillo, para llegar a 3:1 (PR-10).
- **Pie:** marrón muy oscuro, con los títulos en ocre (PR-01 y PR-12).
- **Foto destacada de la galería:** es la primera de la lista, «Colección de Motos» (PR-09). Destacar otra exige cambiar el orden de las fotos, que es contenido y lo decide el propietario.
- **«Nuestra Historia»:** pasa a 18 px (PR-08).
- **Precio y visitas guiadas:** más grandes, pero siguen al final, como hoy (PR-11). Subirlos era la dirección B.
- **Botones:** más grandes, de 44–48 px, con texto de 16–18 px (PR-04).
- **Móviles apaisados:** la portada crece y los botones quedan justo debajo de la primera pantalla (PR-07).
- **Cabecera:** baja de 77 a 65 px (PR-06).

### 11.4 Contenido pendiente de la auditoría

Estos datos son los de §11.3 de `AUDIT_AND_IMPROVEMENT_PLAN.md`, y este plan no cambia ninguno:
- la dirección «CC-431» (¿A-431?);
- los horarios, el precio (6 €) y las instalaciones adaptadas;
- las reseñas y la nota 4.8, que son copias manuales de Google;
- la URL de la página de Facebook;
- el parámetro `pb` del mapa;
- el pie de la foto 2: dice «Herramientas Agrícolas», pero muestra maquinaria;
- las mayúsculas de los títulos;
- el texto de «Nuestra Historia».

### 11.5 Después de desplegar

Fusionar y desplegar lo decide el propietario. Después, en https://museoetnologico.es, hay que comprobar:
- que el mapa llega a los bordes de su tarjeta;
- que «Cómo llegar» abre Google Maps con la ruta hasta el museo;
- la portada en un iPhone (Safari) y en un Android: el h1 visible, el cartel encuadrado y los botones;
- la galería en una tableta: dos columnas, con la primera y la última foto a todo el ancho;
- el menú móvil y el visor de fotos.

## 12. Anexo: herramientas de verificación

Las herramientas viven fuera del repositorio, en `$TOOLS` (`$S/tools`). No forman parte de la web ni añaden dependencias al proyecto. Se reutilizan las del §12 de `AUDIT_AND_IMPROVEMENT_PLAN.md`, que trae su instalación y su código, y se añaden las nuevas.

| Script | Origen | Qué hace |
|---|---|---|
| `verificar.sh` | Auditoría | Procedimiento completo de antes y después: instala, compila y sirve los dos lados, y compara rutas, cabeceras, axe, consola, texto visible, espacios pegados y píxeles de página completa |
| `museo-audit.mjs` | Auditoría | Abre la web en 5 escenarios y mide axe, consola, `h1`, imágenes, peso, desbordamiento y animaciones. Prueba el teclado, la galería, el ancla `#reseñas` y el menú |
| `pixel-diff.mjs` | Auditoría | Cuenta los píxeles distintos entre capturas de página completa |
| `lighthouse.sh` | Auditoría | Lighthouse en móvil y escritorio |
| `scan-espacios.mjs` | Auditoría | Busca palabras pegadas a etiquetas en línea |
| `recorte.mjs` | Auditoría | Recorta una franja de una captura |
| `capturar.mjs` | Nueva | Capturas por zona a 375 y 1280 px con densidad 2, sin animaciones. Con `--mapa-simulado`, pone el mapa simulado y pega la captura del iframe, que la captura de página completa no pinta |
| `medir.mjs` | Nueva | Las medidas de §9.4: contraste sobre el fondo real, tipografía, textos de menos de 16 px, zonas táctiles, foco, longitud de línea, portada en 14 tamaños, anclas, secciones, desbordamiento y fotos |
| `estados-rapidos.mjs` | Nueva | Menú abierto a 375 px y visor abierto con el teclado a 375 y 1280 px, con densidad 2 |
| `comparar-zonas.mjs` | Nueva | La comparación por zonas de §7.1 |

### 12.1 Instalación

Se hace una sola vez, en `$TOOLS`. Primero las dependencias; después, los scripts, que no se copian a mano: un pequeño extractor los saca de los bloques `<details>` de §12.2 de este documento y del §12 de la auditoría (que trae las suyas).

```bash
mkdir -p "$TOOLS" && cd "$TOOLS"
npm init -y > /dev/null
npm install --no-audit --no-fund axe-core@^4.14.1 lighthouse@^12.8.2
# Playwright y Chromium ya vienen instalados en el entorno (no ejecutar «playwright install»).
# Se enlazan aquí para que los scripts .mjs los encuentren.
PW=$(dirname "$(node -p 'require.resolve("playwright/package.json")')")
ln -sfn "$PW" node_modules/playwright
ln -sfn "$(dirname "$PW")/playwright-core" node_modules/playwright-core
```

El extractor es lo único que se escribe a mano. Se guarda con esta orden, tal cual:

```bash
cat > "$TOOLS/extraer-herramientas.py" <<'EOF'
#!/usr/bin/env python3
"""Escribe en una carpeta los scripts que lleva un plan en bloques <details><summary><code>nombre</code>…
Uso: extraer-herramientas.py <plan.md> <carpeta>"""
import pathlib
import re
import sys

plan = open(sys.argv[1], encoding="utf-8").read()
destino = pathlib.Path(sys.argv[2])
patron = re.compile(r"<details>\s*<summary><code>([^<]+)</code>[^\n]*</summary>\s*```[a-z]*\n(.*?)\n```\s*</details>", re.S)
encontrados = patron.findall(plan)
if not encontrados:
    raise SystemExit("no hay ningún bloque de código en " + sys.argv[1])
for nombre, codigo in encontrados:
    (destino / nombre).write_text(codigo + "\n", encoding="utf-8")
    print("escrito", nombre)
EOF
```

Con él se escriben los scripts. El orden importa: `verificar.sh` de este documento lleva un bloque más que el de la auditoría («Peso al cargar»), y tiene que quedarse el de este documento.

```bash
python3 "$TOOLS/extraer-herramientas.py" "$REPO/AUDIT_AND_IMPROVEMENT_PLAN.md" "$TOOLS"   # las de la auditoría
python3 "$TOOLS/extraer-herramientas.py" "$REPO/DESIGN_IMPROVEMENT_PLAN.md" "$TOOLS"     # las de este plan
chmod +x "$TOOLS"/*.sh
```

**Probado desde cero.** Los tres bloques de órdenes de §12.1 se ejecutaron tal cual en una carpeta vacía, con Node 22, pnpm 10 y Playwright 1.63 ya instalados en el entorno. `npm install` tardó unos 10 s (201 paquetes; `axe-core` 4.14.1 y `lighthouse` 12.8.2) y la extracción escribió 17 archivos, byte a byte iguales a los que se usaron para verificar los 14 PRs. Después, la línea «herramientas: ok» de §7.0 salió bien.

### 12.2 Código

Las herramientas de la auditoría que no cambian (`museo-audit.mjs`, `pixel-diff.mjs`, `lighthouse.sh`, `scan-espacios.mjs` y `recorte.mjs`) están en el §12.2 de `AUDIT_AND_IMPROVEMENT_PLAN.md`. Aquí van las nuevas, y `verificar.sh` ampliado.

| Script | Qué hace |
|---|---|
| `verificar.sh` | El de la auditoría, con un bloque más, «Peso al cargar» (KiB por tipo de archivo, en móvil y en escritorio, antes → después) |
| `capturar.mjs` | Capturas por zona y ancho, a la densidad que se pida, con el mapa simulado |
| `medir.mjs` | Todas las medidas de §9.4. Escribe `medidas.txt` (legible) y `medidas.json` (para comparar) |
| `estados-rapidos.mjs` | Menú abierto y visor abierto con el teclado |
| `comparar-zonas.mjs` | Compara por zonas dos servidores y exige «idéntica» o «mismo alto» donde se le pide |
| `comparar-medidas.mjs` | Tabla antes → después de dos `medidas.json`; con `--texto` y `--sec` detalla el contraste de un texto o de una zona |
| `diseno.sh` | Los pasos 4 y 5 de §7.1: arranca los dos servidores, compara por zonas, mide y saca las capturas |
| `lighthouse-mediana.sh` y `.mjs` | Lighthouse con 3 pasadas por lado y mediana (§12.3) |
| `opslib.py` y `aplicar-plan.py` | Aplican los «Pasos» de un PR leyéndolos de este documento (§9.2, copia final) |
| `extraer-herramientas.py` | El extractor de §12.1 |

<details>
<summary><code>verificar.sh</code> (115 líneas)</summary>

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

if [ $ok = 1 ]; then
echo "== Peso al cargar (KiB, suma de transferSize; antes → después)"
node -e '
const [a,d]=process.argv.slice(1).map(f=>require(f));
for (const [k,n] of [["mobile","móvil"],["desktop","escritorio"]]) {
  const x=a[k].kb, y=d[k].kb, f=(c)=>`${x[c]} → ${y[c]}`;
  console.log(`  ${n.padEnd(10)} total ${f("total")} (fotos ${f("img")}, fuentes ${f("font")}, JS ${f("script")}, CSS ${f("css")})`);
}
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
<summary><code>capturar.mjs</code> (152 líneas)</summary>

```js
// Capturas de diseño del Museo: primera pantalla, página completa, cada sección por separado y estados.
// Uso: REPO=<repo con node_modules> node capturar.mjs <url> <carpeta-salida> [--dsf 2] [--anchos 320,375,768,1280,1536] [--sin-estados] [--mapa-simulado]
// - Página completa y secciones: movimiento reducido, sin animaciones ni transiciones y con el mapa oculto
//   (no carga en este entorno), y todas las fotos cargadas y decodificadas.
// - --mapa-simulado: en lugar de ocultar el mapa, la petición a google.com/maps/embed se responde con una
//   página gris que dice «Mapa de Google»; así se ve el hueco que ocupa el mapa real.
// - Secciones: se recortan de la captura de página completa con las coordenadas del DOM
//   (header, #inicio, #sobre-nosotros, #galeria, #reseñas, #contacto, footer).
// - Estados (a 375 y 1280): menú móvil abierto, foco de teclado y hover en los elementos interactivos,
//   diálogo de la galería abierto, sin JavaScript.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const repo = process.env.REPO || process.cwd();
const sharp = require(require.resolve("sharp", { paths: [path.dirname(require.resolve("next/package.json", { paths: [repo] }))] }));

const args = process.argv.slice(2);
const [url, out] = args;
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 ? args[i + 1] : d; };
const DSF = +opt("--dsf", "1");
const ANCHOS = opt("--anchos", "320,375,768,1280,1536").split(",").map(Number);
const ESTADOS = !args.includes("--sin-estados");
const MAPA = args.includes("--mapa-simulado");
const MAPA_HTML = '<!doctype html><html lang="es"><body style="margin:0;height:100vh;display:grid;place-items:center;background:#e8e4dc;color:#555;font:16px/1.4 sans-serif;text-align:center">Mapa de Google<br>(simulado: no se carga en este entorno)</body></html>';
const ALTOS = { 320: 568, 375: 740, 768: 1024, 1280: 800, 1536: 864 };
const SECCIONES = [["cabecera", "header"], ["portada", "#inicio"], ["museo", "#sobre-nosotros"], ["galeria", "#galeria"], ["resenas", "#reseñas"], ["contacto", "#contacto"], ["pie", "footer"]];
const ESTATICO = "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}" + (MAPA ? "" : " iframe{visibility:hidden!important}");
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();

const cargarFotos = async (p) => {
  await p.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  if (MAPA) { await p.evaluate(() => { for (const f of document.querySelectorAll("iframe")) f.loading = "eager"; }); await p.waitForTimeout(800); }
};
const nuevaPagina = async (w, extra = {}) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: ALTOS[w] ?? 800 }, deviceScaleFactor: DSF, ...(w < 768 ? { isMobile: true, hasTouch: true } : {}), ...extra });
  if (MAPA) await ctx.route(/google\.com\/maps\/embed/, (r) => r.fulfill({ contentType: "text/html", body: MAPA_HTML }));
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "load" });
  return { ctx, p };
};
// La captura de página completa no pinta el contenido de los iframes: con --mapa-simulado, cada iframe se
// captura por separado (con la cabecera fija oculta) y se pega en su sitio sobre la página completa.
const pegarMapas = async (p, full) => {
  if (!MAPA) return;
  const capas = [];
  const oculta = await p.addStyleTag({ content: "header{visibility:hidden!important}" });
  for (const f of await p.locator("iframe").all()) {
    await f.scrollIntoViewIfNeeded();
    await p.waitForTimeout(400);
    const caja = await f.evaluate((e) => { const r = e.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY }; });
    capas.push({ input: await f.screenshot(), left: Math.round(caja.x * DSF), top: Math.round(caja.y * DSF) });
  }
  await oculta.evaluate((e) => e.remove());
  await p.evaluate(() => window.scrollTo(0, 0));
  if (capas.length) fs.writeFileSync(full, await sharp(full).composite(capas).toBuffer());
};
const resumen = {};

for (const w of ANCHOS) {
  const { ctx, p } = await nuevaPagina(w, { reducedMotion: "reduce" });
  await p.addStyleTag({ content: ESTATICO });
  await cargarFotos(p);
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(out, `${w}-pantalla.png`) });
  const full = path.join(out, `${w}-completa.png`);
  await p.screenshot({ path: full, fullPage: true });
  await pegarMapas(p, full);
  const cajas = await p.evaluate((secs) => secs.map(([n, s]) => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return [n, Math.round(r.top + scrollY), Math.round(r.height)]; }), SECCIONES);
  const meta = await sharp(full).metadata();
  resumen[w] = { alturaPagina: Math.round(meta.height / DSF), secciones: Object.fromEntries(cajas.map(([n, t, h]) => [n, { top: t, alto: h }])) };
  for (const [n, t, h] of cajas) {
    const top = Math.round(t * DSF), height = Math.min(Math.round(h * DSF), meta.height - top);
    await sharp(full).extract({ left: 0, top, width: meta.width, height }).toFile(path.join(out, `${w}-${n}.png`));
  }
  await ctx.close();
}

if (ESTADOS) {
  // Menú móvil abierto (375 y 320)
  for (const w of [320, 375]) {
    const { ctx, p } = await nuevaPagina(w, { reducedMotion: "reduce" });
    await p.locator("header button:visible").first().tap();
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, `estado-${w}-menu-abierto.png`) });
    await ctx.close();
  }
  // Foco de teclado y hover: se recorre con Tab y se captura cada parada con margen alrededor
  for (const w of [375, 1280]) {
    const { ctx, p } = await nuevaPagina(w, { reducedMotion: "reduce" });
    await p.addStyleTag({ content: "iframe{visibility:hidden!important}" });
    await cargarFotos(p);
    const vistos = new Set();
    let n = 0;
    for (let i = 0; i < 45; i++) {
      await p.keyboard.press("Tab");
      await p.waitForTimeout(80);
      const info = await p.evaluate(() => {
        const e = document.activeElement; if (!e || e === document.body) return null;
        // centrado en la pantalla para que el contorno de foco no quede cortado por el borde
        e.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
        const r = e.getBoundingClientRect();
        return { tag: e.tagName.toLowerCase(), nombre: (e.getAttribute("aria-label") || e.innerText || "").replace(/\s+/g, " ").trim().slice(0, 30), x: r.left, y: r.top, w: r.width, h: r.height, enIframe: e.tagName === "IFRAME" };
      });
      if (!info || info.enIframe) continue;
      // El teléfono no se escribe en los nombres de archivo
      const clave = `${info.tag}-${/^\+?[\d\s]{9,}$/.test(info.nombre) ? "telefono" : info.nombre}`;
      if (vistos.has(clave)) continue;
      vistos.add(clave);
      const m = 14, vw = w, vh = ALTOS[w];
      const clip = { x: Math.max(0, info.x - m), y: Math.max(0, info.y - m), width: Math.min(vw, info.w + 2 * m), height: Math.min(vh, info.h + 2 * m) };
      if (clip.x + clip.width > vw) clip.width = vw - clip.x;
      if (clip.y + clip.height > vh) clip.height = vh - clip.y;
      n++;
      const base = `estado-${w}-${String(n).padStart(2, "0")}-${clave.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w-]+/g, "_").slice(0, 40)}`;
      await p.screenshot({ path: path.join(out, `${base}-foco.png`), clip });
      // Hover: se quita el foco, se pasa el ratón por encima y se captura la misma zona
      if (w >= 768) {
        await p.evaluate(() => document.activeElement?.blur());
        await p.mouse.move(info.x + info.w / 2, info.y + info.h / 2);
        await p.waitForTimeout(400);
        await p.screenshot({ path: path.join(out, `${base}-hover.png`), clip });
        await p.mouse.move(1, 1);
        await p.evaluate((sel) => { const el = [...document.querySelectorAll("a,button")].find((e) => (e.getAttribute("aria-label") || e.innerText || "").replace(/\s+/g, " ").trim().slice(0, 30) === sel); el?.focus({ focusVisible: true }); }, info.nombre);
      }
    }
    await ctx.close();
  }
  // Diálogo de la galería abierto (con teclado) a 375 y 1280
  for (const w of [375, 1280]) {
    const { ctx, p } = await nuevaPagina(w, { reducedMotion: "reduce" });
    await cargarFotos(p);
    await p.focus("#galeria button >> nth=0");
    await p.keyboard.press("Enter");
    await p.waitForTimeout(700);
    await p.screenshot({ path: path.join(out, `estado-${w}-dialogo.png`) });
    await ctx.close();
  }
  // Sin JavaScript: página completa a 375 y 1280
  for (const w of [375, 1280]) {
    // Sin JavaScript no se puede inyectar la hoja de estilos: basta con el movimiento reducido
    const { ctx, p } = await nuevaPagina(w, { javaScriptEnabled: false, reducedMotion: "reduce" });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: path.join(out, `estado-${w}-sin-js.png`), fullPage: true });
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync(path.join(out, "secciones.json"), JSON.stringify(resumen, null, 1));
console.log(JSON.stringify(resumen));
```

</details>

<details>
<summary><code>medir.mjs</code> (387 líneas)</summary>

```js
// Medidas de diseño del Museo: contraste sobre el fondo real, tipografía, objetivos táctiles,
// contraste del indicador de foco, longitud de línea, anclas, portada y desbordamiento.
// Uso: REPO=<repo con node_modules> node medir.mjs <url> <carpeta-salida>
// Escribe <carpeta-salida>/medidas.json y un resumen legible en <carpeta-salida>/medidas.txt (y lo imprime).
//
// Cómo mide el contraste: captura la página completa con el texto transparente (queda solo el fondo real:
// colores, degradados, velos y fotos) y, para cada texto, compara su color (con su transparencia y la de sus
// contenedores) con cada píxel de fondo bajo sus líneas. Da el mínimo y el percentil 5 (p5).
// Umbral AA: 4,5:1; 3:1 si el texto es grande (≥ 24 px, o ≥ 18,66 px con peso ≥ 700).
// Indicador de foco: compara cada parada de tabulación enfocada con la misma zona sin foco (criterio de
// WCAG 2.4.13: píxeles que cambian y su contraste entre los dos estados; se pide ≥ 3:1).
// El teléfono no se escribe nunca en la salida: los textos que parecen un teléfono salen como «[teléfono]».
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const repo = process.env.REPO || process.cwd();
const sharp = require(require.resolve("sharp", { paths: [path.dirname(require.resolve("next/package.json", { paths: [repo] }))] }));
const [url, out] = process.argv.slice(2);
// --solo 1,4,6 ejecuta solo esos apartados (por defecto, todos)
const SOLO = process.argv.includes("--solo") ? process.argv[process.argv.indexOf("--solo") + 1].split(",").map(Number) : null;
const hacer = (n) => !SOLO || SOLO.includes(n);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ESTATICO = "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important} iframe{visibility:hidden!important}";
const SIN_TEXTO = "*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}";
const tapa = (s) => String(s).replace(/\+?\d[\d\s]{8,}\d/g, "[teléfono]");
const R = {};
const lineas = [];
const log = (s = "") => { lineas.push(s); };

// --- utilidades de color ---
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mezcla = (fg, a, bg) => fg.map((c, i) => c * a + bg[i] * (1 - a));
const pct = (arr, p) => { if (!arr.length) return null; const s = [...arr].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))]; };
const r2 = (x) => (x == null ? null : Math.round(x * 100) / 100);

const contexto = async (w, h, extra = {}) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: "reduce", ...(w < 768 ? { isMobile: true, hasTouch: true } : {}), ...extra });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "load" });
  // Convierte cualquier color CSS (oklch, oklab, rgb…) a [r, g, b, a] en sRGB dibujándolo en un canvas
  // (Chromium devuelve los colores en el espacio en que se escribieron, p. ej. oklch()).
  await p.evaluate(() => { const cv = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); window.__rgba = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = "#000"; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return d[3] ? [d[0], d[1], d[2], Math.round((d[3] / 255) * 1000) / 1000] : [0, 0, 0, 0]; }; });
  await p.addStyleTag({ content: ESTATICO });
  await p.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await p.waitForTimeout(400);
  return { ctx, p };
};

// Recoge los textos visibles con sus líneas (rectángulos), color, opacidad acumulada y tipografía
const recogerTextos = (opc) => {
  const { raiz = "body", viewport = false } = opc || {}; // viewport: coordenadas de la ventana (para el visor, que es fijo)
  const dx = viewport ? 0 : scrollX, dy = viewport ? 0 : scrollY;
  const rgba = window.__rgba;
  const vis = (e) => { for (let n = e; n && n !== document.documentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return false; } const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; };
  const opac = (e) => { let o = 1; for (let n = e; n; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; };
  const desc = (e) => { const c = (typeof e.className === "string" ? e.className : "").split(/\s+/).filter((x) => /^(text-|font-|bg-|opacity|leading|tracking)/.test(x)).slice(0, 6).join(" "); const sec = e.closest("header,section,footer,[role=dialog]"); return `${sec ? (sec.id ? "#" + sec.id : sec.tagName.toLowerCase()) : "-"} ${e.tagName.toLowerCase()}${c ? "." + c.replace(/\s+/g, ".") : ""}`; };
  const grupos = new Map();
  const tw = document.createTreeWalker(document.querySelector(raiz), NodeFilter.SHOW_TEXT, { acceptNode: (t) => (t.textContent.trim() && !t.parentElement.closest("script,style,noscript,.sr-only") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT) });
  for (let t; (t = tw.nextNode()); ) {
    const e = t.parentElement;
    if (!vis(e)) continue;
    const rg = document.createRange(); rg.selectNodeContents(t);
    const rects = [...rg.getClientRects()].filter((r) => r.width > 1 && r.height > 1).map((r) => ({ x: r.left + dx, y: r.top + dy, w: r.width, h: r.height }));
    if (!rects.length) continue;
    if (!grupos.has(e)) {
      const cs = getComputedStyle(e);
      const m = rgba(cs.color);
      grupos.set(e, { sel: desc(e), texto: "", rects: [], color: m.slice(0, 3), alfa: m[3] * opac(e), size: parseFloat(cs.fontSize), weight: +cs.fontWeight, lh: cs.lineHeight, ls: cs.letterSpacing, ff: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), tt: cs.textTransform });
    }
    const g = grupos.get(e);
    g.texto += t.textContent.replace(/\s+/g, " ");
    g.rects.push(...rects);
  }
  return [...grupos.values()].map((g) => ({ ...g, texto: g.texto.trim().slice(0, 70) }));
};

// Contraste de cada texto con los píxeles de fondo bajo sus líneas; buf es la captura con el texto transparente
const contrastes = async (textos, buf) => {
  const { data, info } = await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = (x, y) => { const i = (y * info.width + x) * 3; return [data[i], data[i + 1], data[i + 2]]; };
  const res = [];
  for (const t of textos) {
    const rs = [];
    for (const r of t.rects) {
      const x0 = Math.max(0, Math.round(r.x) + 1), x1 = Math.min(info.width - 1, Math.round(r.x + r.w) - 1);
      const y0 = Math.max(0, Math.round(r.y) + 1), y1 = Math.min(info.height - 1, Math.round(r.y + r.h) - 1);
      const paso = Math.max(1, Math.floor(((x1 - x0) * (y1 - y0)) / 4000)); // como mucho ~4000 muestras por línea
      let k = 0;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (k++ % paso) continue; const bg = px(x, y); rs.push(ratio(mezcla(t.color, t.alfa, bg), bg)); }
    }
    if (!rs.length) continue;
    const grande = t.size >= 24 || (t.size >= 18.66 && t.weight >= 700);
    const umbral = grande ? 3 : 4.5;
    res.push({ sel: t.sel, texto: tapa(t.texto), size: t.size, weight: t.weight, grande, umbral, min: r2(Math.min(...rs)), p5: r2(pct(rs, 5)), mediana: r2(pct(rs, 50)), muestras: rs.length, falla: pct(rs, 5) < umbral, justo: pct(rs, 5) >= umbral && pct(rs, 5) < umbral + 0.5 });
  }
  return res;
};

// ===== 1. Contraste del texto sobre el fondo real, a 375 y 1280 =====
for (const [w, h] of hacer(1) ? [[375, 740], [1280, 800]] : []) {
  const { ctx, p } = await contexto(w, h);
  const textos = await p.evaluate(recogerTextos);
  await p.addStyleTag({ content: SIN_TEXTO });
  await p.waitForTimeout(200);
  const buf = await p.screenshot({ fullPage: true });
  const res = await contrastes(textos, buf);
  R[`contraste-${w}`] = res;
  log(`== Contraste del texto sobre el fondo real (${w} px): ${res.length} textos; por debajo del umbral (p5): ${res.filter((r) => r.falla).length}; justos (umbral a umbral+0,5): ${res.filter((r) => r.justo).length}`);
  const ordenados = [...res].sort((a, b) => a.p5 / a.umbral - b.p5 / b.umbral);
  for (const r of ordenados.slice(0, 14)) log(`  ${r.falla ? "FALLA" : r.justo ? "justo" : "ok   "} p5 ${String(r.p5).padEnd(5)} min ${String(r.min).padEnd(5)} med ${String(r.mediana).padEnd(5)} (umbral ${r.umbral}) ${r.size}px/${r.weight} ${r.sel} «${r.texto.slice(0, 40)}»`);
  R[`tipografia-${w}`] = textos.map((t) => ({ sel: t.sel, texto: tapa(t.texto.slice(0, 40)), ff: t.ff, size: t.size, weight: t.weight, lh: t.lh, ls: t.ls, tt: t.tt, color: `rgb(${t.color.join(",")})`, alfa: r2(t.alfa) }));
  await ctx.close();
}

// ===== 2. Tipografía: estilos distintos y textos de menos de 16 px en el móvil (necesita el 1) =====
if (hacer(1) && hacer(2)) {
  const tip = R["tipografia-375"];
  const combos = new Map();
  for (const t of R["tipografia-1280"]) { const k = `${t.ff} ${t.size}px/${t.lh} peso ${t.weight}${t.ls !== "normal" ? " ls " + t.ls : ""}${t.tt !== "none" ? " " + t.tt : ""}`; combos.set(k, (combos.get(k) || 0) + 1); }
  log(`\n== Tipografía a 1280 px: ${combos.size} combinaciones de familia/tamaño/interlineado/peso`);
  for (const [k, n] of [...combos].sort((a, b) => parseFloat(b[0].split(" ").find((x) => /px/.test(x))) - parseFloat(a[0].split(" ").find((x) => /px/.test(x))))) log(`  ${String(n).padStart(3)}× ${k}`);
  const peque = tip.filter((t) => t.size < 16);
  R.textoMenor16Movil = peque;
  log(`\n== Textos de menos de 16 px a 375 px: ${peque.length}`);
  const porTam = {};
  for (const t of peque) (porTam[t.size] ||= []).push(`${t.sel.split(" ")[0]} «${t.texto.slice(0, 28)}»`);
  for (const [s, l] of Object.entries(porTam)) log(`  ${s} px (${l.length}): ${l.slice(0, 8).join(" · ")}${l.length > 8 ? " …" : ""}`);
}

// ===== 3. Objetivos táctiles a 375 px =====
if (hacer(3)) {
  const { ctx, p } = await contexto(375, 740);
  const t = await p.evaluate(() => [...document.querySelectorAll("a[href],button")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; }).map((e) => { const r = e.getBoundingClientRect(); return { nombre: (e.getAttribute("aria-label") || e.innerText || "").replace(/\s+/g, " ").trim().slice(0, 34), w: Math.round(r.width), h: Math.round(r.height), sec: e.closest("header,section,footer")?.id || e.closest("header,section,footer")?.tagName.toLowerCase() }; }));
  R.tactiles375 = t.map((x) => ({ ...x, nombre: tapa(x.nombre) }));
  const m24 = R.tactiles375.filter((x) => x.w < 24 || x.h < 24), m44 = R.tactiles375.filter((x) => x.w < 44 || x.h < 44);
  log(`\n== Objetivos táctiles a 375 px: ${t.length}; < 24 px: ${m24.length}; < 44 px: ${m44.length}`);
  for (const x of m44) log(`  ${x.w}×${x.h} ${x.sec} «${x.nombre}»`);
  await ctx.close();
}

// ===== 4. Indicador de foco: contraste entre el estado con foco y sin foco (1280 px) =====
if (hacer(4)) {
  const { ctx, p } = await contexto(1280, 800);
  await p.mouse.move(0, 0);
  const res = [];
  const vistos = new Set();
  for (let i = 0; i < 45; i++) {
    await p.keyboard.press("Tab");
    const inf = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body || e.tagName === "IFRAME") return null; e.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" }); const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { nombre: (e.getAttribute("aria-label") || e.innerText || "").replace(/\s+/g, " ").trim().slice(0, 34), x: r.left, y: r.top, w: r.width, h: r.height, outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor} offset ${cs.outlineOffset}`, sombra: cs.boxShadow.slice(0, 90) }; });
    if (!inf || vistos.has(inf.nombre)) continue;
    vistos.add(inf.nombre);
    const m = 8;
    const clip = { x: Math.max(0, inf.x - m), y: Math.max(0, inf.y - m), width: Math.min(1280 - Math.max(0, inf.x - m), inf.w + 2 * m), height: Math.min(800 - Math.max(0, inf.y - m), inf.h + 2 * m) };
    if (clip.width < 4 || clip.height < 4) continue;
    const con = await sharp(await p.screenshot({ clip })).removeAlpha().raw().toBuffer();
    await p.evaluate(() => document.activeElement.blur());
    const sin = await sharp(await p.screenshot({ clip })).removeAlpha().raw().toBuffer();
    // se vuelve a enfocar el mismo elemento (con :focus-visible) para seguir tabulando desde él
    await p.evaluate((n) => { const e = [...document.querySelectorAll("a[href],button")].find((x) => (x.getAttribute("aria-label") || x.innerText || "").replace(/\s+/g, " ").trim().slice(0, 34) === n); e?.focus({ focusVisible: true }); }, inf.nombre);
    let cambian = 0, buenos = 0; const rs = [];
    for (let k = 0; k < con.length; k += 3) {
      const a = [con[k], con[k + 1], con[k + 2]], b = [sin[k], sin[k + 1], sin[k + 2]];
      if (a[0] === b[0] && a[1] === b[1] && a[2] === b[2]) continue;
      cambian++; const q = ratio(a, b); rs.push(q); if (q >= 3) buenos++;
    }
    const perimetro = 2 * (inf.w + inf.h);
    res.push({ nombre: tapa(inf.nombre), w: Math.round(inf.w), h: Math.round(inf.h), outline: inf.outline, sombra: inf.sombra, pixelesQueCambian: cambian, pixelesConContraste3: buenos, areaMinima2px: Math.round(perimetro * 2), contrasteMediano: r2(pct(rs, 50)), cumple: buenos >= perimetro * 2 });
  }
  R.foco = res;
  log(`\n== Indicador de foco (1280 px): ${res.length} paradas; cumplen (≥ perímetro × 2 px con contraste ≥ 3:1 entre foco y sin foco): ${res.filter((r) => r.cumple).length}`);
  for (const r of res) log(`  ${r.cumple ? "ok     " : "NO     "} ${String(r.pixelesConContraste3).padStart(5)} px ≥3:1 de ${String(r.areaMinima2px).padStart(4)} necesarios · mediana ${r.contrasteMediano} · «${r.nombre}» · outline ${r.outline}`);
  await ctx.close();
}

// ===== 5. Longitud de línea (caracteres por línea) a 375, 1280 y 1536 =====
for (const [w, h] of hacer(5) ? [[375, 740], [1280, 800], [1536, 864]] : []) {
  const { ctx, p } = await contexto(w, h);
  const l = await p.evaluate(() => [...document.querySelectorAll("main p, main blockquote, footer p")].filter((e) => e.innerText.trim().length > 60 && e.getBoundingClientRect().width > 0).map((e) => {
    const lines = new Map();
    const tw = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    for (let t; (t = tw.nextNode()); ) for (let i = 0; i < t.length; i++) { const r = document.createRange(); r.setStart(t, i); r.setEnd(t, i + 1); const b = r.getBoundingClientRect(); if (!b.height) continue; const k = Math.round(b.top); lines.set(k, (lines.get(k) || 0) + 1); }
    const v = [...lines.values()];
    return { texto: e.innerText.slice(0, 40).replace(/\s+/g, " "), lineas: v.length, max: Math.max(...v), ultima: v[v.length - 1], ancho: Math.round(e.getBoundingClientRect().width), sec: e.closest("section,footer")?.id || "footer", subt: e === e.closest("section")?.querySelector("h2 + p") };
  }));
  R[`linea-${w}`] = l;
  log(`\n== Longitud de línea a ${w} px (caracteres, máx. por línea; recomendado 45–75): ${l.map((x) => `${x.sec}:${x.max}`).join(" · ")}`);
  const viudas = l.filter((x) => x.lineas > 1 && x.ultima <= 4);
  if (viudas.length) log(`  Última línea con ≤ 4 caracteres (palabra suelta): ${viudas.map((x) => `${x.sec} «${x.texto.slice(0, 30)}…» (${x.ultima})`).join(" · ")}`);
  await ctx.close();
}

// ===== 6. Portada: cabecera, h1, botones e indicador de scroll a varios tamaños (también apaisado) =====
if (hacer(6)) {
  const vps = [[320, 568], [360, 640], [375, 667], [375, 740], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1536, 864], [568, 320], [667, 375], [740, 360], [844, 390]];
  const res = [];
  for (const [w, h] of vps) {
    const { ctx, p } = await contexto(w, h, w > h && h < 500 ? { isMobile: true, hasTouch: true } : {});
    const m = await p.evaluate(() => {
      const hd = document.querySelector("header").getBoundingClientRect();
      const h1 = document.querySelector("h1").getBoundingClientRect();
      const bts = [...document.querySelectorAll("#inicio a")].map((a) => a.getBoundingClientRect());
      const ind = document.querySelector("#inicio [aria-hidden=true].absolute")?.getBoundingClientRect();
      const ult = bts[bts.length - 1];
      return { cabecera: Math.round(hd.height), h1Arriba: Math.round(h1.top), h1Alto: Math.round(h1.height), h1Lineas: Math.round(h1.height / parseFloat(getComputedStyle(document.querySelector("h1")).lineHeight)), botonesAbajo: Math.round(ult.bottom), indicadorArriba: ind ? Math.round(ind.top) : null, portadaAlto: Math.round(document.querySelector("#inicio").getBoundingClientRect().height) };
    });
    res.push({ vp: `${w}×${h}`, ...m, h1BajoCabecera: m.h1Arriba - m.cabecera, holguraIndicador: m.indicadorArriba == null ? null : m.indicadorArriba - m.botonesAbajo, cabeEnPantalla: m.botonesAbajo <= h });
    await ctx.close();
  }
  R.portada = res;
  log(`\n== Portada (px): distancia del h1 a la cabecera, líneas del h1, botones dentro de la primera pantalla y holgura hasta el indicador de scroll`);
  for (const r of res) log(`  ${r.vp.padEnd(9)} cabecera ${r.cabecera} · h1 a ${String(r.h1BajoCabecera).padStart(4)} de la cabecera, ${r.h1Lineas} líneas · botones hasta y=${r.botonesAbajo} ${r.cabeEnPantalla ? "(caben)" : "(NO caben)"} · indicador a ${r.holguraIndicador} px de los botones · portada ${r.portadaAlto}`);
}

// ===== 7. Anclas: dónde queda el título de cada sección al saltar desde el menú (1280 y 375) =====
for (const [w, h] of hacer(7) ? [[375, 740], [1280, 800]] : []) {
  const res = [];
  for (const id of ["sobre-nosotros", "galeria", "reseñas", "contacto"]) {
    const { ctx, p } = await contexto(w, h);
    await p.evaluate((i) => { location.hash = i; }, id);
    await p.waitForTimeout(300);
    const m = await p.evaluate((i) => { const hd = document.querySelector("header").getBoundingClientRect(); const h2 = document.getElementById(i).querySelector("h2").getBoundingClientRect(); return { titulo: Math.round(h2.top - hd.bottom) }; }, id);
    res.push(`${id}: ${m.titulo} px`);
    await ctx.close();
  }
  R[`anclas-${w}`] = res;
  log(`\n== Anclas a ${w} px (espacio entre el borde inferior de la cabecera y el título de la sección): ${res.join(" · ")}`);
}

// ===== 8. Secciones: fondos, rellenos y contraste entre secciones contiguas (1280) =====
if (hacer(8)) {
  const { ctx, p } = await contexto(1280, 800);
  const s = await p.evaluate(() => [...document.querySelectorAll("main > section, footer")].map((e) => { const cs = getComputedStyle(e); return { id: e.id || "footer", fondo: window.__rgba(cs.backgroundColor), pt: cs.paddingTop, pb: cs.paddingBottom, alto: Math.round(e.getBoundingClientRect().height) }; }));
  // color de fondo efectivo: se compone con blanco si tiene transparencia
  const efectivo = (m) => mezcla(m.slice(0, 3), m[3], [255, 255, 255]).map(Math.round);
  for (const x of s) x.efectivo = x.id === "inicio" ? "foto" : `rgb(${efectivo(x.fondo).join(",")})`;
  R.secciones = s;
  log(`\n== Secciones a 1280 px (fondo efectivo, relleno arriba/abajo, alto)`);
  for (let i = 0; i < s.length; i++) {
    const x = s[i], prev = s[i - 1];
    let c = "";
    if (prev && prev.efectivo !== "foto" && x.efectivo !== "foto") c = ` · contraste con la anterior ${r2(ratio(efectivo(prev.fondo), efectivo(x.fondo)))}:1`;
    log(`  ${x.id.padEnd(15)} ${x.efectivo.padEnd(18)} ${x.pt}/${x.pb} · ${x.alto} px${c}`);
  }
  await ctx.close();
}

// ===== 9. Desbordamiento horizontal de 320 a 1536 px =====
if (hacer(9)) {
  const res = [];
  for (const w of [320, 360, 375, 414, 768, 1024, 1280, 1440, 1536]) {
    const { ctx, p } = await contexto(w, 800);
    res.push(`${w}: ${await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)}`);
    await ctx.close();
  }
  R.desbordamiento = res;
  log(`\n== Desbordamiento horizontal (px): ${res.join(" · ")}`);
}

// ===== 10. Fotos: tamaño mostrado frente al natural y proporción del recorte (375, 639, 640, 767, 768, 1023, 1024, 1280 y 1536) =====
for (const [w, h] of hacer(10) ? [[375, 740], [639, 900], [640, 900], [767, 1024], [768, 1024], [1023, 768], [1024, 768], [1280, 800], [1536, 864]] : []) {
  const { ctx, p } = await contexto(w, h);
  const f = await p.evaluate(() => [...document.images].map((i) => { const r = i.getBoundingClientRect(); return { src: i.getAttribute("src"), mostrado: `${Math.round(r.width)}×${Math.round(r.height)}`, propMostrada: Math.round((r.width / r.height) * 100) / 100, propNatural: Math.round((i.naturalWidth / i.naturalHeight) * 100) / 100, natural: `${i.naturalWidth}×${i.naturalHeight}` }; }));
  R[`fotos-${w}`] = f;
  log(`\n== Fotos a ${w} px (mostrado, proporción mostrada / natural): ${f.map((x) => `${x.src.replace("/foto-", "").replace(".webp", "")} ${x.mostrado} ${x.propMostrada}/${x.propNatural}`).join(" · ")}`);
  await ctx.close();
}

// ===== 11. Visor de la galería abierto con el teclado: contraste del texto de cada visor (375 y 1280) =====
for (const [w, h] of hacer(11) ? [[375, 740], [1280, 800]] : []) {
  const res = [];
  const { ctx, p } = await contexto(w, h);
  const n = await p.locator("#galeria button").count();
  for (let i = 0; i < n; i++) {
    await p.locator("#galeria button").nth(i).focus();
    await p.keyboard.press("Enter");
    await p.waitForSelector('[role="dialog"]');
    await p.waitForFunction(() => [...document.querySelectorAll('[role="dialog"] img')].every((im) => im.complete && im.naturalWidth > 0));
    await p.waitForTimeout(300);
    const textos = await p.evaluate(recogerTextos, { raiz: '[role="dialog"]', viewport: true });
    const estilo = await p.addStyleTag({ content: SIN_TEXTO });
    await p.waitForTimeout(100);
    for (const c of await contrastes(textos, await p.screenshot())) res.push({ foto: i + 1, ...c });
    await estilo.evaluate((e) => e.remove());
    await p.keyboard.press("Escape");
    await p.waitForSelector('[role="dialog"]', { state: "detached" });
  }
  R[`visor-${w}`] = res;
  log(`\n== Visor abierto a ${w} px: ${n} fotos, ${res.length} textos; por debajo del umbral (p5): ${res.filter((r) => r.falla).length}`);
  for (const r of res) log(`  ${r.falla ? "FALLA" : "ok   "} foto ${r.foto} p5 ${String(r.p5).padEnd(5)} min ${String(r.min).padEnd(5)} (umbral ${r.umbral}) ${r.size}px/${r.weight} «${r.texto.slice(0, 44)}»`);
  await ctx.close();
}

// ===== 12. Contraste no textual: estrellas de valoración con su fondo (1280 px; se pide 3:1) =====
if (hacer(12)) {
  const { ctx, p } = await contexto(1280, 800);
  const e = await p.evaluate(() => {
    const fondoDe = (el) => { const capas = []; for (let n = el; n; n = n.parentElement) { const c = window.__rgba(getComputedStyle(n).backgroundColor); if (c[3] > 0) { capas.push(c); if (c[3] === 1) break; } } let b = [255, 255, 255]; for (const c of capas.reverse()) b = b.map((v, i) => v * (1 - c[3]) + c[i] * c[3]); return b.map(Math.round); };
    return [...document.querySelectorAll("svg")].filter((s) => /lucide-star\b/.test(s.getAttribute("class") || "") && getComputedStyle(s).fill !== "none").map((s) => ({ relleno: window.__rgba(getComputedStyle(s).fill).slice(0, 3), fondo: fondoDe(s) }));
  });
  const grupos = new Map();
  for (const x of e) { const k = `${x.relleno}|${x.fondo}`; grupos.set(k, { ...x, cuantas: (grupos.get(k)?.cuantas || 0) + 1 }); }
  R.estrellas = [...grupos.values()].map((x) => ({ relleno: `rgb(${x.relleno.join(",")})`, fondo: `rgb(${x.fondo.join(",")})`, cuantas: x.cuantas, ratio: r2(ratio(x.relleno, x.fondo)) }));
  log(`\n== Estrellas de valoración (contraste del relleno con su fondo; se pide 3:1): ${R.estrellas.map((x) => `${x.cuantas}× ${x.relleno} sobre ${x.fondo}: ${x.ratio}:1`).join(" · ") || "no hay"}`);
  await ctx.close();
}

// ===== 13. Reseñas: diferencia de posición entre los pies de las tarjetas de una misma fila =====
if (hacer(13)) {
  const res = [];
  for (const [w, h] of [[375, 740], [768, 1024], [1280, 800], [1536, 864]]) {
    const { ctx, p } = await contexto(w, h);
    const filas = await p.evaluate(() => {
      const g = new Map();
      for (const c of document.querySelectorAll("#reseñas [data-slot=card]")) {
        const f = c.querySelector("[data-slot=card-footer]");
        if (!f) continue;
        const k = Math.round(c.getBoundingClientRect().top + scrollY);
        if (!g.has(k)) g.set(k, []);
        g.get(k).push({ pie: f.getBoundingClientRect().top + scrollY, tarjeta: c.getBoundingClientRect().bottom + scrollY });
      }
      return [...g.values()].filter((v) => v.length > 1).map((v) => ({ tarjetas: v.length, difPie: Math.round(Math.max(...v.map((x) => x.pie)) - Math.min(...v.map((x) => x.pie))), difTarjeta: Math.round(Math.max(...v.map((x) => x.tarjeta)) - Math.min(...v.map((x) => x.tarjeta))) }));
    });
    res.push({ ancho: w, filas });
    await ctx.close();
  }
  R.resenasPies = res;
  log(`\n== Reseñas: diferencia (px) entre los pies de las tarjetas de una misma fila: ${res.map((r) => `${r.ancho}: ${r.filas.length ? r.filas.map((f) => `${f.tarjetas} tarjetas ${f.difPie}`).join(", ") : "una columna"}`).join(" · ")}`);
}

// ===== 14. Contacto: alineación horizontal de las etiquetas y de las horas del horario =====
if (hacer(14)) {
  const res = [];
  for (const w of [375, 639, 640, 768, 1280]) {
    const { ctx, p } = await contexto(w, 800);
    const m = await p.evaluate(() => {
      const x0 = (re) => { const tw = document.createTreeWalker(document.querySelector("#contacto"), NodeFilter.SHOW_TEXT); for (let t; (t = tw.nextNode()); ) { if (!re.test(t.textContent.replace(/\s+/g, " ").trim())) continue; const i = t.textContent.search(/\S/); const r = document.createRange(); r.setStart(t, i); r.setEnd(t, i + 1); return Math.round(r.getBoundingClientRect().left * 10) / 10; } return null; };
      return { etiquetas: [x0(/^Lunes/), x0(/^Domingos/)], horas: [x0(/^9:30/), x0(/^10:00/)] };
    });
    const todas = [...m.etiquetas, ...m.horas];
    res.push({ ancho: w, ...m, horasAlineadas: Math.abs(m.horas[0] - m.horas[1]) < 1, unaSolaAlineacion: Math.max(...todas) - Math.min(...todas) < 1 });
    await ctx.close();
  }
  R.horario = res;
  log(`\n== Horario (x de etiquetas y de horas): ${res.map((r) => `${r.ancho}: etiquetas ${r.etiquetas.join("/")} horas ${r.horas.join("/")} → ${r.unaSolaAlineacion ? "una sola alineación" : r.horasAlineadas ? "horas alineadas" : "horas sin alinear"}`).join(" · ")}`);
}

// ===== 15. Menú móvil abierto (375 px): alto de cada enlace =====
if (hacer(15)) {
  const { ctx, p } = await contexto(375, 740);
  await p.locator("header button:visible").first().click();
  await p.waitForTimeout(300);
  R.menuMovil = await p.evaluate(() => [...document.querySelectorAll("#menu-movil a")].map((a) => { const r = a.getBoundingClientRect(); return { nombre: a.innerText.trim(), w: Math.round(r.width), h: Math.round(r.height) }; }));
  log(`\n== Menú móvil abierto (375 px): ${R.menuMovil.length} enlaces; alto ${[...new Set(R.menuMovil.map((e) => e.h))].join(" / ")} px`);
  await ctx.close();
}

// ===== 16. Mapa (375 y 1280 px): bandas entre el iframe y el borde de su tarjeta =====
if (hacer(16)) {
  const res = [];
  for (const [w, h] of [[375, 740], [1280, 800]]) {
    const { ctx, p } = await contexto(w, h);
    const m = await p.evaluate(() => {
      const f = document.querySelector("#contacto iframe");
      if (!f) return null;
      let c = f.parentElement;
      while (c && c.id !== "contacto" && !(parseFloat(getComputedStyle(c).borderTopWidth) > 0)) c = c.parentElement;
      if (!c || c.id === "contacto") return null;
      const a = f.getBoundingClientRect(), b = c.getBoundingClientRect(), s = getComputedStyle(c);
      const r1 = (x) => Math.round(x * 10) / 10;
      return { arriba: r1(a.top - b.top - parseFloat(s.borderTopWidth)), abajo: r1(b.bottom - parseFloat(s.borderBottomWidth) - a.bottom), izquierda: r1(a.left - b.left - parseFloat(s.borderLeftWidth)), derecha: r1(b.right - parseFloat(s.borderRightWidth) - a.right), iframe: `${Math.round(a.width)}×${Math.round(a.height)}` };
    });
    res.push({ ancho: w, ...m });
    await ctx.close();
  }
  R.mapa = res;
  log(`\n== Mapa (bandas entre el iframe y el borde de su tarjeta, px: arriba / abajo / izquierda / derecha): ${res.map((r) => `${r.ancho}: ${r.arriba} / ${r.abajo} / ${r.izquierda} / ${r.derecha} (iframe ${r.iframe})`).join(" · ")}`);
}

await browser.close();
fs.writeFileSync(path.join(out, "medidas.json"), JSON.stringify(R, null, 1));
fs.writeFileSync(path.join(out, "medidas.txt"), lineas.join("\n") + "\n");
console.log(lineas.join("\n"));
```

</details>

<details>
<summary><code>estados-rapidos.mjs</code> (23 líneas)</summary>

```js
// Menú móvil abierto (375×740) y visor de la galería abierto con teclado (375 y 1280), a DSF 2.
// Uso: node estados-rapidos.mjs <url> <carpeta-salida>
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
const [url, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ESTATICO = "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}";
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  const p = await ctx.newPage(); await p.goto(url, { waitUntil: "load" }); await p.addStyleTag({ content: ESTATICO });
  await p.locator("header button:visible").first().tap(); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(out, "375-menu.png") }); await ctx.close();
}
for (const [w, h] of [[375, 740], [1280, 800]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, reducedMotion: "reduce", ...(w < 768 ? { isMobile: true, hasTouch: true } : {}) });
  const p = await ctx.newPage(); await p.goto(url, { waitUntil: "load" }); await p.addStyleTag({ content: ESTATICO });
  await p.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await p.focus("#galeria button >> nth=0"); await p.keyboard.press("Enter"); await p.waitForTimeout(600);
  await p.screenshot({ path: path.join(out, `${w}-visor.png`) }); await ctx.close();
}
await browser.close();
```

</details>

<details>
<summary><code>comparar-zonas.mjs</code> (153 líneas)</summary>

```js
// Compara, zona por zona, dos versiones de la web servidas en local (antes y después de un PR).
// Uso: REPO=<repo con node_modules> node comparar-zonas.mjs <urlAntes> <urlDespues> <carpeta-salida>
//        [--anchos 375,1280] [--identicas lista] [--mismo-alto lista] [--solo-cerrar]
// Zonas: cabecera, portada, museo, galeria, resenas, contacto, pie; y los estados menu (solo menos de 768 px),
// visor (el visor de la primera foto abierto con el teclado) y 404.
// Cómo se captura (densidad 1, movimiento reducido, sin animaciones ni transiciones y con el mapa oculto):
//   - la cabecera, con <main> oculto, para que su fondo translúcido no recoja lo que hay debajo;
//   - cada sección y el pie, solos en la página (las demás zonas, con display:none): así su captura no depende de lo que
//     haya encima, porque Chromium rasteriza degradados y capas semitransparentes de forma algo distinta según la
//     posición en la página, y un PR que mueve una zona 8 px no debe dar píxeles distintos en las de debajo;
//   - el visor, con cabecera, <main> y pie ocultos, para que solo cuenten la capa oscura y el visor;
//   - cada zona es una captura del elemento, así que la altura de la zona es la del elemento.
// Resultado de cada zona: «idéntica (0 px)», «N px distintos» o «alto distinto: A → B px».
// --identicas: zonas que deben dar 0 px y el mismo alto. Admite «zona» (todos los anchos), «ancho:zona» y «todas».
//   Si alguna falla, el programa sale con código 1. Si no se indica, solo informa.
// --mismo-alto: zonas que pueden cambiar de aspecto pero no de alto (misma sintaxis). También sale con código 1 si falla.
// --solo-cerrar: el visor, que se abre con el teclado y deja enfocado «Cerrar», solo puede cambiar dentro de la caja de ese
//   botón (ampliada 12 px, por su contorno de foco). Sustituye a --identicas para la zona «visor».
// Cada zona que cambia indica también la caja que ocupan los píxeles distintos (x0–x1, y0–y1).
// Guarda en <carpeta-salida>/<ancho>/: <zona>-antes.png, <zona>-despues.png y, si difieren, <zona>-diferencias.png
// (lo distinto en rojo); y zonas.json con todos los resultados.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const repo = process.env.REPO || process.cwd();
const sharp = require(require.resolve("sharp", { paths: [path.dirname(require.resolve("next/package.json", { paths: [repo] }))] }));

const args = process.argv.slice(2);
const [urlAntes, urlDespues, out] = args;
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 ? args[i + 1] : d; };
const ANCHOS = opt("--anchos", "375,1280").split(",").map(Number);
const IDENTICAS = (opt("--identicas", "") || "").split(",").filter(Boolean);
const MISMO_ALTO = (opt("--mismo-alto", "") || "").split(",").filter(Boolean);
const SOLO_CERRAR = args.includes("--solo-cerrar");
const ALTOS = { 320: 568, 375: 740, 768: 1024, 1280: 800, 1536: 864 };
const ZONAS = [["cabecera", "header"], ["portada", "#inicio"], ["museo", "#sobre-nosotros"], ["galeria", "#galeria"], ["resenas", "#reseñas"], ["contacto", "#contacto"], ["pie", "footer"]];
const ESTATICO = "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important} iframe{visibility:hidden!important}";
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();

const nuevoContexto = (w) => browser.newContext({ viewport: { width: w, height: ALTOS[w] ?? 800 }, deviceScaleFactor: 1, reducedMotion: "reduce", ...(w < 768 ? { isMobile: true, hasTouch: true } : {}) });
const abrir = async (ctx, url) => {
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "load" });
  await p.addStyleTag({ content: ESTATICO });
  await p.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await p.waitForTimeout(500);
  return p;
};
// Aplica un CSS solo mientras se hace la captura
const conEstilo = async (p, css, fn) => { const h = await p.addStyleTag({ content: css }); try { return await fn(); } finally { await h.evaluate((e) => e.remove()); } };

const capturarLado = async (url, w) => {
  const r = {};
  let cerrar = null;
  {
    const ctx = await nuevoContexto(w); const p = await abrir(ctx, url);
    r.cabecera = await conEstilo(p, "main{visibility:hidden!important}", () => p.locator("header").screenshot());
    for (const [n, sel] of ZONAS.slice(1)) {
      const solo = n === "pie" ? "header,main{display:none!important}" : `header,footer,main>section:not(${sel}){display:none!important}`;
      r[n] = await conEstilo(p, solo, () => p.locator(sel).screenshot());
    }
    await ctx.close();
  }
  if (w < 768) { // menú móvil abierto: se captura la cabecera con el menú desplegado
    const ctx = await nuevoContexto(w); const p = await abrir(ctx, url);
    await p.locator("header button:visible").first().tap();
    await p.waitForTimeout(200);
    r.menu = await conEstilo(p, "main{visibility:hidden!important}", () => p.locator("header").screenshot());
    await ctx.close();
  }
  { // visor de la primera foto, abierto con el teclado
    const ctx = await nuevoContexto(w); const p = await abrir(ctx, url);
    await p.focus("#galeria button >> nth=0");
    await p.keyboard.press("Enter");
    await p.waitForSelector('[role="dialog"]');
    await p.waitForFunction(() => [...document.querySelectorAll('[role="dialog"] img')].every((i) => i.complete && i.naturalWidth > 0));
    cerrar = await p.getByRole("dialog").getByRole("button", { name: "Cerrar" }).boundingBox();
    await p.addStyleTag({ content: "header,main,footer{visibility:hidden!important}" });
    await p.waitForTimeout(300);
    r.visor = await p.screenshot();
    await ctx.close();
  }
  { // página 404
    const ctx = await nuevoContexto(w);
    const p = await ctx.newPage();
    await p.goto(new URL("/no-existe", url).href, { waitUntil: "load" });
    await p.addStyleTag({ content: ESTATICO });
    await p.waitForTimeout(300);
    r["404"] = await p.screenshot();
    await ctx.close();
  }
  return { r, cerrar };
};

const comparar = async (a, b, destino, cerrar) => {
  const [ma, mb] = await Promise.all([sharp(a).metadata(), sharp(b).metadata()]);
  fs.writeFileSync(`${destino}-antes.png`, a);
  fs.writeFileSync(`${destino}-despues.png`, b);
  if (ma.width !== mb.width || ma.height !== mb.height) return { estado: "alto distinto", antes: [ma.width, ma.height], despues: [mb.width, mb.height], px: null };
  const [ra, rb] = await Promise.all([a, b].map((f) => sharp(f).ensureAlpha().raw().toBuffer()));
  const mask = Buffer.alloc(ra.length);
  let diff = 0, fuera = 0, x0 = Infinity, x1 = -1, y0 = Infinity, y1 = -1;
  const margen = 12;
  for (let i = 0; i < ra.length; i += 4) {
    const d = ra[i] !== rb[i] || ra[i + 1] !== rb[i + 1] || ra[i + 2] !== rb[i + 2];
    if (d) {
      diff++;
      const x = (i / 4) % ma.width, y = Math.floor(i / 4 / ma.width);
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (!cerrar || x < cerrar.x - margen || x > cerrar.x + cerrar.width + margen || y < cerrar.y - margen || y > cerrar.y + cerrar.height + margen) fuera++;
    }
    mask[i] = d ? 255 : rb[i] * 0.3; mask[i + 1] = d ? 0 : rb[i + 1] * 0.3; mask[i + 2] = d ? 0 : rb[i + 2] * 0.3; mask[i + 3] = 255;
  }
  if (diff) await sharp(mask, { raw: { width: ma.width, height: ma.height, channels: 4 } }).png().toFile(`${destino}-diferencias.png`);
  return { estado: diff ? "distinta" : "idéntica", antes: [ma.width, ma.height], despues: [mb.width, mb.height], px: diff, total: ma.width * ma.height, caja: diff ? [x0, x1, y0, y1] : null, fuera };
};

const en = (lista, w, z) => lista.includes("todas") || lista.includes(z) || lista.includes(`${w}:${z}`);
const R = {};
let fallos = 0;
for (const w of ANCHOS) {
  const carpeta = path.join(out, String(w));
  fs.mkdirSync(carpeta, { recursive: true });
  const [{ r: a }, { r: b, cerrar }] = [await capturarLado(urlAntes, w), await capturarLado(urlDespues, w)];
  R[w] = {};
  console.log(`== Zonas a ${w} px (antes → después)`);
  for (const z of Object.keys(b)) {
    if (!a[z]) continue;
    const soloCerrar = SOLO_CERRAR && z === "visor" && cerrar;
    const c = await comparar(a[z], b[z], path.join(carpeta, z), soloCerrar ? cerrar : null);
    R[w][z] = c;
    const caja = c.caja ? ` · cambia x ${c.caja[0]}–${c.caja[1]}, y ${c.caja[2]}–${c.caja[3]}` : "";
    const txt = c.estado === "idéntica" ? "idéntica (0 px)" : c.estado === "distinta" ? `${c.px} px distintos (${Math.round((c.px / c.total) * 1000) / 10} %) · ${c.antes[0]}×${c.antes[1]}${caja}` : `alto distinto: ${c.antes[1]} → ${c.despues[1]} px (ancho ${c.antes[0]})`;
    const exige = en(IDENTICAS, w, z) && !soloCerrar, exigeAlto = en(MISMO_ALTO, w, z);
    if (soloCerrar) {
      const malCerrar = c.estado === "alto distinto" || c.fuera > 0;
      if (malCerrar) fallos++;
      console.log(`  ${z.padEnd(9)} ${txt}${c.estado === "distinta" ? ` · «Cerrar» x ${Math.round(cerrar.x)}–${Math.round(cerrar.x + cerrar.width)}, y ${Math.round(cerrar.y)}–${Math.round(cerrar.y + cerrar.height)}` : ""}   ${malCerrar ? `← CAMBIA FUERA DE «CERRAR» (${c.fuera} px)` : "(solo cambia «Cerrar»: ok)"}`);
      continue;
    }
    const mal = exige && c.estado !== "idéntica";
    const malAlto = !exige && exigeAlto && c.estado === "alto distinto";
    if (mal || malAlto) fallos++;
    const nota = exige ? (mal ? "   ← DEBÍA SER IDÉNTICA" : "   (exigida: ok)") : exigeAlto ? (malAlto ? "   ← DEBÍA TENER EL MISMO ALTO" : "   (mismo alto: ok)") : "";
    console.log(`  ${z.padEnd(9)} ${txt}${nota}`);
  }
}
await browser.close();
fs.writeFileSync(path.join(out, "zonas.json"), JSON.stringify(R, null, 1));
if (fallos) { console.log(`\n${fallos} zona(s) no cumplen lo exigido (idéntica o mismo alto)`); process.exit(1); }
```

</details>

<details>
<summary><code>comparar-medidas.mjs</code> (110 líneas)</summary>

```js
// Resume en una tabla las medidas de dos ejecuciones de medir.mjs (antes y después).
// Uso: node comparar-medidas.mjs <medidas-antes.json> <medidas-despues.json> [--texto «fragmento»]… [--sec «prefijo»]…
//   --texto: además de la tabla, el contraste de los textos que contienen ese fragmento (375 y 1280 px)
//   --sec: lo mismo para los textos de una zona: prefijo del selector, p. ej. «#galeria», «header» o «#inicio»
//   --portada: la portada en los 14 tamaños de pantalla, antes y después
//   --fotos: la proporción mostrada de cada foto en los anchos medidos por ambos lados (375, 768, 1280 y 1536 px, más 639, 640, 767, 1023 y 1024 si están), antes y después
// Las cifras son las que fija §10 del plan; «tapado» es el h1 por debajo de la cabecera en alguno de los 14 tamaños de pantalla.
import fs from "node:fs";
const argv = process.argv.slice(2);
const [fa, fd] = argv;
const opciones = (nombre) => argv.flatMap((a, i) => (a === nombre ? [argv[i + 1]] : []));
const A = JSON.parse(fs.readFileSync(fa, "utf8"));
const D = JSON.parse(fs.readFileSync(fd, "utf8"));

const n = (x) => (x == null ? "—" : String(x));
const bajoAA = (R, w) => R[`contraste-${w}`].filter((t) => t.falla).length;
const justos = (R, w) => R[`contraste-${w}`].filter((t) => t.justo).length;
const minP5 = (R, w) => Math.min(...R[`contraste-${w}`].map((t) => t.p5 / t.umbral)).toFixed(2);
const gris = (R, w) => Math.min(...R[`contraste-${w}`].filter((t) => /text-muted-foreground/.test(t.sel)).map((t) => t.p5)); // textos secundarios
const tact = (R, lim) => R.tactiles375.filter((x) => x.w < lim || x.h < lim).length;
const foco = (R) => `${R.foco.filter((f) => f.cumple).length} de ${R.foco.length}`;
const anclas = (R, w) => R[`anclas-${w}`].map((s) => parseInt(s.split(": ")[1])).reduce((m, v) => Math.min(m, v), Infinity);
// Línea más larga de los párrafos de varias líneas; las de una sola línea (p. ej. el copyright) se dan aparte
const lineaMax = (R, w) => Math.max(0, ...R[`linea-${w}`].filter((x) => x.lineas > 1).map((x) => x.max));
const lineaUna = (R, w) => Math.max(0, ...R[`linea-${w}`].filter((x) => x.lineas === 1).map((x) => x.max));
const viudas = (R, w) => R[`linea-${w}`].filter((x) => x.lineas > 1 && x.ultima <= 4).length;
const tapado = (R) => R.portada.filter((p) => p.h1BajoCabecera < 0).length;
const fueraPantalla = (R) => R.portada.filter((p) => !p.cabeEnPantalla).length;
const ovf = (R) => Math.max(...R.desbordamiento.map((s) => parseInt(s.split(": ")[1])));
const altos = (R) => R.secciones.map((s) => s.alto).join(" / ");
const fotos = (R, w, f) => (R[`fotos-${w}`].find((x) => x.src.includes(f)) || {}).propMostrada;
// Apartados que pueden faltar en medidas hechas con una versión anterior de medir.mjs
const SECS = [["header", "cabecera"], ["#inicio", "portada"], ["#sobre-nosotros", "museo"], ["#galeria", "galería"], ["#reseñas", "reseñas"], ["#contacto", "contacto"], ["footer", "pie"]];
const peque = (R) => SECS.map(([pre]) => R.textoMenor16Movil.filter((t) => t.sel.startsWith(pre + " ")).length).join(" / ");
const lineaSec = (R, w) => ["sobre-nosotros", "galeria", "reseñas", "contacto", "footer"].map((id) => { const v = R[`linea-${w}`].filter((x) => x.sec === id && x.lineas > 1 && !x.subt).map((x) => x.max); return v.length ? Math.max(...v) : "—"; }).join(" / ");
const subt = (R, w) => { const v = (R[`linea-${w}`] || []).filter((x) => x.subt); if (!v.length || v.some((x) => x.subt === undefined)) return "—"; const n = v.filter((x) => x.lineas > 1 && x.ultima <= 4).length; return `${Math.max(...v.map((x) => x.max))} (${n === 1 ? "1 suelta" : n + " sueltas"})`; };
const visor = (R, w) => { const v = R[`visor-${w}`]; return v ? `${v.filter((t) => t.falla).length} de ${v.length}, peor ${Math.min(...v.map((t) => t.p5 / t.umbral)).toFixed(2)}` : "—"; };
const estrellas = (R) => (R.estrellas ? (R.estrellas.length ? `${Math.min(...R.estrellas.map((e) => e.ratio))}:1` : "no hay") : "—");
const pies = (R) => (R.resenasPies ? R.resenasPies.filter((r) => r.ancho > 375).map((r) => (r.filas.length ? Math.max(...r.filas.map((f) => f.difPie)) : 0)).join(" / ") + " px" : "—");
const menuMovil = (R) => (R.menuMovil ? [...new Set(R.menuMovil.map((e) => e.h))].join(" / ") + " px" : "—");
const mapa = (R) => (R.mapa ? R.mapa.map((m) => (m.iframe ? `${m.arriba} / ${m.abajo} / ${Math.round((m.izquierda + m.derecha) * 10) / 10}` : "—")).join(" y ") + " px" : "—");
const horario = (R) => (R.horario ? R.horario.map((r) => `${r.ancho}:${r.unaSolaAlineacion ? "una" : r.horasAlineadas ? "horas" : "no"}`).join(" ") : "—");

const filas = [
  ["Textos bajo el contraste AA (375 / 1280)", (R) => `${bajoAA(R, 375)} / ${bajoAA(R, 1280)}`],
  ["Textos con contraste justo (375 / 1280)", (R) => `${justos(R, 375)} / ${justos(R, 1280)}`],
  ["Peor contraste frente a su umbral, p5/umbral (375 / 1280)", (R) => `${minP5(R, 375)} / ${minP5(R, 1280)}`],
  ["Textos secundarios (text-muted-foreground): peor contraste p5 (375 / 1280)", (R) => `${gris(R, 375)} / ${gris(R, 1280)}`],
  ["Textos de menos de 16 px a 375", (R) => n(R.textoMenor16Movil.length)],
  ["Zonas táctiles a 375: <24 px / <44 px, del total", (R) => `${tact(R, 24)} / ${tact(R, 44)} de ${R.tactiles375.length}`],
  ["Paradas de foco que cumplen (1280)", foco],
  ["Espacio al saltar a una sección, mínimo (375 / 1280)", (R) => `${anclas(R, 375)} / ${anclas(R, 1280)} px`],
  ["Línea más larga de párrafo multilínea (375 / 1280 / 1536)", (R) => `${lineaMax(R, 375)} / ${lineaMax(R, 1280)} / ${lineaMax(R, 1536)}`],
  ["Párrafos de una sola línea, la más larga (1536)", (R) => n(lineaUna(R, 1536))],
  ["Palabras sueltas en la última línea (375 / 1280 / 1536)", (R) => `${viudas(R, 375)} / ${viudas(R, 1280)} / ${viudas(R, 1536)}`],
  ["Portada: h1 tapado por la cabecera (de 14 tamaños)", (R) => n(tapado(R))],
  ["Portada: botones fuera de la primera pantalla (de 14)", (R) => n(fueraPantalla(R))],
  ["Desbordamiento horizontal, máximo (320–1536)", (R) => `${ovf(R)} px`],
  ["Alto de la cabecera, mínimo / máximo de los 14 tamaños (px)", (R) => `${Math.min(...R.portada.map((p) => p.cabecera))} / ${Math.max(...R.portada.map((p) => p.cabecera))}`],
  ["Menú móvil abierto: alto de los enlaces (375)", menuMovil],
  ["Mapa: bandas entre el iframe y su tarjeta, arriba / abajo / lados (375 y 1280)", mapa],
  ["Alto de las secciones a 1280 (inicio / museo / galería / reseñas / contacto / pie)", altos],
  ["Textos de menos de 16 px a 375 por zona (cabecera / portada / museo / galería / reseñas / contacto / pie)", peque],
  ["Línea más larga por zona, sin subtítulos, a 1280 (museo / galería / reseñas / contacto / pie)", (R) => lineaSec(R, 1280)],
  ["Línea más larga por zona, sin subtítulos, a 1536 (museo / galería / reseñas / contacto / pie)", (R) => lineaSec(R, 1536)],
  ["Subtítulos de sección: línea más larga a 1280 y a 1536", (R) => `${subt(R, 1280)} y ${subt(R, 1536)}`],
  ["Visor: textos bajo el contraste AA a 375 y a 1280 (p5/umbral del peor)", (R) => `${visor(R, 375)}; ${visor(R, 1280)}`],
  ["Estrellas de valoración: peor contraste con su fondo (se pide 3:1)", estrellas],
  ["Reseñas: diferencia entre los pies de una misma fila (768 / 1280 / 1536)", pies],
  ["Horario: alineación según el ancho (una = todo en una columna, horas = horas alineadas)", horario],
  ["Interior: proporción mostrada (375 / 1280 / 1536)", (R) => `${fotos(R, 375, "interior")} / ${fotos(R, 1280, "interior")} / ${fotos(R, 1536, "interior")}`],
  ["Máquinas de coser (galería): proporción (375 / 1280 / 1536)", (R) => `${fotos(R, 375, "maquinas")} / ${fotos(R, 1280, "maquinas")} / ${fotos(R, 1536, "maquinas")}`],
];
const w1 = Math.max(...filas.map((f) => f[0].length));
const w2 = Math.max(5, ...filas.map((f) => String(f[1](A)).length)) + 2;
console.log(`${"Medida".padEnd(w1)}  ${"antes".padEnd(w2)}después`);
for (const [t, f] of filas) console.log(`${t.padEnd(w1)}  ${String(f(A)).padEnd(w2)}${f(D)}`);

// Detalle de contraste de los textos pedidos con --texto y --sec
const pedidos = [...opciones("--texto").map((x) => ["texto", x, (t) => t.texto.includes(x)]), ...opciones("--sec").map((x) => ["zona", x, (t) => t.sel.startsWith(x + " ")])];
for (const [tipo, x, pred] of pedidos) {
  console.log(`\nContraste de los textos de ${tipo === "texto" ? "«" + x + "»" : "la zona " + x} (p5 frente a su umbral):`);
  for (const w of [375, 1280]) {
    for (const d of D[`contraste-${w}`].filter(pred)) {
      // el mismo texto puede repetirse (p. ej. «Galería» en el menú y en el título): se empareja por orden de aparición
      const k = D[`contraste-${w}`].filter((t) => t.texto === d.texto).indexOf(d);
      const a = A[`contraste-${w}`].filter((t) => t.texto === d.texto)[k];
      const f = (t) => (t ? `${t.size}px p5 ${t.p5} (umbral ${t.umbral})${t.falla ? " FALLA" : ""}` : "—");
      console.log(`  ${String(w).padStart(4)} px «${d.texto.slice(0, 44)}»: antes ${f(a)} → después ${f(d)}`);
    }
  }
}

// Portada en los 14 tamaños de pantalla (--portada)
if (argv.includes("--portada")) {
  console.log("\nPortada en los 14 tamaños (antes → después): holgura del h1 bajo la cabecera · alto de la portada · borde inferior de los botones");
  A.portada.forEach((a, i) => {
    const d = D.portada[i];
    console.log(`  ${a.vp.padEnd(8)} h1 ${String(a.h1BajoCabecera).padStart(4)} → ${String(d.h1BajoCabecera).padStart(4)} · portada ${String(a.portadaAlto).padStart(4)} → ${String(d.portadaAlto).padStart(4)} · botones ${String(a.botonesAbajo).padStart(4)} → ${String(d.botonesAbajo).padStart(4)} (${d.cabeEnPantalla ? "caben en la pantalla" : "debajo de la primera pantalla"})`);
  });
}

// Proporción mostrada de cada foto en cuatro anchos (--fotos)
if (argv.includes("--fotos")) {
  const anchosFotos = Object.keys(D).filter((k) => /^fotos-\d+$/.test(k) && A[k]).map((k) => +k.slice(6)).sort((a, b) => a - b);
  console.log(`\nFotos: proporción mostrada a ${anchosFotos.join(" / ")} px (antes → después; la natural, entre paréntesis)`);
  const g = (R, w, src) => ((R[`fotos-${w}`] || []).find((x) => x.src === src) || {}).propMostrada ?? "—";
  const fila = (R, src) => anchosFotos.map((w) => g(R, w, src)).join(" / ");
  for (const f of D["fotos-375"]) console.log(`  ${f.src.replace("/foto-", "").replace(".webp", "").padEnd(22)} ${fila(A, f.src).padEnd(30)} → ${fila(D, f.src).padEnd(30)} (${f.propNatural})`);
}
```

</details>

<details>
<summary><code>diseno.sh</code> (74 líneas)</summary>

```bash
#!/usr/bin/env bash
# Verificación visual de un PR del plan de diseño: zonas píxel a píxel, medidas de diseño y capturas, antes y después.
# Uso: diseno.sh <dir-antes> <dir-despues> <etiqueta> [--anchos 375,1280] [--identicas lista] [--mismo-alto lista] [--solo-cerrar] [--sin-capturas]
#   <dir-antes>    copia del repo en la rama anterior (git worktree), ya compilada (verificar.sh lo hace)
#   <dir-despues>  repo en la rama del PR, ya compilado
#   --anchos       anchos de la comparación por zonas (por defecto 375,1280; en PR-09, 375,768,1280)
#   --identicas    zonas que deben dar 0 px (ver comparar-zonas.mjs); si alguna falla, el script sale con código 1
#   --mismo-alto   zonas que pueden cambiar de aspecto pero no de alto (misma sintaxis y mismo código de salida)
#   --solo-cerrar  el visor solo puede cambiar dentro del botón «Cerrar» (queda enfocado al abrirlo con el teclado)
#   --sin-capturas no genera las capturas a densidad 2 (capturar.mjs y estados-rapidos.mjs)
# Requiere las variables TOOLS (scripts del anexo + node_modules) y OUT (carpeta de resultados).
# Arranca los servidores en 4312 (antes) y 4313 (después) y los para al terminar.
set -u
ANTES=$1; DESPUES=$2; TAG=$3; shift 3
ANCHOS=375,1280; IDENT=""; ALTO=""; CERRAR=0; CAPT=1
while [ $# -gt 0 ]; do
  case $1 in
    --anchos) ANCHOS=$2; shift 2 ;;
    --identicas) IDENT=$2; shift 2 ;;
    --mismo-alto) ALTO=$2; shift 2 ;;
    --solo-cerrar) CERRAR=1; shift ;;
    --sin-capturas) CAPT=0; shift ;;
    *) echo "Opción desconocida: $1"; exit 1 ;;
  esac
done
TOOLS=${TOOLS:?define TOOLS}; OUT=${OUT:?define OUT}
R=$OUT/$TAG; mkdir -p "$R"
PIDS=$OUT/servidores-diseno.pid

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
parar
trap parar EXIT
for d in "$ANTES" "$DESPUES"; do [ -d "$d/.next" ] || { echo "$d no está compilado (ejecuta antes verificar.sh)"; exit 1; }; done
arrancar "$ANTES" 4312 "$R/servidor-antes.log"
arrancar "$DESPUES" 4313 "$R/servidor-despues.log"
for p in 4312 4313; do
  for i in $(seq 1 40); do curl -s -o /dev/null --noproxy '*' "http://localhost:$p/" && break; sleep 0.5; done
  curl -s -o /dev/null --noproxy '*' "http://localhost:$p/" || { echo "El servidor del puerto $p no arranca: mira $R/servidor-*.log"; exit 1; }
done

echo "== Comparación por zonas"
ext=(); [ -n "$IDENT" ] && ext+=(--identicas "$IDENT"); [ -n "$ALTO" ] && ext+=(--mismo-alto "$ALTO"); [ $CERRAR = 1 ] && ext+=(--solo-cerrar)
REPO="$DESPUES" node "$TOOLS/comparar-zonas.mjs" http://localhost:4312/ http://localhost:4313/ "$R/zonas" --anchos "$ANCHOS" "${ext[@]}" 2> "$R/zonas.err"
ZONAS=$?

echo "== Medidas de diseño"
for lado in antes despues; do
  d=$ANTES; p=4312; [ $lado = despues ] && { d=$DESPUES; p=4313; }
  REPO="$d" node "$TOOLS/medir.mjs" "http://localhost:$p/" "$R/medidas-$lado" > "$R/medidas-$lado.txt" 2> "$R/medidas-$lado.err" || { echo "  medir.mjs ($lado) FALLÓ: mira $R/medidas-$lado.err"; exit 1; }
done
node "$TOOLS/comparar-medidas.mjs" "$R/medidas-antes/medidas.json" "$R/medidas-despues/medidas.json" | sed 's/^/  /'

if [ $CAPT = 1 ]; then
  echo "== Capturas (densidad 2) en $R/capturas"
  for lado in antes despues; do
    d=$ANTES; p=4312; [ $lado = despues ] && { d=$DESPUES; p=4313; }
    REPO="$d" node "$TOOLS/capturar.mjs" "http://localhost:$p/" "$R/capturas/$lado" --dsf 2 --anchos 375,1280 --sin-estados --mapa-simulado > /dev/null 2>> "$R/capturas.err"
    REPO="$d" node "$TOOLS/estados-rapidos.mjs" "http://localhost:$p/" "$R/capturas/$lado/estados" >> /dev/null 2>> "$R/capturas.err"
  done
  ls "$R/capturas/despues" | head -30 | tr '\n' ' '; echo
fi
echo "== Resultados en $R"
exit $ZONAS
```

</details>

<details>
<summary><code>lighthouse-mediana.sh</code> (49 líneas)</summary>

```bash
#!/usr/bin/env bash
# Lighthouse en móvil y escritorio, varias pasadas por lado, y la mediana de cada medida.
# Uso: lighthouse-mediana.sh <dir-antes> <dir-despues> <prefijo-salida> [pasadas]   (por defecto, 3)
#   <dir-antes>, <dir-despues>  copias del repositorio ya compiladas (verificar.sh deja el .next hecho)
# Las pasadas se alternan (antes, después, antes, …) para que una variación del equipo afecte a los dos lados por igual.
# Arranca los servidores en 4316 (antes) y 4317 (después) y los para al terminar.
# Requiere TOOLS (con lighthouse y playwright instalados) y OUT (carpeta de resultados).
set -u
ANTES=$1; DESPUES=$2; PRE=$3; N=${4:-3}
TOOLS=${TOOLS:?define TOOLS}; OUT=${OUT:?define OUT}
PIDS=$OUT/servidores-lh.pid
export CHROME_PATH=$(cd "$TOOLS" && node -e 'console.log(require("playwright").chromium.executablePath())')

parar() { # para solo los servidores que arrancó este script (y sus procesos hijo)
  [ -f "$PIDS" ] || return 0
  while read -r p; do pkill -P "$p" 2>/dev/null; kill "$p" 2>/dev/null; done < "$PIDS"
  rm -f "$PIDS"
}
arrancar() { # <dir> <puerto>
  if curl -s -o /dev/null --noproxy '*' "http://localhost:$2/"; then
    echo "El puerto $2 ya está en uso. Para ese servidor (solo si lo arrancaste tú) y repite."; exit 1
  fi
  ( cd "$1" && NEXT_TELEMETRY_DISABLED=1 exec node node_modules/next/dist/bin/next start -p "$2" ) > "$PRE-servidor-$2.log" 2>&1 < /dev/null &
  echo $! >> "$PIDS"
}
mkdir -p "$(dirname "$PRE")"
parar
trap parar EXIT
for d in "$ANTES" "$DESPUES"; do [ -d "$d/.next" ] || { echo "$d no está compilado (ejecuta antes verificar.sh)"; exit 1; }; done
arrancar "$ANTES" 4316
arrancar "$DESPUES" 4317
for p in 4316 4317; do
  for i in $(seq 1 40); do curl -s -o /dev/null --noproxy '*' "http://localhost:$p/" && break; sleep 0.5; done
  curl -s -o /dev/null --noproxy '*' "http://localhost:$p/" || { echo "El servidor del puerto $p no arranca: mira $PRE-servidor-$p.log"; exit 1; }
done

for i in $(seq 1 "$N"); do
  for lado in antes despues; do
    url=http://localhost:4316/; [ $lado = despues ] && url=http://localhost:4317/
    for modo in movil escritorio; do
      extra=(); [ $modo = escritorio ] && extra=(--preset=desktop)
      node "$TOOLS/node_modules/lighthouse/cli/index.js" "$url" --quiet "${extra[@]}" \
        --chrome-flags="--headless=new --no-sandbox" \
        --only-categories=performance,accessibility,best-practices,seo \
        --output=json --output-path="$PRE-$lado-$modo-$i.json" > /dev/null 2>&1 || echo "  FALLÓ Lighthouse: $lado, $modo, pasada $i"
    done
  done
done
node "$TOOLS/lighthouse-mediana.mjs" "$PRE" "$N"
```

</details>

<details>
<summary><code>lighthouse-mediana.mjs</code> (47 líneas)</summary>

```js
// Resume las pasadas de Lighthouse de lighthouse-mediana.sh: mediana de cada medida, antes y después.
// Uso: lighthouse-mediana.mjs <prefijo> <pasadas>
// Sale con código 1 si alguna puntuación baja respecto a «antes» o si el CLS no es 0 en alguna pasada.
import fs from "node:fs";

const [pre, n] = [process.argv[2], Number(process.argv[3] || 3)];
const mediana = (a) => {
  const s = [...a].sort((x, y) => x - y);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const MEDIDAS = [
  ["rendimiento", (r) => Math.round(r.categories.performance.score * 100), "punt"],
  ["accesibilidad", (r) => Math.round(r.categories.accessibility.score * 100), "punt"],
  ["buenas prácticas", (r) => Math.round(r.categories["best-practices"].score * 100), "punt"],
  ["SEO", (r) => Math.round(r.categories.seo.score * 100), "punt"],
  ["LCP (s)", (r) => r.audits["largest-contentful-paint"].numericValue / 1000, "dato1"],
  ["CLS", (r) => r.audits["cumulative-layout-shift"].numericValue, "cls"],
  ["TBT (ms)", (r) => r.audits["total-blocking-time"].numericValue, "dato0"],
  ["peso (KiB)", (r) => r.audits["total-byte-weight"].numericValue / 1024, "dato0"],
];
const fmt = (v, t) => (t === "cls" ? v.toFixed(3) : t === "dato1" ? v.toFixed(1) : String(Math.round(v)));
let fallos = 0;
console.log(`Lighthouse: mediana de ${n} pasadas por lado (entre paréntesis, cada pasada)`);
for (const modo of ["movil", "escritorio"]) {
  console.log(`  ${modo === "movil" ? "Móvil" : "Escritorio"}`.padEnd(24) + "antes".padEnd(26) + "después");
  const datos = {};
  for (const lado of ["antes", "despues"]) {
    datos[lado] = [];
    for (let i = 1; i <= n; i++) {
      const f = `${pre}-${lado}-${modo}-${i}.json`;
      if (fs.existsSync(f)) datos[lado].push(JSON.parse(fs.readFileSync(f, "utf8")));
    }
  }
  for (const [nombre, f, tipo] of MEDIDAS) {
    const v = {};
    for (const lado of ["antes", "despues"]) v[lado] = datos[lado].map(f);
    if (!v.antes.length || !v.despues.length) { console.log(`    ${nombre.padEnd(18)}faltan pasadas`); fallos++; continue; }
    const ma = mediana(v.antes), md = mediana(v.despues);
    const lista = (a) => `${fmt(mediana(a), tipo)} (${a.map((x) => fmt(x, tipo)).join(" ")})`;
    let marca = "";
    if (tipo === "punt" && md < ma) { marca = "  ← BAJA"; fallos++; }
    if (tipo === "cls" && v.despues.some((x) => x >= 0.0005)) { marca = "  ← CLS distinto de 0"; fallos++; }
    console.log(`    ${nombre.padEnd(18)}${lista(v.antes).padEnd(26)}${lista(v.despues)}${marca}`);
  }
}
console.log(fallos ? `RESULTADO: ${fallos} medida(s) peor(es) que antes: parar y preguntar al propietario` : "RESULTADO: ninguna puntuación baja y el CLS es 0");
process.exit(fallos ? 1 : 0);
```

</details>

<details>
<summary><code>opslib.py</code> (111 líneas)</summary>

```python
"""Operaciones de un PR (escribir, sustituir, terminal): aplicarlas, pasarlas a Markdown y leerlas del Markdown.

El plan se genera con render_md() a partir de las mismas operaciones que se prueban, y aplicar-plan.py las vuelve a
leer del Markdown con parse_md() para comprobar que el texto del plan, y no otra cosa, produce el árbol probado.
"""
import os
import re
import subprocess

FENCE = "`" * 3
LANG = {".tsx": "tsx", ".ts": "ts", ".css": "css", ".md": "md", ".mjs": "js", ".json": "json", ".sh": "bash"}


def W(path, content):
    """Archivo completo."""
    if not content.endswith("\n"):
        content += "\n"
    return ("write", path, content)


def R(path, old, new, count=1):
    """Sustituir un texto que aparece exactamente `count` veces (se sustituyen todas)."""
    return ("replace", path, old, new, count)


def SH(cmd, desc=""):
    """Comandos de terminal (se ejecutan en la raíz del repositorio)."""
    return ("sh", cmd.strip("\n"), desc)


def lang_of(path):
    return LANG.get(os.path.splitext(path)[1], "")


def apply_ops(repo, ops, log=print):
    for op in ops:
        if op[0] == "write":
            _, path, content = op
            full = os.path.join(repo, path)
            os.makedirs(os.path.dirname(full), exist_ok=True)
            with open(full, "w", encoding="utf-8") as f:
                f.write(content)
        elif op[0] == "replace":
            _, path, old, new, count = op
            full = os.path.join(repo, path)
            with open(full, encoding="utf-8") as f:
                s = f.read()
            n = s.count(old)
            if n != count:
                raise SystemExit(f"NO COINCIDE: {path}: el texto aparece {n} veces y deberían ser {count}:\n{old[:200]}")
            s = s.replace(old, new)
            with open(full, "w", encoding="utf-8") as f:
                f.write(s)
        elif op[0] == "sh":
            r = subprocess.run(["bash", "-eu", "-o", "pipefail", "-c", op[1]], cwd=repo, capture_output=True, text=True)
            if r.returncode:
                raise SystemExit(f"FALLA el comando (exit {r.returncode}):\n{op[1]}\n{r.stdout}{r.stderr}")
            if r.stdout.strip():
                log(r.stdout.rstrip())
        else:
            raise SystemExit(f"operación desconocida: {op[0]}")


def _fence(lang, text):
    return f"{FENCE}{lang}\n{text}\n{FENCE}"


def render_md(ops):
    out = []
    for i, op in enumerate(ops, 1):
        if op[0] == "write":
            _, path, content = op
            out.append(f"**Paso {i} · `{path}` — contenido completo**\n\n{_fence(lang_of(path), content.rstrip(chr(10)))}")
        elif op[0] == "replace":
            _, path, old, new, count = op
            cuantas = "exactamente 1 vez" if count == 1 else f"exactamente {count} veces; se sustituyen todas"
            lg = lang_of(path)
            out.append(f"**Paso {i} · `{path}` — sustituir**\n\nBuscar ({cuantas}):\n\n{_fence(lg, old)}\n\nPoner:\n\n{_fence(lg, new)}")
        elif op[0] == "sh":
            _, cmd, desc = op
            tit = f"**Paso {i} · terminal — {desc}**" if desc else f"**Paso {i} · terminal**"
            out.append(f"{tit}\n\n{_fence('bash', cmd)}")
    return "\n\n".join(out)


_HEAD = re.compile(r"^\*\*Paso (\d+) · (?:`([^`]+)` — (contenido completo|sustituir)|terminal(?: — (.*?))?)\*\*$", re.M)
_BLOCK = re.compile(r"^" + FENCE + r"[a-z]*\n(.*?)\n" + FENCE + r"$", re.M | re.S)
_BUSCAR = re.compile(r"^Buscar \((exactamente 1 vez|exactamente (\d+) veces; se sustituyen todas)\):$", re.M)


def parse_md(text):
    """Lee las operaciones de un trozo de Markdown generado por render_md()."""
    ops = []
    heads = list(_HEAD.finditer(text))
    for k, h in enumerate(heads):
        fin = heads[k + 1].start() if k + 1 < len(heads) else len(text)
        cuerpo = text[h.end():fin]
        bloques = [m.group(1) for m in _BLOCK.finditer(cuerpo)]
        if h.group(3) == "contenido completo":
            assert len(bloques) >= 1, f"paso {h.group(1)}: falta el bloque de código"
            ops.append(W(h.group(2), bloques[0]))
        elif h.group(3) == "sustituir":
            assert len(bloques) >= 2, f"paso {h.group(1)}: faltan los bloques Buscar y Poner"
            b = _BUSCAR.search(cuerpo)
            assert b, f"paso {h.group(1)}: falta la línea «Buscar (…)»"
            ops.append(R(h.group(2), bloques[0], bloques[1], 1 if b.group(2) is None else int(b.group(2))))
        else:
            assert len(bloques) >= 1, f"paso {h.group(1)}: falta el bloque de terminal"
            ops.append(SH(bloques[0], h.group(4) or ""))
        assert int(h.group(1)) == k + 1, f"los pasos no están numerados correlativamente (paso {h.group(1)} en la posición {k + 1})"
    return ops
```

</details>

<details>
<summary><code>aplicar-plan.py</code> (24 líneas)</summary>

```python
#!/usr/bin/env python3
"""Aplica los pasos de uno o varios PRs leyéndolos del propio texto del plan (sin commits).
Uso: aplicar-plan.py <plan.md> <repo> [<n> ...]      (sin números, PR-01 a PR-14, en orden)
Para cada PR busca «### PR-NN» y, dentro, lo que hay entre «**Pasos:**» y «**Zonas que cambian». Si un texto que
hay que sustituir no aparece exactamente las veces indicadas, se detiene con «NO COINCIDE»; si un comando falla, con
«FALLA el comando». Los pasos anteriores quedan aplicados."""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from opslib import apply_ops, parse_md

plan = open(sys.argv[1], encoding="utf-8").read()
repo = os.path.abspath(sys.argv[2])
numeros = [int(x) for x in sys.argv[3:]] or list(range(1, 15))
for n in numeros:
    m = re.search(rf"^### PR-{n:02d} · .*?^\*\*Pasos:\*\*\n(.*?)^\*\*Zonas que cambian", plan, re.M | re.S)
    if not m:
        raise SystemExit(f"PR-{n:02d}: no encuentro «Pasos» en el plan")
    ops = parse_md(m.group(1))
    print(f"PR-{n:02d}: {len(ops)} pasos")
    apply_ops(repo, ops, log=lambda s: print("   " + s.replace("\n", "\n   ")))
print("ok")
```

</details>

### 12.3 Lighthouse con mediana

`lighthouse-mediana.sh` compara Lighthouse (móvil y escritorio, con rendimiento, accesibilidad, buenas prácticas y SEO) entre dos copias ya compiladas. En cada pasada ejecuta Lighthouse en «antes» y en «después», y en cada lado en móvil y en escritorio; las pasadas alternan los lados, para que una variación del equipo afecte a los dos por igual. Al final, `lighthouse-mediana.mjs` resume la mediana de cada medida.

```bash
bash "$TOOLS/lighthouse-mediana.sh" "$S/base-1811507" "$REPO" "$OUT/lh/final" 3 2>&1 | tee "$OUT/lh-final.log"
```

- Los argumentos son la copia «antes», la copia «después» (las dos con el `.next` hecho: `verificar.sh` lo deja), el prefijo de los archivos de salida y el número de pasadas (3 si se omite).
- Arranca sus propios servidores en el 4316 («antes») y el 4317 («después») y los para al terminar, también si falla. Si un puerto está ocupado, se detiene sin tocar nada: se para solo el servidor que haya arrancado quien lo ejecuta y se repite (§0, regla 10).
- Deja un JSON por pasada, lado y modo (`$OUT/lh/final-antes-movil-1.json`, y así los demás).
- Termina con «RESULTADO: ninguna puntuación baja y el CLS es 0» (código 0), o con «RESULTADO: N medida(s) peor(es) que antes: parar y preguntar al propietario» (código 1) si la mediana de alguna de las cuatro puntuaciones es menor que la de «antes» o si el CLS de alguna pasada «después» no es 0. Es el criterio de §10: ninguna puntuación por debajo de la de `1811507` y, si alguna baja, parar y preguntar (§0, regla 1).
- LCP, TBT y peso salen en la tabla para compararlos, pero no deciden el resultado.

Salida de la prueba de este plan, `1811507` frente a la copia final (entre paréntesis, cada pasada):

```
Lighthouse: mediana de 3 pasadas por lado (entre paréntesis, cada pasada)
  Móvil                 antes                     después
    rendimiento       86 (86 86 86)             88 (88 88 88)
    accesibilidad     100 (100 100 100)         100 (100 100 100)
    buenas prácticas  100 (100 100 100)         100 (100 100 100)
    SEO               100 (100 100 100)         100 (100 100 100)
    LCP (s)           4.1 (4.1 4.1 4.1)         3.9 (3.9 3.9 3.9)
    CLS               0.000 (0.000 0.000 0.000) 0.000 (0.000 0.000 0.000)
    TBT (ms)          83 (121 67 83)            67 (86 61 67)
    peso (KiB)        856 (856 856 856)         819 (819 819 819)
  Escritorio            antes                     después
    rendimiento       99 (99 99 99)             99 (99 99 99)
    accesibilidad     100 (100 100 100)         100 (100 100 100)
    buenas prácticas  100 (100 100 100)         100 (100 100 100)
    SEO               100 (100 100 100)         100 (100 100 100)
    LCP (s)           0.9 (0.9 0.9 0.9)         0.8 (0.8 0.8 0.8)
    CLS               0.000 (0.000 0.000 0.000) 0.000 (0.000 0.000 0.000)
    TBT (ms)          6 (0 6 6)                 0 (0 0 10)
    peso (KiB)        1183 (1183 1183 1183)     1146 (1146 1146 1146)
RESULTADO: ninguna puntuación baja y el CLS es 0
```

En esta prueba, las puntuaciones no variaron entre pasadas; solo se movió el TBT (en móvil, de 61 a 121 ms). Otro equipo dará otras cifras absolutas: lo que cuenta es la comparación de «antes» y «después» en la misma ejecución. Lo que se compara es la mediana de las 3 pasadas; si alguna puntuación baja, se para y se pregunta (§0, regla 1).

## 13. Resultados de la ejecución

*Se rellena al ejecutar el plan, en PR-15. Sin copiar el teléfono (§0, regla 5).*

### 13.1 Ramas y commits

| PR | Rama | Commit | Archivos | Notas |
|---|---|---|---|---|
| 00 | `design/00-plan` | 5bdb945 | 1 archivo | Este plan |
| 01 | `design/01-paleta` | d5c588f | 5 archivos | Con solo este PR, el foco baja a 0 de 18 (estado intermedio, §7, PR-01) |
| 02 | `design/02-foco` | 7ae5cca | 6 archivos | Se aplicó justo después de PR-01 |
| 03 | `design/03-titulos` | eee89ca | 13 archivos | Borra los 2 archivos de Playfair Display |
| 04 | `design/04-botones` | 866979c | 4 archivos | Estado intermedio: los textos bajo el contraste AA pasan de 6 y 6 a 7 y 7 hasta PR-07 (§7, PR-04) |
| 05 | `design/05-ancho-ritmo` | ca5d280 | 5 archivos | Estado intermedio: el espacio al saltar a una sección baja a -13 / 19 px hasta PR-06 (§7, PR-05) |
| 06 | `design/06-cabecera` | f438a7f | 2 archivos | Se aplicó justo después de PR-05 |
| 07 | `design/07-portada` | eb8c42b | 1 archivo | Corrige los dos textos de la portada que PR-04 dejó bajo el umbral |
| 08 | `design/08-museo` | e2fed84 | 1 archivo | |
| 09 | `design/09-galeria` | c7d135b | 1 archivo | También se comparó a 768 px |
| 10 | `design/10-resenas` | 9c558c0 | 1 archivo | |
| 11 | `design/11-contacto` | 52c1bb0 | 1 archivo | |
| 12 | `design/12-pie` | c78ffd0 | 1 archivo | |
| 13 | `design/13-como-llegar` | 7bbb75f | 1 archivo | |
| 14 | `design/14-icono-mision` | f4634aa | 1 archivo | |
| 15 | `design/15-resultados` | este commit | 1 archivo | Esta sección |

### 13.2 Cifras finales

| Medida | Antes (`1811507`) | Esperado | Obtenido |
|---|---|---|---|
| Build, `pnpm lint` y `pnpm typecheck` | Correctos | Correctos, 0 problemas | Correctos, sin avisos; 4 de 4 rutas estáticas |
| axe (5 escenarios) | 0 | 0 | 0 / 0 / 0 / 0 / 0 |
| Textos por debajo del contraste AA (375 / 1280) | 7 / 8 | 0 / 0 | 0 / 0 |
| Textos con contraste justo (375 / 1280) | 33 / 33 | 0 / 0 | 0 / 0 |
| Gráficos por debajo de 3:1 | Estrellas a 1,91:1 | 0 | 0 (las estrellas, a 3,64:1) |
| Textos de menos de 16 px a 375 | 22 | 0 | 0 |
| Zonas táctiles de menos de 24 / de menos de 44 px a 375 | 6 / 14 | 0 / 0 | 0 / 0 (de 21) |
| Paradas de foco que cumplen | 2 de 18 | 19 de 19 | 19 de 19 |
| Espacio al saltar a una sección (375 / 1280) | 3 / 3 px | 63 / 95 px | 63 / 95 px |
| Línea más larga de párrafo a 1536 | 108 | ≤ 75 | 68 (sin contar la línea del copyright, §10) |
| Palabras sueltas en subtítulos (1280 / 1536) | 1 / 1 | 0 / 0 | 0 / 0 |
| Portada: h1 tapado (14 tamaños de pantalla) | 5 de 14 | 0 | 0 de 14 |
| Animaciones continuas | 2 | 0 | 0 |
| `h1` / desbordamiento / `ocultos` | 1 / 0 / 0 | 1 / 0 / 0 | 1 / 0 / 0 |
| CLS móvil / escritorio | | 0 / 0 | 0,000 / 0,000 (en las 3 pasadas de cada lado) |
| Lighthouse móvil (mediana de 3: rendimiento / accesibilidad / buenas prácticas / SEO) | | Ninguna por debajo | 88 / 100 / 100 / 100 (antes, en la misma ejecución: 86 / 100 / 100 / 100) |
| Lighthouse escritorio (mediana de 3) | | Ninguna por debajo | 99 / 100 / 100 / 100 (antes: 99 / 100 / 100 / 100) |
| Peso al cargar, móvil / escritorio | 805 / 1131 KiB | ≤ 805 / ≤ 1131 KiB | 768 / 1094 KiB |
| Fuentes al cargar | 66 KiB, 2 archivos | 28 KiB, 1 archivo | 28 KiB, 1 archivo |
| Altura de la página (375 / 1280) | 9419 / 5187 px | La que dé la copia final | 9483 / 6001 px |
| Texto visible | — | Igual, salvo «Cómo llegar» | Igual; solo se añade «Cómo llegar» |
| Píxeles distintos en las zonas que no debían cambiar | — | 0 en todos los PRs | 0 en los 14 PRs («zonas exigidas de los 14 PRs: ok») |
| Archivos intocables (§9.2) | — | Sin cambios | Sin cambios (las dos órdenes, vacías) |
| Teléfono en Markdown y en commits | — | Ninguno (vacío y `0`) | Ninguno (vacío y `0`) |

### 13.3 Desviaciones respecto al plan

Todas las cifras de §13.2 son las esperadas. Lo único que no coincidió con lo que escribe el plan:

- **Peso de los PRs, hasta 1 KiB más de lo escrito.** En los 14 PRs alguna cifra de peso sale 1 KiB por encima de la de su «Resultado medido», y ninguna más que eso. PR-01 y PR-02 miden 806 / 1132 KiB en lugar de 805 / 1131, y de PR-03 a PR-08 el «después» mide 768 / 1094 en lugar de 767 / 1093. De PR-09 a PR-14 el móvil sigue 1 KiB por encima (768 en lugar de 767), pero el de escritorio coincide con el plan (1094), salvo el «antes» de PR-09 (1094 en lugar de 1093). Queda dentro de la tolerancia de 2 KiB de §7.1.
  - **Causa:** en la ejecución real, el documento del plan está en el árbol (viene en `design/00-plan`), y Tailwind 4 lee los `.md` buscando clases. Con compilaciones limpias, el CSS de `1811507` pasa de 42 767 a 49 659 bytes (6 892 más; 930 más con gzip) solo con poner `DESIGN_IMPROVEMENT_PLAN.md` en la raíz.
  - **En el árbol final el efecto es menor:** el mismo documento añade 2 996 bytes (317 con gzip), de 45 450 a 48 446 bytes, compilado el árbol final con y sin él. El CSS mide lo mismo con §13 vacía que con §13 rellena. Los 768 / 1094 KiB de §13.2 ya lo incluyen, y la comparación con `1811507` (805 / 1131 KiB, sin el documento) no cambia de sentido.
- **Redacción del peso en PR-07 y PR-09.** El plan escribe «767 → 767; 1093 → 1093» (PR-07) y «767 → 767; 1093 → 1094» (PR-09). La ejecución mide «sin cambios» (768; 1094) en los dos: diferencias de 1 KiB, por el motivo de arriba.
- **TBT de Lighthouse.** La mediana no coincide con la de la prueba de §12.3: 75 → 72 ms en móvil (en la prueba, 83 → 67) y 5 → 6 ms en escritorio (6 → 0). Varía entre pasadas (en móvil, de 65 a 117 ms) y no decide el resultado: el criterio son las puntuaciones y el CLS. Las puntuaciones no variaron entre pasadas, salvo una de rendimiento en móvil antes del cambio (87 en una pasada y 86 en las otras dos).

### 13.4 Vetos aplicados

Ninguno. Tras el resumen de entrega, el propietario pidió aplicar los cambios sin vetar ninguno de los seis puntos de §11.2: los 14 PRs se aplicaron con sus valores por defecto.

### 13.5 Lo que no se pudo comprobar

Lo de §9.5, que sigue sin poder comprobarse aquí:
- **El mapa de Google y «Cómo llegar».** google.com está bloqueado: el mapa se simuló con un recuadro del mismo tamaño y el enlace no se pudo abrir.
- **Otros navegadores y dispositivos.** Solo se probó Chromium: quedan sin probar Safari (iOS y macOS), Firefox y los móviles reales.
- **Lectores de pantalla** (NVDA, VoiceOver, TalkBack): solo se comprobaron axe y la estructura accesible.
- **Producción.** No se subió ni se desplegó nada, y Lighthouse se midió en local, contra `next start`: sirve para comparar el antes y el después de una misma ejecución, no como dato de campo.
- **El gusto.** Las cifras dicen si se lee mejor; si «luce», lo decide el propietario con las capturas.

Y lo que esta ejecución no cubrió:
- De las zonas que cambian en cada PR se miraron capturas de «antes» y «después» (a 375 y 1280 px, y también a 768 px en PR-09; en PR-02, solo el botón «Cerrar» del visor: el resto del foco se midió, no se miró). De las que debían quedar idénticas solo se comprobaron los 0 px: no se miraron.
- El efecto del documento del plan sobre el CSS (§13.3) se midió en copias desechables de `1811507` y del árbol final, con compilaciones limpias; no se midió en producción.

### 13.6 Pendiente del propietario

- **Fusionar y desplegar.** Ninguna rama se ha subido y no hay PRs abiertos: fusionar y desplegar lo decide el propietario. Las ramas están apiladas, cada una sale de la anterior (§8.1), y cualquiera se puede revertir por separado con las dependencias de §7.
- **Comprobar en producción** lo de §11.5: que el mapa llega a los bordes de su tarjeta, que «Cómo llegar» abre Google Maps con la ruta hasta el museo, la portada en un iPhone (Safari) y en un Android, la galería en una tableta, y el menú móvil y el visor de fotos.
- **Decisiones de §11.3 y §11.4.** Los cambios visibles de §11.3 están aplicados y no se pueden vetar por separado: si alguno no gusta, se revierte con su PR. Cambiar la foto destacada de la galería exige cambiar el orden de las fotos, que es contenido. Sigue abierto todo el contenido pendiente de la auditoría de §11.4: este plan no tocó ninguno.
- **El documento del plan y el CSS.** Si `DESIGN_IMPROVEMENT_PLAN.md` se fusiona en `main`, Tailwind 4 lo lee y el CSS de producción pesa unos 0,3 KiB más (gzip) por clases que solo aparecen en el documento (§13.3). Decide el propietario si el documento se fusiona o se queda en su rama.
