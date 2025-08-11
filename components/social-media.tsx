import { Facebook, Instagram, Twitter, Youtube, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function SocialMedia() {
  const socialLinks = [
    {
      name: "Facebook",
      icon: <Facebook className="h-8 w-8" />,
      url: "#",
      followers: "10K+",
      color: "bg-blue-600 hover:bg-blue-700",
    },
    {
      name: "Instagram",
      icon: <Instagram className="h-8 w-8" />,
      url: "#",
      followers: "25K+",
      color: "bg-pink-600 hover:bg-pink-700",
    },
    {
      name: "Twitter",
      icon: <Twitter className="h-8 w-8" />,
      url: "#",
      followers: "8K+",
      color: "bg-sky-500 hover:bg-sky-600",
    },
    {
      name: "YouTube",
      icon: <Youtube className="h-8 w-8" />,
      url: "#",
      followers: "15K+",
      color: "bg-red-600 hover:bg-red-700",
    },
    {
      name: "WhatsApp",
      icon: <MessageCircle className="h-8 w-8" />,
      url: "#",
      followers: "Chat",
      color: "bg-green-600 hover:bg-green-700",
    },
  ]

  return (
    <section id="social" className="py-20 bg-red-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ikuti <span className="text-yellow-300">Social Media</span> Kami
          </h2>
          <p className="text-xl text-red-100 max-w-3xl mx-auto">
            Dapatkan update terbaru, resep kreatif, dan promo menarik dari Chiwon Sambal Kering
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {socialLinks.map((social, index) => (
            <Card
              key={index}
              className="bg-white/10 border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
            >
              <CardContent className="p-6 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${social.color} mb-4`}>
                  {social.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{social.name}</h3>
                <p className="text-red-100 text-sm mb-4">{social.followers} Followers</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white text-white hover:bg-white hover:text-red-900 bg-transparent"
                >
                  Follow
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <Card className="bg-white/10 border-white/20">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Newsletter</h3>
            <p className="text-red-100 mb-6 max-w-2xl mx-auto">
              Berlangganan newsletter kami untuk mendapatkan informasi terbaru tentang produk, resep, dan penawaran
              eksklusif langsung di email Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Masukkan email Anda"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500"
              />
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-red-900 font-semibold px-8">Subscribe</Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/20 text-center">
          <p className="text-red-100">
            © 2024 Chiwon Sambal Kering. All rights reserved. |
            <span className="ml-2">Made with ❤️ for spicy food lovers</span>
          </p>
        </div>
      </div>
    </section>
  )
}
