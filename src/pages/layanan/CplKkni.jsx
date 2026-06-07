import {
  BookOpen,
  Brain,
  CheckCircle,
  GraduationCap,
  ShieldCheck,
  Target,
} from "lucide-react"

import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

function CplKkni() {
  const sikap = [
    [
      "S2",
      "Menjunjung tinggi nilai kemanusiaan dalam menjalankan tugas berdasarkan agama, moral, dan etika.",
    ],
    [
      "S3",
      "Berkontribusi dalam peningkatan mutu kehidupan bermasyarakat, berbangsa, bernegara, dan kemajuan peradaban berdasarkan Pancasila.",
    ],
    [
      "S4",
      "Berperan sebagai warga negara yang bangga dan cinta tanah air, memiliki nasionalisme serta rasa tanggung jawab pada negara dan bangsa.",
    ],
    [
      "S5",
      "Menghargai keanekaragaman budaya, pandangan, agama, dan kepercayaan, serta pendapat atau temuan orisinal orang lain.",
    ],
    [
      "S6",
      "Bekerja sama dan memiliki kepekaan sosial serta kepedulian terhadap masyarakat dan lingkungan.",
    ],
    ["S7", "Taat hukum dan disiplin dalam kehidupan bermasyarakat dan bernegara."],
    ["S8", "Menginternalisasi nilai, norma, dan etika akademik."],
    [
      "S9",
      "Menunjukkan sikap bertanggung jawab atas pekerjaan di bidang keahliannya secara mandiri.",
    ],
    ["S10", "Menginternalisasi semangat kemandirian, kejuangan, dan kewirausahaan."],
    [
      "S11",
      "Memanifestasikan nilai kejujuran WASAKA terhadap masyarakat dan lingkungan yang menjadi kewajibannya.",
    ],
  ]

  const umum = [
    [
      "U1",
      "Mampu menerapkan pemikiran logis, kritis, sistematis, dan inovatif dalam konteks pengembangan atau implementasi ilmu pengetahuan dan teknologi.",
    ],
    ["U2", "Mampu menunjukkan kinerja mandiri, bermutu, dan terukur."],
    [
      "U3",
      "Mampu mengkaji implikasi pengembangan atau implementasi ilmu pengetahuan dan teknologi yang memperhatikan nilai humaniora.",
    ],
    [
      "U4",
      "Mampu menyusun deskripsi saintifik hasil kajian tersebut dalam bentuk skripsi atau laporan tugas akhir.",
    ],
    [
      "U5",
      "Mampu mengambil keputusan secara tepat dalam konteks penyelesaian masalah di bidang keahliannya.",
    ],
    [
      "U6",
      "Mampu memelihara dan mengembangkan jaringan kerja dengan pembimbing, kolega, sejawat baik di dalam maupun luar lembaganya.",
    ],
    [
      "U7",
      "Mampu bertanggung jawab atas pencapaian hasil kerja kelompok dan melakukan supervisi serta evaluasi terhadap penyelesaian pekerjaan.",
    ],
    [
      "U8",
      "Mampu melakukan proses evaluasi diri terhadap kelompok kerja yang berada di bawah tanggung jawabnya.",
    ],
    [
      "U9",
      "Mampu mendokumentasikan, menyimpan, mengamankan, dan menemukan kembali data untuk menjamin kesahihan data.",
    ],
  ]

  const khusus = [
    [
      "K1",
      "Menerapkan prinsip komputasi dan disiplin ilmu yang relevan dalam menganalisis kebutuhan komputasi yang kompleks.",
    ],
    [
      "K2",
      "Mengidentifikasi kebutuhan pengguna dalam merancang, menerapkan, dan mengevaluasi solusi berbasis teknologi informasi.",
    ],
    [
      "K3",
      "Menerapkan konsep dan metode komputasi yang tepat dalam mengonfigurasi, mengelola, dan mengintegrasikan sumber daya teknologi informasi.",
    ],
    ["K4", "Menerapkan keamanan siber dan manajemen risiko teknologi informasi."],
    [
      "K5",
      "Menerapkan kemampuan berkomunikasi secara efektif dalam berbagai konteks profesional bidang teknologi informasi.",
    ],
    [
      "K6",
      "Menerapkan perilaku profesional sesuai prinsip hukum dan etika bidang kepakaran teknologi informasi.",
    ],
    ["K7", "Mengidentifikasi kebutuhan untuk menjadi wirausahawan di bidang teknologi informasi."],
  ]

  const pengetahuan = [
    ["P1", "Konsep teoritis matematika dan statistika secara umum."],
    ["P2", "Konsep teoritis algoritma dan pemrograman secara umum."],
    ["P3", "Konsep teoritis dan teknis infrastruktur teknologi informasi secara umum."],
    ["P4", "Konsep umum dan metode rekayasa perangkat lunak secara umum."],
    ["P5", "Konsep teoritis dan prinsip pengalaman interaksi manusia secara umum."],
    ["P6", "Konsep umum dan teknis sistem enterprise."],
    [
      "P7",
      "Konsep teoritis, metode, dan teknik kapabilitas data analitik data secara mendalam.",
    ],
    ["P8", "Konsep umum dan prinsip keamanan siber."],
    ["P9", "Konsep umum dan prinsip isu sosial dan praktik profesional."],
  ]

  const cplAspects = [
    {
      title: "Sikap",
      description:
        "Mencerminkan nilai etika, tanggung jawab, kepedulian sosial, nasionalisme, dan karakter profesional lulusan.",
      icon: ShieldCheck,
    },
    {
      title: "Keterampilan Umum",
      description:
        "Menekankan kemampuan berpikir logis, kritis, sistematis, komunikasi, pengambilan keputusan, dan kerja profesional.",
      icon: Brain,
    },
    {
      title: "Keterampilan Khusus",
      description:
        "Berfokus pada kemampuan teknis dalam menganalisis, merancang, menerapkan, dan mengevaluasi solusi teknologi informasi.",
      icon: CheckCircle,
    },
    {
      title: "Penguasaan Pengetahuan",
      description:
        "Memuat penguasaan konsep dasar dan teknis dalam bidang algoritma, sistem, jaringan, keamanan, data, dan perangkat lunak.",
      icon: BookOpen,
    },
  ]

  const cplSections = [
    {
      title: "Sikap",
      items: sikap,
    },
    {
      title: "Keterampilan Umum",
      items: umum,
    },
    {
      title: "Keterampilan Khusus",
      items: khusus,
    },
    {
      title: "Penguasaan Pengetahuan",
      items: pengetahuan,
    },
  ]

  const renderSectionHeader = (title) => (
    <tr key={title}>
      <td
        colSpan="2"
        className="border border-[#f28c28] bg-[#fff7f0] px-4 py-4 text-center text-xs font-bold uppercase tracking-wide text-black"
      >
        {title}
      </td>
    </tr>
  )

  const renderRows = (items) =>
    items.map(([kode, deskripsi], index) => (
      <tr
        key={kode}
        className={`align-top transition-colors duration-200 hover:bg-orange-50 ${
          index % 2 === 0 ? "bg-white" : "bg-[#fffdf9]"
        }`}
      >
        <td className="w-[90px] border border-[#f28c28] px-3 py-4 text-center text-xs font-semibold text-black sm:px-4">
          {kode}
        </td>

        <td className="border border-[#f28c28] px-3 py-4 text-xs leading-relaxed text-black sm:px-4">
          {deskripsi}
        </td>
      </tr>
    ))

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />

      <section className="min-h-screen w-full overflow-hidden bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-wrap items-center gap-3 text-2xl font-normal text-black sm:text-3xl lg:text-4xl">
            <h2>Layanan</h2>

            <div className="h-7 w-px bg-black sm:h-8" />

            <h2>CPL KKNI</h2>
          </div>

          <div className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-[#00A6D6]/20 bg-[#00A6D6]/10 p-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A6D6] text-white">
                <Target size={24} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#00A6D6] sm:text-xl">
                  Kerangka Kualifikasi Nasional Indonesia (KKNI)
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#1f1f1f] sm:text-base">
                  CPL KKNI digunakan sebagai acuan dalam menyusun kompetensi
                  lulusan agar sesuai dengan standar nasional pendidikan tinggi,
                  kebutuhan stakeholder, dan perkembangan bidang teknologi
                  informasi.
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-7 text-[#1f1f1f] sm:text-base sm:leading-8">
              <p>
                Capaian Pembelajaran Lulusan (CPL) Program Studi S1 Teknologi
                Informasi disusun berdasarkan Kerangka Kualifikasi Nasional
                Indonesia (KKNI) sebagai standar nasional pendidikan tinggi. CPL
                ini mencakup aspek sikap, keterampilan umum, keterampilan khusus,
                dan pengetahuan yang mencerminkan kompetensi lulusan sesuai
                kebutuhan stakeholder dan perkembangan teknologi.
              </p>

              <p>
                Aspek tersebut meliputi nilai etika dan profesionalisme,
                kemampuan berpikir kritis dan komunikasi, keterampilan dalam
                menganalisis serta mengembangkan solusi teknologi informasi,
                serta penguasaan konsep dasar seperti algoritma, sistem,
                jaringan, dan keamanan. CPL KKNI ini menjadi dasar dalam
                menjamin mutu lulusan agar kompeten dan siap bersaing di dunia
                kerja.
              </p>
            </div>

            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                  <GraduationCap size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-black sm:text-xl">
                    Aspek Capaian Pembelajaran
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    CPL KKNI dikelompokkan ke dalam empat aspek utama yang
                    saling melengkapi.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cplAspects.map((aspect) => {
                  const Icon = aspect.icon

                  return (
                    <div
                      key={aspect.title}
                      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                        <Icon size={22} />
                      </div>

                      <h4 className="text-base font-bold text-black">
                        {aspect.title}
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-gray-600">
                        {aspect.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-14 text-center">
            <h5 className="break-words text-lg font-bold uppercase leading-tight text-black sm:text-xl">
              Capaian Pembelajaran Lulusan (CPL) Berdasarkan Kerangka
              Kualifikasi Nasional Indonesia (KKNI)
            </h5>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Tabel berikut memuat daftar CPL berdasarkan aspek sikap,
              keterampilan umum, keterampilan khusus, dan penguasaan pengetahuan
              pada Program Studi Teknologi Informasi.
            </p>
          </div>

          <div className="mt-6 w-full overflow-x-auto pb-2">
            <table className="mx-auto min-w-[760px] w-full max-w-[950px] border-collapse border border-[#f28c28] text-black">
              <thead className="bg-[#fff7f0]">
                <tr>
                  <th className="w-[90px] border border-[#f28c28] px-4 py-4 text-center text-xs font-bold">
                    KODE CPL
                  </th>

                  <th className="border border-[#f28c28] px-4 py-4 text-center text-xs font-bold">
                    CAPAIAN PEMBELAJARAN LULUSAN
                  </th>
                </tr>
              </thead>

              <tbody>
                {cplSections.map((section) => (
                  <>
                    {renderSectionHeader(section.title)}
                    {renderRows(section.items)}
                  </>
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

export default CplKkni