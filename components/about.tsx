import { Award, Heart, Leaf, Shield } from "lucide-react"

export default function About() {
  const features = [
    {
      icon: <Award className="h-8 w-8" />,
      title: "Kualitas Premium",
      description: "Dibuat dengan bahan-bahan pilihan terbaik dan proses produksi yang terjaga kualitasnya",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Rasa Autentik",
      description: "Cita rasa sambal kering yang autentik dengan perpaduan pedas dan gurih yang sempurna",
    },
    {
      icon: <Leaf className="h-8 w-8" />,
      title: "Bahan Alami",
      description: "Menggunakan cabai pilihan dan bumbu alami tanpa pengawet berbahaya",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Halal & Aman",
      description: "Telah tersertifikasi halal dan aman dikonsumsi untuk seluruh keluarga",
    },
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Tentang <span className="text-red-600">Chiwon</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Chiwon Sambal Kering hadir sebagai inovasi terbaru dalam dunia kuliner Indonesia. Dengan menggabungkan
              tradisi pembuatan sambal kering yang autentik dan teknologi modern, kami menghadirkan produk berkualitas
              premium yang memanjakan lidah.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Setiap kemasan Chiwon Sambal Kering dibuat dengan penuh perhatian terhadap detail, mulai dari pemilihan
              cabai terbaik hingga proses pengeringan yang sempurna. Hasilnya adalah sambal kering dengan tekstur renyah
              dan rasa yang tak terlupakan.
            </p>
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <p className="text-red-800 font-semibold text-lg">
                "Pedes gurihnya bikin nagih - itulah komitmen kami untuk memberikan pengalaman kuliner terbaik bagi
                setiap pelanggan."
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg hover:bg-red-50 transition-colors duration-300">
                <div className="text-red-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
