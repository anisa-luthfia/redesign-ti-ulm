import {
  BookOpenCheck,
  CheckCircle,
  GitCompare,
  GraduationCap,
  Layers3,
  Target,
} from "lucide-react"

import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

function CplObeCplKkni() {
  const rows = [
    ["S1", "Bertakwa kepada Tuhan YME dan religius"],
    ["S2", "Menjunjung tinggi nilai kemanusiaan, moral, etika"],
    ["S3", "Berkontribusi bagi masyarakat dan peradaban"],
    ["S4", "Warga negara yang cinta tanah air dan nasionalis"],
    ["S5", "Menghargai keberagaman dan pendapat orang lain"],
    ["S6", "Bekerja sama dan peduli terhadap lingkungan"],
    ["S7", "Taat hukum dan disiplin"],
    ["S8", "Menginternalisasi nilai dan etika akademik"],
    ["S9", "Bertanggung jawab atas pekerjaan di bidangnya"],
    ["S10", "Semangat kemandirian, kejuangan, kewirausahaan"],
    ["S11", "Nilai kejujuran WASAKA terhadap masyarakat & lingkungan"],
    ["U1", "Berpikir logis, kritis, sistematis, inovatif"],
    ["U2", "Kinerja mandiri, bermutu, dan terukur"],
    ["U3", "Mengkaji implikasi ilmu & teknologi"],
    ["U4", "Menulis laporan ilmiah / skripsi"],
    ["U5", "Pengambilan keputusan berbasis data"],
    ["U6", "Mengembangkan jaringan kerja profesional"],
    ["U7", "Bertanggung jawab atas hasil kerja tim"],
    ["U8", "Evaluasi diri dan pembelajaran mandiri"],
    ["U9", "Dokumentasi dan arsip digital"],
    ["K1", "Analisis masalah komputasi kompleks"],
    ["K2", "Analisis kebutuhan dan solusi TI"],
    ["K3", "Mengelola dan mengintegrasikan sumber daya TI"],
    ["K4", "Bekerja sama dalam tim TI"],
    ["K5", "Berkomunikasi efektif dalam konteks profesional"],
    ["K6", "Etika profesi bidang TI"],
    ["K7", "Kewirausahaan bidang TI"],
    ["P1", "Konsep matematika & statistika"],
    ["P2", "Konsep algoritma & pemrograman"],
    ["P3", "Konsep infrastruktur TI"],
    ["P4", "Interaksi manusia dan komputer"],
    ["P5", "Manajemen teknologi informasi"],
    ["P6", "Sistem enterprise"],
    ["P7", "Skalabilitas dan analitik data"],
    ["P8", "Keamanan siber"],
    ["P9", "Isu sosial dan praktik profesional"],
  ]

  const checkedMap = {
    S1: [8],
    S2: [8],
    S3: [8, 9],
    S4: [8],
    S5: [8],
    S6: [8],
    S7: [8],
    S8: [8],
    S9: [5, 8],
    S10: [9],
    S11: [8, 9],

    U1: [1, 2],
    U2: [1, 5],
    U3: [6, 9],
    U4: [6],
    U5: [5, 6],
    U6: [7, 8],
    U7: [5, 8],
    U8: [9],
    U9: [6, 8],

    K1: [1, 2, 6],
    K2: [2, 4, 5, 6],
    K3: [2, 4, 5],
    K4: [7, 8],
    K5: [7, 8],
    K6: [8],
    K7: [9],

    P1: [1],
    P2: [1, 2],
    P3: [2],
    P4: [4],
    P5: [6],
    P6: [6],
    P7: [6],
    P8: [6],
    P9: [8, 9],
  }

  const cplCount = 9

  const matrixHighlights = [
    {
      title: "Integrasi OBE dan KKNI",
      description:
        "Matriks ini menunjukkan keterhubungan antara standar CPL KKNI dan capaian pembelajaran berbasis OBE.",
      icon: GitCompare,
    },
    {
      title: "Pemetaan Kompetensi",
      description:
        "Setiap tanda centang menunjukkan hubungan kompetensi terhadap CPL yang relevan.",
      icon: CheckCircle,
    },
    {
      title: "Dasar Evaluasi Kurikulum",
      description:
        "Pemetaan ini membantu memastikan kurikulum tetap terukur, sistematis, dan sesuai kebutuhan lulusan.",
      icon: BookOpenCheck,
    },
  ]

  const isChecked = (kode, cplNumber) => {
    return checkedMap[kode]?.includes(cplNumber)
  }

  const getCategoryLabel = (kode) => {
    if (kode.startsWith("S")) return "Sikap"
    if (kode.startsWith("U")) return "Keterampilan Umum"
    if (kode.startsWith("K")) return "Keterampilan Khusus"
    return "Pengetahuan"
  }

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />

      <section className="min-h-screen w-full overflow-hidden bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-wrap items-center gap-3 text-2xl font-normal text-black sm:text-3xl lg:text-4xl">
            <h2>Layanan</h2>

            <div className="h-7 w-px bg-black sm:h-8" />

            <h2>CPL OBE - CPL KKNI</h2>
          </div>

          <div className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-[#00A6D6]/20 bg-[#00A6D6]/10 p-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A6D6] text-white">
                <Target size={24} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#00A6D6] sm:text-xl">
                  Matriks Integrasi CPL OBE dan CPL KKNI
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#1f1f1f] sm:text-base">
                  Matriks ini digunakan untuk melihat kesesuaian antara capaian
                  pembelajaran lulusan berbasis Outcome-Based Education dengan
                  standar kompetensi dalam Kerangka Kualifikasi Nasional
                  Indonesia.
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-7 text-[#1f1f1f] sm:text-base sm:leading-8">
              <p>
                Program Studi S1 Teknologi Informasi Fakultas Teknik Universitas
                Lambung Mangkurat (ULM) menerapkan kurikulum berbasis
                Outcome-Based Education (OBE) yang terintegrasi dengan Kerangka
                Kualifikasi Nasional Indonesia (KKNI) dalam penyusunan capaian
                pembelajaran lulusan (CPL).
              </p>

              <p>
                CPL disusun berdasarkan empat aspek utama, yaitu sikap,
                keterampilan umum, keterampilan khusus, dan pengetahuan. CPL KKNI
                berfungsi sebagai kerangka dasar standar kompetensi lulusan,
                sedangkan CPL OBE merupakan implementasi yang menerjemahkan
                standar tersebut ke dalam kemampuan yang spesifik, terukur, dan
                aplikatif.
              </p>

              <p>
                Melalui integrasi ini, lulusan diharapkan memiliki kemampuan
                berpikir kritis, komunikasi, kerja sama, serta mampu menganalisis
                dan mengembangkan solusi teknologi informasi secara profesional
                dan adaptif.
              </p>
            </div>

            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                  <Layers3 size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-black sm:text-xl">
                    Fungsi Matriks Pemetaan
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    Matriks ini membantu membaca hubungan antara aspek KKNI dan
                    CPL OBE secara lebih jelas.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {matrixHighlights.map((item) => {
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
              <GraduationCap size={24} />
            </div>

            <h5 className="break-words text-lg font-bold uppercase leading-tight text-black sm:text-xl">
              Matriks CPL Berdasarkan Outcome Based Learning
            </h5>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Tabel berikut menampilkan pemetaan setiap kode CPL KKNI terhadap
              CPL OBE yang relevan pada Program Studi Teknologi Informasi.
            </p>
          </div>

          <div className="mt-6 w-full overflow-x-auto pb-2">
            <table className="mx-auto min-w-[980px] w-full max-w-[1100px] border-collapse border border-[#f28c28] text-black">
              <thead className="bg-[#fff7f0]">
                <tr>
                  <th
                    rowSpan="2"
                    className="w-[80px] border border-[#f28c28] px-2 py-4 text-center text-xs font-bold"
                  >
                    Kode CPL OBE
                  </th>

                  <th
                    rowSpan="2"
                    className="w-[170px] border border-[#f28c28] px-3 py-4 text-center text-xs font-bold"
                  >
                    Aspek
                  </th>

                  <th
                    rowSpan="2"
                    className="w-[390px] border border-[#f28c28] px-3 py-4 text-center text-xs font-bold"
                  >
                    Deskripsi CPL OBE (Ringkas)
                  </th>

                  <th
                    colSpan={cplCount}
                    className="border border-[#f28c28] px-3 py-4 text-center text-xs font-bold"
                  >
                    CPL
                  </th>
                </tr>

                <tr>
                  {Array.from({ length: cplCount }, (_, index) => (
                    <th
                      key={index}
                      className="h-10 w-12 border border-[#f28c28] text-center text-xs font-bold"
                    >
                      CPL{index + 1}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {rows.map(([kode, deskripsi], index) => (
                  <tr
                    key={kode}
                    className={`align-top transition-colors duration-200 hover:bg-orange-50 ${
                      index % 2 === 0 ? "bg-white" : "bg-[#fffdf9]"
                    }`}
                  >
                    <td className="border border-[#f28c28] px-2 py-4 text-center text-xs font-semibold text-black">
                      {kode}
                    </td>

                    <td className="border border-[#f28c28] px-3 py-4 text-center text-xs leading-relaxed">
                      {getCategoryLabel(kode)}
                    </td>

                    <td className="border border-[#f28c28] px-3 py-4 text-xs leading-relaxed">
                      {deskripsi}
                    </td>

                    {Array.from({ length: cplCount }, (_, index) => {
                      const cplNumber = index + 1

                      return (
                        <td
                          key={cplNumber}
                          className="h-10 w-12 border border-[#f28c28] text-center align-middle text-lg font-bold text-[#63b32e]"
                        >
                          {isChecked(kode, cplNumber) ? "✓" : ""}
                        </td>
                      )
                    })}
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

export default CplObeCplKkni