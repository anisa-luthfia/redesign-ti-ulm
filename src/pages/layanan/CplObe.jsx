import {
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Lightbulb,
  Target,
} from "lucide-react"

import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

function CplObe() {
  const cplData = [
    {
      kode: "CPL1",
      deskripsi:
        "Menganalisis, memodelkan, serta menyelesaikan masalah berbasis teknologi informasi.",
      profil:
        "P1 (Pengelola Data dan Informasi), P2 (Pengembang Perangkat Lunak)",
      mk:
        "Algoritma dan Struktur Data, Dasar-Dasar Komputasi, Matematika Diskrit, Statistika dan Probabilitas, Arsitektur dan Organisasi Komputer, Berpikir Komputasional",
    },
    {
      kode: "CPL2",
      deskripsi:
        "Mampu mengidentifikasi kebutuhan pengguna, kepentingan serta merancang, mengintegrasikan, dan mengevaluasi sistem komputasi yang memenuhi aspek fungsional, keamanan, emosional, sesuai dengan batasan sumber daya organisasi.",
      profil: "P2 (Pengembang Perangkat Lunak)",
      mk:
        "Analisis dan Perancangan Sistem, Pemrograman I, Praktikum Pemrograman I, Pemrograman II, Praktikum Pemrograman II, Pemrograman Mobile, Praktikum Pemrograman Mobile, Pemrograman Web, Praktikum Pemrograman Web, Basis Data I, Praktikum Basis Data I, Basis Data II, Praktikum Basis Data II, Manajemen Proyek Untuk Perangkat dan Pengendalian Kualitas Perangkat Lunak, Integrasi Sistem, Blockchain",
    },
    {
      kode: "CPL3",
      deskripsi:
        "Mampu mengonfigurasi, mengelola, dan mengintegrasikan infrastruktur jaringan, sistem operasi, serta layanan komputasi awan untuk mendukung kinerja organisasi.",
      profil: "P3 (Pengembang dan Pengelola Infrastruktur dan Jaringan)",
      mk:
        "Jaringan Komputer dan Komunikasi Data, Praktikum Jaringan Komputer dan Komunikasi Data, Jaringan Nirkabel, Sistem Operasi, Administrasi Sistem dan Jaringan, Layanan dan Sistem Untuk Komputasi Awan, Arsitektur Enterprise",
    },
    {
      kode: "CPL4",
      deskripsi:
        "Mampu menerapkan prinsip keamanan siber dan manajemen risiko untuk melindungi data, aplikasi, dan infrastruktur teknologi informasi.",
      profil: "P3 (Infrastruktur & Jaringan), P4 (Pengelola SI TI)",
      mk:
        "Keamanan Siber, Manajemen Risiko TI, Audit TI, Manajemen Keamanan Informasi",
    },
    {
      kode: "CPL5",
      deskripsi:
        "Mampu mengelola layanan, proyek, dan sumber daya teknologi informasi berdasarkan standar tata kelola dan praktik terbaik industri untuk mendukung tujuan organisasi.",
      profil: "P4 (Pengelola Sumber Daya TI)",
      mk:
        "Manajemen Layanan TI, Manajemen Proyek TI, Pengukuran dan Penjaminan Kualitas Perangkat Lunak, Praktik Kerja Lapangan",
    },
    {
      kode: "CPL6",
      deskripsi:
        "Mampu mengolah, menganalisis, dan memvisualisasikan data untuk menghasilkan wawasan yang mendukung pengambilan keputusan berbasis pengetahuan dalam domain teknik informatika.",
      profil: "P1 (Pengelola Data dan Informasi)",
      mk:
        "Kecerdasan Bisnis, Data Analitik, Visualisasi Data, Pembelajaran Mesin, Pembelajaran Mesin II, Pengolahan Citra Digital",
    },
    {
      kode: "CPL7",
      deskripsi:
        "Mampu merancang dan memvalidasi pengalaman pengguna yang efektif, ramah, dan inovatif melalui penerapan prinsip HCI dengan mempertimbangkan estetika, empati, dan konteks penggunaan.",
      profil:
        "P2 (Pengembang Perangkat Lunak), P5 (Pengembang Usaha TI)",
      mk:
        "Interaksi Manusia dan Komputer, Desain Pengalaman Pengguna, Pengembangan Aplikasi Game, Augmented dan Virtual Reality",
    },
    {
      kode: "CPL8",
      deskripsi:
        "Mampu berkomunikasi secara efektif, bekerja sama dalam tim multidisiplin, serta menunjukkan sikap profesional, etis, tangguh, dan bertanggung jawab terhadap masyarakat dan lingkungan, khususnya lingkungan lahan basah.",
      profil: "Semua Profil (P1-P5)",
      mk:
        "Keterampilan Berkomunikasi, Profesi Kerja Lapangan, Bahasa Inggris I, Bahasa Indonesia, Etika Profesi TI, Pancasila, Kewarganegaraan, Agama, Pengantar Lingkungan Lahan Basah, Geoinformatika, Internet of Things",
    },
    {
      kode: "CPL9",
      deskripsi:
        "Mampu mengembangkan diri dan beradaptasi terhadap perkembangan ilmu pengetahuan, teknologi, serta praktik profesional di bidang teknologi informasi secara berkelanjutan melalui pembelajaran sepanjang hayat dan semangat kewirausahaan serta nilai kejujuran WASAKA.",
      profil: "Semua Profil (P1-P5)",
      mk:
        "Metodologi Penelitian, Pra Skripsi, Skripsi, Kewirausahaan, Sistem Tertanam",
    },
  ]

  const graduateProfiles = [
    {
      title: "Praktisi Profesional",
      icon: BriefcaseBusiness,
      description:
        "Berkarir sebagai pengembang perangkat lunak, analis sistem, pengelola jaringan, dan praktisi teknologi informasi.",
    },
    {
      title: "Akademisi atau Peneliti",
      icon: GraduationCap,
      description:
        "Mengembangkan keilmuan teknologi informasi melalui penelitian, pembelajaran, dan pengembangan pengetahuan.",
    },
    {
      title: "Wirausahawan Teknologi",
      icon: Lightbulb,
      description:
        "Menciptakan inovasi serta membuka peluang usaha berbasis teknologi informasi yang relevan dengan kebutuhan masyarakat.",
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

            <h2>CPL OBE</h2>
          </div>

          <div className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-[#00A6D6]/20 bg-[#00A6D6]/10 p-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A6D6] text-white">
                <Target size={24} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#00A6D6] sm:text-xl">
                  Outcome Based Education (OBE)
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#1f1f1f] sm:text-base">
                  Kurikulum OBE dirancang untuk memastikan proses pembelajaran
                  berfokus pada capaian lulusan, kebutuhan industri, serta
                  perkembangan ilmu pengetahuan dan teknologi informasi.
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-7 text-[#1f1f1f] sm:text-base sm:leading-8">
              <p>
                Program Studi S1 Teknologi Informasi Fakultas Teknik Universitas
                Lambung Mangkurat (ULM) telah menerapkan kurikulum berbasis
                luaran atau Outcome-Based Education (OBE) sebagai upaya untuk
                menghasilkan lulusan yang memiliki kompetensi sesuai dengan
                kebutuhan industri teknologi informasi yang terus berkembang.
              </p>

              <p>
                OBE merupakan suatu proses pembelajaran yang menekankan pada
                pencapaian capaian pembelajaran lulusan (CPL) yang telah
                dirumuskan secara spesifik, terukur, dan relevan dengan standar
                nasional maupun perkembangan global di bidang teknologi informasi.
              </p>

              <p>
                Penerapan kurikulum OBE ini bertujuan agar lulusan memiliki
                keseimbangan antara kemampuan teknis dan kemampuan non-teknis
                yang dibutuhkan di dunia kerja.
              </p>

              <p>
                Mekanisme penyusunan kurikulum berbasis OBE di Program Studi S1
                Teknologi Informasi ULM mengacu pada kebijakan nasional, pedoman
                akademik Universitas Lambung Mangkurat, dan Fakultas Teknik.
              </p>

              <p>
                Tahapan penyusunan kurikulum dilakukan secara sistematis, dimulai
                dari analisis kebutuhan pasar dan perkembangan ilmu pengetahuan
                dan teknologi, evaluasi diri program studi, serta tracer study
                untuk mengidentifikasi kebutuhan stakeholder terhadap lulusan.
              </p>
            </div>

            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                  <BookOpen size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-black sm:text-xl">
                    Profil Lulusan
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    Berdasarkan hasil analisis, lulusan Program Studi Teknologi
                    Informasi diarahkan untuk mampu berkarir sebagai:
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {graduateProfiles.map((profile) => {
                  const Icon = profile.icon

                  return (
                    <div
                      key={profile.title}
                      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                        <Icon size={22} />
                      </div>

                      <h4 className="text-base font-bold text-black">
                        {profile.title}
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-gray-600">
                        {profile.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="mt-8 text-sm leading-7 text-[#1f1f1f] sm:text-base sm:leading-8">
              Selanjutnya, dirumuskan 9 capaian pembelajaran lulusan yang
              mencakup aspek sikap, keterampilan umum, keterampilan khusus, dan
              pengetahuan.
            </p>
          </div>

          <div className="mt-14 text-center">
            <h5 className="break-words text-lg font-bold uppercase leading-tight text-black sm:text-xl">
              Capaian Pembelajaran Lulusan (CPL) dalam Kerangka Outcome Based
              Education (OBE)
            </h5>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Tabel berikut memuat hubungan antara kode CPL, deskripsi capaian,
              profil lulusan, dan mata kuliah terkait pada kurikulum Program
              Studi Teknologi Informasi.
            </p>
          </div>

          <div className="mt-6 w-full overflow-x-auto pb-2">
            <table className="min-w-[980px] w-full border-collapse border border-[#f28c28] text-xs text-black">
              <thead className="bg-[#fff7f0]">
                <tr>
                  <th className="w-[80px] border border-[#f28c28] px-3 py-4 text-center font-bold">
                    Kode
                  </th>

                  <th className="w-[300px] border border-[#f28c28] px-3 py-4 text-center font-bold">
                    Deskripsi CPL OBE
                  </th>

                  <th className="w-[230px] border border-[#f28c28] px-3 py-4 text-center font-bold">
                    Profil Lulusan
                  </th>

                  <th className="border border-[#f28c28] px-3 py-4 text-center font-bold">
                    Mata Kuliah Terkait
                  </th>
                </tr>
              </thead>

              <tbody>
                {cplData.map((item, index) => (
                  <tr
                    key={item.kode}
                    className={`align-top transition-colors duration-200 hover:bg-orange-50 ${
                      index % 2 === 0 ? "bg-white" : "bg-[#fffdf9]"
                    }`}
                  >
                    <td className="border border-[#f28c28] px-3 py-4 text-center font-semibold text-black">
                      {item.kode}
                    </td>

                    <td className="border border-[#f28c28] px-3 py-4 leading-relaxed">
                      {item.deskripsi}
                    </td>

                    <td className="border border-[#f28c28] px-3 py-4 leading-relaxed">
                      {item.profil}
                    </td>

                    <td className="border border-[#f28c28] px-3 py-4 leading-relaxed">
                      {item.mk}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CplObe