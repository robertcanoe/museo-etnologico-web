import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"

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

export const metadata: Metadata = {
  title: "Museo Etnológico de Almodóvar del Río",
  description:
    "Descubre la historia viva de Almodóvar del Río. Explora nuestras colecciones etnológicas y sumérgete en la cultura local.",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/favicon/apple-touch-icon.png", sizes: "180x180" }
    ]
  },
  manifest: "/favicon/site.webmanifest",
  appleWebApp: {
    title: "Museo-Etnológico",
    statusBarStyle: "default"
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
