// Renueva las capturas y la portada de la documentación.
//
//   pnpm build && pnpm start
//   node scripts/capturas/capturas.mjs http://localhost:3000
import { join } from "node:path"
import { estudio, marco, png } from "./estudio.mjs"

const RAIZ = join(import.meta.dirname, "../..")
const url = process.argv[2] ?? "http://localhost:3000"
const { navegador, pintar, cerrar } = await estudio(join(RAIZ, "docs/capturas"))

const abrir = async (opciones = {}, ruta = "/") => {
  const contexto = await navegador.newContext({
    viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: "es-ES", timezoneId: "Europe/Madrid", reducedMotion: "reduce", ...opciones,
  })
  const pagina = await contexto.newPage()
  await pagina.goto(new URL(ruta, url).href)
  // Las fotos de más abajo se cargan al acercarse a ellas.
  await pagina.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((listo) => setTimeout(listo, 80))
    }
    window.scrollTo(0, 0)
    await Promise.all([...document.images].map((foto) => foto.decode().catch(() => {})))
  })
  return pagina
}
const web = (nombre, foto) => pintar(nombre, marco({ titulo: "museoetnologico.es", claro: true }, foto, 1000), { ancho: 1040, alto: 800, escala: 1.6 })
const zona = (nombre, foto, ancho = 1000) => pintar(nombre, marco({ claro: true }, foto, ancho), { ancho: ancho + 40, alto: 800, escala: 1.6 })
const movil = (nombre, foto) => pintar(nombre, marco({ tipo: "movil" }, foto, 408), { ancho: 440, alto: 960, escala: 1.4 })

async function ordenador() {
  const pagina = await abrir()
  const portada = png(await pagina.screenshot())
  await web("inicio", portada)
  // El menú va fijo y taparía el título de cada sección.
  const seccion = async (id) => png(await pagina.locator(id).screenshot({ style: "header { visibility: hidden }" }))
  await zona("museo", await seccion("#sobre-nosotros"))
  await zona("galeria", await seccion("#galeria"))
  // El mapa lo pone Google, y aquí no se carga: solo la columna de los datos.
  await zona("visita", png(await pagina.locator("#contacto .grid > div").first().screenshot()), 640)
  await pagina.getByRole("button", { name: "Ampliar imagen: Antiguas máquinas de coser" }).click()
  await pagina.getByRole("dialog").waitFor()
  await pagina.waitForTimeout(500)
  await web("visor", png(await pagina.screenshot()))
  return portada
}

async function telefono() {
  const pagina = await abrir({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  const portada = png(await pagina.screenshot())
  await movil("movil-inicio", portada)
  await pagina.getByRole("button", { name: "Abrir menú" }).click()
  await pagina.waitForTimeout(300)
  await movil("movil-menu", png(await pagina.screenshot()))
  await pagina.getByRole("button", { name: "Cerrar menú" }).click()
  await pagina.evaluate(() => document.querySelector("#galeria").scrollIntoView())
  await pagina.waitForTimeout(400)
  await movil("movil-galeria", png(await pagina.screenshot()))
  return portada
}

const [escritorio, mano] = await Promise.all([ordenador(), telefono()])
await web("no-encontrada", png(await (await abrir({}, "/no-existe")).screenshot()))

for (const [tema, claro] of [["dark", false], ["light", true]]) {
  const [tinta, fondo, cenefa] = claro
    ? ["#2a211c", "radial-gradient(900px 700px at 96% 104%, #e9c99a 0%, #fff0 70%), linear-gradient(120deg, #faf7f2, #efe4d3)", "#8b4a2b24"]
    : ["#faf7f2", "radial-gradient(1000px 760px at 96% 108%, #8b4a2b 0%, #0000 68%), linear-gradient(120deg, #1c1512, #2f231c)", "#c79a5b26"]
  await pintar(`portada-${tema}`, `
    <div style="position:relative;width:1600px;height:900px;border-radius:36px;overflow:hidden;color:${tinta};background:${fondo}">
      <svg style="position:absolute;inset:0" width="1600" height="900"><defs><pattern id="c" width="84" height="84" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M42 6l36 36-36 36L6 42z M42 26l16 16-16 16-16-16z" fill="none" stroke="${cenefa}" stroke-width="2"/></pattern><linearGradient id="g" x1="0" x2="1"><stop offset=".3" stop-opacity="0" stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="m"><rect width="1600" height="900" fill="url(#g)"/></mask></defs><rect width="1600" height="900" fill="url(#c)" mask="url(#m)"/></svg>
      <div style="position:absolute;left:110px;top:206px">
        <div style="display:grid;place-items:center;width:132px;height:132px;border-radius:30px;background:#8b4a2b;color:#fff;font-size:84px;font-weight:700;box-shadow:0 18px 40px #0007, inset 0 0 0 3px #ffffff26">M</div>
        <h1 style="font-size:92px;font-weight:700;line-height:1;margin:38px 0 26px;letter-spacing:-.01em">Museo<br>Etnológico</h1>
        <p style="font-size:38px;line-height:1.32;opacity:.88">La historia viva<br>de Almodóvar del Río</p>
      </div>
      <div style="position:absolute;left:660px;top:120px;filter:drop-shadow(0 30px 40px #0008)">${marco({ titulo: "museoetnologico.es", claro: true }, escritorio, 1000)}</div>
      <div style="position:absolute;left:1262px;top:262px;filter:drop-shadow(0 24px 34px #000a)">${marco({ tipo: "movil" }, mano, 270)}</div>
    </div>`)
}
await cerrar()
