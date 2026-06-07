import {
  Building2,
  Database,
  MonitorCog,
  Network,
  Target,
} from "lucide-react"

import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

import LabBigData from "../../assets/lab-big-data.png"
import LabMti from "../../assets/lab-mti.png"
import LabDasar from "../../assets/lab-komputer-dasar.png"

function LaboratoriumKomputer() {
  const labs = [
    {
      title: "Laboratorium Big Data",
      image: LabBigData,
      icon: Database,
      description:
        "Laboratorium Komputer ini difasilitasi dengan WiFi yang dapat digunakan oleh mahasiswa untuk mengerjakan tugas sekaligus mengakses internet yang disediakan ULM. Perangkat yang tersedia di laboratorium komputer ini antara lain Router Mikrotik, Cisco, Mikrokontroler Arduino, serta perangkat penghubung jaringan pada umumnya.",
    },
    {
      title: "Laboratorium Manajemen Teknologi Informasi",
      image: LabMti,
      icon: MonitorCog,
      description:
        "Laboratorium ini berfokus pada bidang keahlian yang menekankan kemampuan lulusan dalam menganalisis, mensintesis, dan mengevaluasi proses bisnis serta sistem informasi pada sistem enterprise. Laboratorium ini juga mendukung pembelajaran terkait rekayasa pengetahuan, audit teknologi informasi, tata kelola TI, manajemen proyek, dan pengelolaan sumber daya manusia.",
    },
    {
      title: "Laboratorium Komputer Dasar",
      image: LabDasar,
      icon: Network,
      description:
        "Laboratorium Komputer Dasar dikhususkan untuk kegiatan belajar mengajar yang berkaitan dengan mata kuliah pemrograman dasar dan aplikasi perkantoran. Laboratorium ini dilengkapi berbagai perangkat lunak pendukung pembelajaran seperti Office, Visual Studio Code, Code Blocks, dan aplikasi lainnya, serta difasilitasi akses internet selama kegiatan belajar mengajar.",
    },
  ]

  const labHighlights = [
    {
      title: "Pembelajaran Praktik",
      description:
        "Mendukung kegiatan praktikum, pengerjaan tugas, dan penguatan kemampuan teknis mahasiswa.",
      icon: MonitorCog,
    },
    {
      title: "Fasilitas Pendukung",
      description:
        "Dilengkapi perangkat komputer, jaringan, software pembelajaran, serta akses internet.",
      icon: Building2,
    },
    {
      title: "Pengembangan Sistem",
      description:
        "Menjadi ruang pendukung untuk pengembangan sistem informasi di lingkungan Fakultas Teknik.",
      icon: Database,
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

            <h2>Laboratorium Komputer</h2>
          </div>

          <div className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-[#00A6D6]/20 bg-[#00A6D6]/10 p-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A6D6] text-white">
                <Target size={24} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#00A6D6] sm:text-xl">
                  Fasilitas Laboratorium Program Studi
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#1f1f1f] sm:text-base">
                  Laboratorium Komputer Program Studi Teknologi Informasi
                  disediakan untuk menunjang proses pembelajaran, praktikum,
                  pengembangan sistem, dan peningkatan keterampilan mahasiswa di
                  bidang teknologi informasi.
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-7 text-[#1f1f1f] sm:text-base sm:leading-8">
              <p>
                Laboratorium Komputer di Program Studi Teknologi Informasi FT
                ULM merupakan fasilitas pembelajaran yang berfokus pada bidang
                komputer, baik dari sisi praktik maupun teori. Laboratorium ini
                digunakan untuk mendukung kegiatan akademik, praktikum, serta
                pengembangan beberapa sistem informasi di lingkungan Fakultas
                Teknik.
              </p>

              <p>
                Kegiatan yang dilakukan di laboratorium komputer Prodi TI
                disesuaikan dengan kebutuhan pembelajaran mahasiswa, mulai dari
                pengenalan perangkat lunak, pemrograman, jaringan komputer,
                pengelolaan sistem, hingga penerapan teknologi informasi dalam
                berbagai bidang.
              </p>
            </div>

            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                  <Building2 size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-black sm:text-xl">
                    Peran Laboratorium
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    Laboratorium mendukung pembelajaran yang lebih aplikatif,
                    terarah, dan sesuai kebutuhan mahasiswa.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {labHighlights.map((item) => {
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
              <MonitorCog size={24} />
            </div>

            <h5 className="break-words text-lg font-bold uppercase leading-tight text-black sm:text-xl">
              Laboratorium Komputer Program Studi Teknologi Informasi
            </h5>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Berikut beberapa laboratorium yang digunakan untuk menunjang
              kegiatan akademik dan praktikum mahasiswa Program Studi Teknologi
              Informasi.
            </p>
          </div>

          <div className="mt-8 grid gap-6">
            {labs.map((lab) => {
              const Icon = lab.icon

              return (
                <div
                  key={lab.title}
                  className="grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md md:grid-cols-[260px_1fr]"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-gray-100 md:h-full">
                    <img
                      src={lab.image}
                      alt={lab.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                        <Icon size={22} />
                      </div>

                      <h2 className="break-words text-lg font-bold leading-tight text-black sm:text-xl">
                        {lab.title}
                      </h2>
                    </div>

                    <p className="break-words text-sm leading-7 text-[#1f1f1f] sm:text-base sm:leading-8">
                      {lab.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default LaboratoriumKomputer