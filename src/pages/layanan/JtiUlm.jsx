import {
  BookOpenCheck,
  ExternalLink,
  FileText,
  Globe2,
  LibraryBig,
  Target,
} from "lucide-react"

import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

import LogoJtiulm from "../../assets/logo-jtiulm.jpg"

import Sinta from "../../assets/sinta.png"
import Road from "../../assets/road.png"
import Issn from "../../assets/issn.png"
import Garuda from "../../assets/garuda.png"

import Mendeley from "../../assets/mendeley.png"
import Grammarly from "../../assets/grammarly.jpg"
import Turnitin from "../../assets/turnitin.png"

function JtiUlm() {
  const journalUrl = "https://jtiulm.ti.ft.ulm.ac.id/index.php/jtiulm"

  const journalInfo = [
    {
      label: "ISSN Cetak",
      value: "2527-5399",
    },
    {
      label: "ISSN Online",
      value: "2528-2514",
    },
    {
      label: "Bidang",
      value: "Teknologi Informasi",
    },
  ]

  const journalHighlights = [
    {
      title: "Publikasi Ilmiah",
      description:
        "Menjadi media publikasi hasil penelitian di bidang ilmu komputer, teknik komputer, dan teknologi informasi.",
      icon: FileText,
    },
    {
      title: "Akses Pengetahuan",
      description:
        "Mendukung penyebaran pengetahuan ilmiah kepada peneliti, akademisi, mahasiswa, dan masyarakat luas.",
      icon: LibraryBig,
    },
    {
      title: "Ruang Kolaborasi",
      description:
        "Memberikan ruang bagi peneliti untuk berbagi gagasan, hasil kajian, dan kontribusi akademik.",
      icon: BookOpenCheck,
    },
  ]

  const topLogos = [
    {
      image: Sinta,
      link: "https://sinta.kemdikbud.go.id/",
      alt: "Sinta",
    },
    {
      image: Road,
      link: "https://portal.issn.org/",
      alt: "ROAD",
    },
    {
      image: Issn,
      link: "https://issn.brin.go.id/",
      alt: "ISSN",
    },
    {
      image: Garuda,
      link: "https://garuda.kemdikbud.go.id/",
      alt: "Garuda",
    },
  ]

  const bottomLogos = [
    {
      image: Mendeley,
      link: "https://www.mendeley.com/",
      alt: "Mendeley",
    },
    {
      image: Grammarly,
      link: "https://www.grammarly.com/",
      alt: "Grammarly",
    },
    {
      image: Turnitin,
      link: "https://www.turnitin.com/",
      alt: "Turnitin",
    },
  ]

  const renderLogoCard = (item) => (
    <a
      key={item.alt}
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-[170px] items-center justify-center rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <img
        src={item.image}
        alt={item.alt}
        className="max-h-[72px] w-full max-w-[190px] object-contain transition duration-300 group-hover:scale-105"
      />
    </a>
  )

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />

      <section className="min-h-screen w-full overflow-hidden bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-wrap items-center gap-3 text-2xl font-normal text-black sm:text-3xl lg:text-4xl">
            <h2>Layanan</h2>

            <div className="h-7 w-px bg-black sm:h-8" />

            <h2>JTI ULM</h2>
          </div>

          <div className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-[#00A6D6]/20 bg-[#00A6D6]/10 p-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A6D6] text-white">
                <Target size={24} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#00A6D6] sm:text-xl">
                  Jurnal Teknologi Informasi ULM
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#1f1f1f] sm:text-base">
                  JTI ULM merupakan media publikasi ilmiah di bidang ilmu
                  komputer, teknik komputer, dan teknologi informasi yang
                  dikelola untuk mendukung pengembangan pengetahuan dan hasil
                  penelitian.
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-7 text-[#1f1f1f] sm:text-base sm:leading-8">
              <p>
                Jurnal Teknologi Informasi Universitas Lambung Mangkurat
                (JTIULM), dengan nomor registrasi ISSN 2527-5399 untuk versi
                cetak dan 2528-2514 untuk versi online, merupakan jurnal yang
                berfokus pada bidang Ilmu Komputer, Teknik Komputer, dan
                Teknologi Informasi.
              </p>

              <p>
                Jurnal ini tersedia bagi para peneliti yang ingin meningkatkan
                pengetahuan di bidang tertentu serta menyebarluaskan hasil
                penelitian sebagai kontribusi terhadap pengembangan ilmu
                pengetahuan dan teknologi.
              </p>
            </div>

            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                  <Globe2 size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-black sm:text-xl">
                    Peran Jurnal
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    JTI ULM menjadi sarana publikasi dan penyebaran hasil
                    penelitian di bidang teknologi informasi.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {journalHighlights.map((item) => {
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

          <div className="mt-14 rounded-3xl border border-gray-200 bg-[#f8fafc] p-6 shadow-sm lg:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[360px_1fr] lg:items-center">
              <div className="flex justify-center rounded-2xl bg-white p-6 shadow-sm">
                <a
                  href={journalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full transition-all duration-300 hover:scale-[1.03]"
                >
                  <img
                    src={LogoJtiulm}
                    alt="JTI ULM"
                    className="h-auto max-h-[130px] w-full max-w-[340px] object-contain"
                  />
                </a>
              </div>

              <div>
                <span className="inline-flex rounded-full bg-[#00A6D6]/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#00A6D6]">
                  Official Journal
                </span>

                <h5 className="mt-4 text-xl font-bold leading-tight text-black sm:text-2xl">
                  Jurnal Teknologi Informasi Universitas Lambung Mangkurat
                </h5>

                <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                  Akses laman resmi JTI ULM untuk melihat informasi jurnal,
                  publikasi, arsip artikel, dan panduan bagi penulis.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {journalInfo.map((info) => (
                    <div
                      key={info.label}
                      className="rounded-2xl bg-white p-4 shadow-sm"
                    >
                      <p className="text-xs font-semibold uppercase text-gray-500">
                        {info.label}
                      </p>

                      <p className="mt-2 text-base font-bold text-black">
                        {info.value}
                      </p>
                    </div>
                  ))}
                </div>

                <a
                  href={journalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-[44px] w-[180px] items-center justify-center gap-2 rounded-[14px] bg-[#00A6D6] text-[14px] font-semibold text-white transition hover:bg-[#008fbb]"
                >
                  Kunjungi Jurnal
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
              <BookOpenCheck size={24} />
            </div>

            <h3 className="text-2xl font-extrabold uppercase tracking-wide text-black">
              Terindeks dan Didukung Oleh
            </h3>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              JTI ULM didukung oleh beberapa layanan pengindeksan, referensi,
              dan pendukung publikasi ilmiah.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {topLogos.map((logo) => renderLogoCard(logo))}
            </div>

            <div className="mx-auto mt-5 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {bottomLogos.map((logo) => renderLogoCard(logo))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default JtiUlm