"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export default function Hero() {
  // Logic scroll ke section, sama seperti navigation
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="min-h-screen bg-gradient-to-br from-red-600 via-red-700 to-red-900 flex items-center justify-center relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/spicy-pattern.png')] bg-repeat"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              <span className="block">Chiwon</span>
              <span className="block text-yellow-300">Sambal Kering</span>
            </h1>
            <p className="text-xl lg:text-2xl text-red-100 mb-8 leading-relaxed">
              Pedes gurihnya bikin nagih! Sambal kering premium dengan cita rasa autentik yang memanjakan lidah Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                type="button"
                className="bg-yellow-500 hover:bg-yellow-600 text-red-900 font-semibold px-8 py-4 text-lg rounded-md"
                onClick={() => { console.log("Lihat Produk clicked"); scrollToSection("products") }}
              >
                Lihat Produk
              </Button>
              <Button
                size="lg"
                type="button"
                className="border border-white text-white hover:bg-white hover:text-red-900 px-8 py-4 text-lg bg-transparent rounded-md"
                onClick={() => { console.log("Hubungi Kami clicked"); scrollToSection("contact") }}
              >
                Hubungi Kami
              </Button>
            </div>
          </div>

          {/* Product Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-400 rounded-full blur-3xl opacity-20 scale-110"></div>
              <Image
                src="/ChiwonProduct.jpg"
                alt="Chiwon Sambal Kering Product"
                width={500}
                height={600}
                className="relative z-10 drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white opacity-70" />
      </div>
    </section>
  )
}
