import {
  BookOpen,
  ExternalLink,
  LibraryBig,
  MonitorDown,
  Send,
  Target,
} from "lucide-react"

import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

function BahanBacaan() {
  const readingLinks = [
    {
      title: "GOALKICKER",
      url: "https://books.goalkicker.com/",
      description:
        "Kumpulan ebook pemrograman dan teknologi yang disusun ringkas berdasarkan topik.",
    },
    {
      title: "PDF DRIVE",
      url: "https://www.pdfdrive.com/",
      description:
        "Situs pencarian ebook dengan berbagai kategori bacaan, termasuk teknologi dan komputer.",
    },
    {
      title: "FREE TECH BOOKS",
      url: "https://www.freetechbooks.com/",
      description:
        "Koleksi buku gratis di bidang komputer, pemrograman, matematika, dan engineering.",
    },
    {
      title: "FREE BOOKS CENTER",
      url: "https://www.freebookcentre.net/",
      description:
        "Direktori ebook gratis untuk topik teknologi informasi, komputer, dan pembelajaran teknis.",
    },
  ]

  const readingHighlights = [
    {
      title: "Akses Gratis",
      description:
        "Membantu mahasiswa menemukan sumber bacaan tanpa harus selalu membeli buku fisik.",
      icon: LibraryBig,
    },
    {
      title: "Topik Teknologi",
      description:
        "Memuat referensi seputar pemrograman, komputer, jaringan, data, dan teknologi informasi.",
      icon: MonitorDown,
    },
    {
      title: "Belajar Mandiri",
      description:
        "Mendukung mahasiswa untuk memperluas wawasan dan meningkatkan keterampilan secara mandiri.",
      icon: BookOpen,
    },
  ]

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />

      <section className="min-h-screen w-full overflow-hidden bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-wrap items-center gap-3 text-2xl font-normal text-black sm:text-3xl lg:text-4xl">
            <h2>Layanan</h2>

            <div className="h-7 w-px bg-black sm:h-8" />

            <h2>Bahan Bacaan</h2>
          </div>

          <div className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-[#00A6D6]/20 bg-[#00A6D6]/10 p-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A6D6] text-white">
                <Target size={24} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#00A6D6] sm:text-xl">
                  Referensi Bacaan Teknologi Informasi
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#1f1f1f] sm:text-base">
                  Halaman ini menyediakan beberapa sumber bacaan digital yang
                  dapat digunakan mahasiswa untuk menambah wawasan, memperdalam
                  teori, dan mendukung pembelajaran mandiri di bidang teknologi
                  informasi.
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-7 text-[#1f1f1f] sm:text-base sm:leading-8">
              <p>
                Membaca memiliki banyak manfaat, mulai dari meningkatkan
                wawasan, pengetahuan, hingga menambah keterampilan. Namun, tidak
                semua orang memiliki akses atau kemampuan untuk membeli buku
                baru, terlebih buku yang membahas teknologi informasi dan
                komputer sangat cepat berkembang.
              </p>

              <p>
                Oleh karena itu, sumber ebook gratis dapat menjadi solusi bagi
                mahasiswa yang ingin membaca dan belajar tanpa harus
                mengeluarkan biaya besar. Beberapa sumber berikut menyediakan
                buku elektronik bertema teknologi informasi dan komputer, baik
                teori dasar maupun pembahasan praktis.
              </p>
            </div>

            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                  <BookOpen size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-black sm:text-xl">
                    Manfaat Bahan Bacaan
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    Sumber bacaan digital dapat membantu mahasiswa belajar lebih
                    fleksibel dan mandiri.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {readingHighlights.map((item) => {
                  const Icon = item.icon

                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                        <Icon size={22} />
                      </div>

                      <h4 className="text-base font-bold text-black">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-14 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
              <LibraryBig size={24} />
            </div>

            <h5 className="break-words text-lg font-bold uppercase leading-tight text-black sm:text-xl">
              Sumber Bahan Bacaan Digital
            </h5>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Berikut beberapa situs yang dapat digunakan untuk mencari referensi
              ebook dan bahan bacaan terkait teknologi informasi.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {readingLinks.map((link) => (
              <div
                key={link.title}
                className="flex min-h-[260px] flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                  <ExternalLink size={22} />
                </div>

                <h2 className="break-words text-xl font-bold leading-tight text-black sm:text-2xl">
                  {link.title}
                </h2>

                <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                  {link.description}
                </p>

                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#00A6D6] text-sm font-semibold text-white transition hover:bg-[#008fbb]"
                >
                  <Send size={14} fill="white" />
                  Kunjungi
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default BahanBacaan