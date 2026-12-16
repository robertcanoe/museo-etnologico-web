import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Gallery } from "@/components/gallery"
import { Reviews } from "@/components/reviews"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { siteUrl, telefono } from "@/lib/site"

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

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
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
