import type { Metadata } from "next"
import Hero from "@/components/hero"
import Products from "@/components/products"
import About from "@/components/about"
import Contact from "@/components/contact"
import SocialMedia from "@/components/social-media"
import Navigation from "@/components/navigation"

export const metadata: Metadata = {
  title: "Chiwon Sambal Kering - Pedes Gurihnya Bikin Nagih",
  description:
    "Sambal kering premium dari Chiwon dengan rasa pedes gurih yang bikin nagih. Produk sambal kering berkualitas tinggi dengan cita rasa autentik.",
  keywords: "sambal kering, chiwon, sambal, pedas, gurih, makanan korea, bumbu, seasoning",
  openGraph: {
    title: "Chiwon Sambal Kering - Pedes Gurihnya Bikin Nagih",
    description: "Sambal kering premium dengan rasa pedes gurih yang bikin nagih",
    images: ["/chiwon-product.jpg"],
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Products />
      <About />
      <Contact />
      <SocialMedia />
    </main>
  )
}
