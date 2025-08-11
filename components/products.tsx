import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Flame } from "lucide-react"

export default function Products() {
  const products = [
    {
      name: "Chiwon Sambal Kering Original",
      description: "Rasa original dengan tingkat kepedasan yang pas untuk semua kalangan",
      image:
        "/ChiwonProduct.jpg",
      spiceLevel: 3,
      weight: "80g",
      price: "Rp 25.000",
      features: ["Halal", "No MSG", "Premium Quality"],
    },
    {
      name: "Chiwon Sambal Kering Extra Hot",
      description: "Untuk pecinta pedas sejati dengan sensasi panas yang menggigit",
      image:
        "/ChiwonProduct.jpg",
      spiceLevel: 5,
      weight: "80g",
      price: "Rp 28.000",
      features: ["Extra Pedas", "Halal", "Premium Quality"],
    },
  ]

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Produk <span className="text-red-600">Unggulan</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pilihan sambal kering berkualitas premium dengan berbagai tingkat kepedasan untuk memenuhi selera Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-2xl transition-shadow duration-300 border-0 bg-white"
            >
              <CardContent className="p-0">
                <div className="relative h-80 bg-gradient-to-br from-red-500 to-red-700">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-contain p-8"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-yellow-500 text-red-900 font-semibold">{product.weight}</Badge>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>

                  {/* Spice Level */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm font-medium text-gray-700">Level Pedas:</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Flame
                          key={i}
                          className={`h-4 w-4 ${
                            i < product.spiceLevel ? "text-red-500 fill-current" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.map((feature, featureIndex) => (
                      <Badge key={featureIndex} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-red-600">{product.price}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600">4.8/5</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
