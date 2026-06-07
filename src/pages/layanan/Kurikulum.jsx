import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  Route,
  Target,
} from "lucide-react"

import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

import DiagramKurikulum from "../../assets/diagram-kurikulum.jpg"

function Kurikulum() {
  const curriculumHighlights = [
    {
      title: "Mata Kuliah Wajib dan Pilihan",
      description:
        "Kurikulum memuat mata kuliah wajib dan pilihan yang mendukung capaian pembelajaran lulusan.",
      icon: BookOpen,
    },
    {
      title: "Alur Ideal Semester",
      description:
        "Struktur mata kuliah disusun sebagai rekomendasi alur pengambilan studi setiap semester.",
      icon: CalendarDays,
    },
    {
      title: "Mengacu pada Prasyarat",
      description:
        "Mahasiswa tetap dapat menyesuaikan alur perkuliahan dengan memperhatikan ketentuan prasyarat.",
      icon: Route,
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

            <h2>Kurikulum</h2>
          </div>

          <div className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-[#00A6D6]/20 bg-[#00A6D6]/10 p-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A6D6] text-white">
                <Target size={24} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#00A6D6] sm:text-xl">
                  Struktur Kurikulum Program Studi
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#1f1f1f] sm:text-base">
                  Kurikulum Program Studi Teknologi Informasi disusun untuk
                  memberikan alur pembelajaran yang terarah, fleksibel, dan tetap
                  mengacu pada capaian pembelajaran serta prasyarat mata kuliah.
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-7 text-[#1f1f1f] sm:text-base sm:leading-8">
              <p>
                Mata kuliah wajib dan pilihan Program Studi Teknologi Informasi
                (PSTI) dijabarkan sebagai alur ideal yang dapat diambil oleh
                mahasiswa. Struktur mata kuliah ini disusun ke dalam
                semester-semester agar mahasiswa memiliki gambaran tahapan
                pembelajaran yang lebih jelas.
              </p>

              <p>
                Perlu diingat bahwa struktur mata kuliah tiap semester lebih
                bersifat sebagai rekomendasi bagi mahasiswa dibandingkan sebagai
                kewajiban. Mahasiswa tetap diperkenankan untuk menentukan sendiri
                alur perkuliahan dengan tetap mengacu kepada prasyarat yang
                berlaku.
              </p>

              <p>
                Alur dalam kurikulum PSTI dapat dilihat pada diagram kurikulum
                di bawah ini.
              </p>
            </div>

            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                  <GraduationCap size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-black sm:text-xl">
                    Fokus Kurikulum
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    Kurikulum dirancang untuk membantu mahasiswa memahami alur
                    pembelajaran dari awal hingga akhir masa studi.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {curriculumHighlights.map((item) => {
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
              <Route size={24} />
            </div>

            <h5 className="break-words text-lg font-bold uppercase leading-tight text-black sm:text-xl">
              Diagram Kurikulum Program Studi Teknologi Informasi
            </h5>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Diagram berikut menampilkan alur rekomendasi mata kuliah pada
              Program Studi Teknologi Informasi berdasarkan susunan semester.
            </p>
          </div>

          <div className="mt-6 w-full overflow-x-auto pb-2">
            <div className="flex min-w-[700px] justify-center">
              <div className="w-full max-w-[1050px] border border-gray-200 bg-white p-3 shadow-sm">
                <img
                  src={DiagramKurikulum}
                  alt="Diagram Kurikulum Program Studi Teknologi Informasi"
                  className="w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Kurikulum