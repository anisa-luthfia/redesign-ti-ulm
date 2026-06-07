import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Download,
  FileText,
  GraduationCap,
  Search,
  Target,
  X,
} from "lucide-react"

import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

function Rps() {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedFile, setSelectedFile] = useState(null)

  const itemsPerPage = 5

  const rpsData = [
    {
      no: 1,
      kode: "STI1101",
      mataKuliah: "Aljabar Linier",
      sks: 3,
      semester: 1,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.2 MB",
    },
    {
      no: 2,
      kode: "STI1102",
      mataKuliah: "Kalkulus",
      sks: 3,
      semester: 1,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.4 MB",
    },
    {
      no: 3,
      kode: "STI1103",
      mataKuliah: "Berpikir Komputasional",
      sks: 2,
      semester: 1,
      keterangan: "",
      dokumen: "#",
      ukuran: "900 KB",
    },
    {
      no: 4,
      kode: "STI1104",
      mataKuliah: "Arsitektur dan Organisasi Komputer",
      sks: 3,
      semester: 1,
      keterangan: "",
      dokumen: "#",
      ukuran: "2.1 MB",
    },
    {
      no: 5,
      kode: "STI1105",
      mataKuliah: "Pemrograman I",
      sks: 2,
      semester: 1,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.8 MB",
    },
    {
      no: 6,
      kode: "STI1216",
      mataKuliah: "Praktikum Pemrograman I",
      sks: 1,
      semester: 1,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.1 MB",
    },
    {
      no: 7,
      kode: "HULM1151",
      mataKuliah: "Bahasa Inggris I",
      sks: 2,
      semester: 1,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.3 MB",
    },
    {
      no: 8,
      kode: "STI2215",
      mataKuliah: "Praktikum Algoritma dan Struktur Data",
      sks: 1,
      semester: 1,
      keterangan: "",
      dokumen: "#",
      ukuran: "950 KB",
    },
    {
      no: 9,
      kode: "STI2108",
      mataKuliah: "Etika Profesi TI",
      sks: 3,
      semester: 2,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.7 MB",
    },
    {
      no: 10,
      kode: "STI2210",
      mataKuliah: "Basis Data I",
      sks: 2,
      semester: 2,
      keterangan: "",
      dokumen: "#",
      ukuran: "2.0 MB",
    },
    {
      no: 11,
      kode: "STI2112",
      mataKuliah: "Pemrograman Web I",
      sks: 2,
      semester: 2,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.8 MB",
    },
    {
      no: 12,
      kode: "STI2213",
      mataKuliah: "Praktikum Pemrograman Web I",
      sks: 1,
      semester: 2,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.0 MB",
    },
    {
      no: 13,
      kode: "STI2114",
      mataKuliah: "Algoritma dan Struktur Data",
      sks: 2,
      semester: 2,
      keterangan: "",
      dokumen: "#",
      ukuran: "2.2 MB",
    },
    {
      no: 14,
      kode: "STI2107",
      mataKuliah: "Matematika Diskrit",
      sks: 3,
      semester: 2,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.9 MB",
    },
    {
      no: 15,
      kode: "STI2109",
      mataKuliah: "Sistem Operasi",
      sks: 3,
      semester: 2,
      keterangan: "",
      dokumen: "#",
      ukuran: "2.4 MB",
    },
    {
      no: 16,
      kode: "HULM1252",
      mataKuliah: "Bahasa Inggris II",
      sks: 3,
      semester: 2,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.6 MB",
    },
    {
      no: 17,
      kode: "STI2211",
      mataKuliah: "Praktikum Basis Data I",
      sks: 1,
      semester: 2,
      keterangan: "",
      dokumen: "#",
      ukuran: "900 KB",
    },
    {
      no: 18,
      kode: "STI3223",
      mataKuliah: "Praktikum Pemrograman II",
      sks: 1,
      semester: 3,
      keterangan: "",
      dokumen: "#",
      ukuran: "1.1 MB",
    },
    {
      no: 19,
      kode: "STI8360",
      mataKuliah: "Sistem Tertanam",
      sks: 2,
      semester: 3,
      keterangan: "MATA KULIAH PILIHAN",
      dokumen: "#",
      ukuran: "2.3 MB",
    },
    {
      no: 20,
      kode: "STI3116",
      mataKuliah: "Statistika dan Probabilitas",
      sks: 3,
      semester: 3,
      keterangan: "",
      dokumen: "#",
      ukuran: "2.0 MB",
    },
  ]

  const rpsHighlights = [
    {
      title: "Dokumen Pembelajaran",
      description:
        "RPS menjadi acuan pelaksanaan pembelajaran pada setiap mata kuliah.",
      icon: FileText,
    },
    {
      title: "Informasi Mata Kuliah",
      description:
        "Mahasiswa dapat melihat kode, nama mata kuliah, SKS, semester, dan dokumen terkait.",
      icon: BookOpenCheck,
    },
    {
      title: "Akses Lebih Mudah",
      description:
        "Fitur pencarian dan pagination membantu pengguna menemukan RPS dengan lebih cepat.",
      icon: Search,
    },
  ]

  const filteredData = rpsData.filter((rps) => {
    const keyword = searchTerm.toLowerCase()

    return (
      rps.mataKuliah.toLowerCase().includes(keyword) ||
      rps.kode.toLowerCase().includes(keyword) ||
      (rps.keterangan || "").toLowerCase().includes(keyword) ||
      String(rps.semester).includes(keyword) ||
      String(rps.sks).includes(keyword)
    )
  })

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleSearch = (event) => {
    setSearchTerm(event.target.value)
    setCurrentPage(1)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

 const detailRows = selectedFile
  ? [
      { label: "Mata Kuliah", value: selectedFile.mataKuliah },
      { label: "Kode", value: selectedFile.kode },
      { label: "SKS", value: selectedFile.sks },
      { label: "Semester", value: selectedFile.semester },
      { label: "Tipe File", value: "PDF Document (.pdf)" },
      { label: "Ukuran File", value: selectedFile.ukuran },
    ]
  : []

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />

      <section className="min-h-screen w-full overflow-hidden bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-wrap items-center gap-3 text-2xl font-normal text-black sm:text-3xl lg:text-4xl">
            <h2>Layanan</h2>

            <div className="h-7 w-px bg-black sm:h-8" />

            <h2>Rencana Pembelajaran Semester</h2>
          </div>

          <div className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 flex flex-col gap-4 rounded-xl border border-[#00A6D6]/20 bg-[#00A6D6]/10 p-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A6D6] text-white">
                <Target size={24} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#00A6D6] sm:text-xl">
                  Rencana Pembelajaran Semester
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#1f1f1f] sm:text-base">
                  RPS berisi rancangan pembelajaran setiap mata kuliah yang
                  digunakan sebagai acuan dalam proses perkuliahan pada Program
                  Studi Teknologi Informasi ULM.
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-7 text-[#1f1f1f] sm:text-base sm:leading-8">
              <p>
                Rencana Pembelajaran Semester (RPS) merupakan dokumen penting
                yang memuat informasi pembelajaran, capaian, materi, metode,
                serta rancangan evaluasi pada setiap mata kuliah.
              </p>

              <p>
                Melalui halaman ini, mahasiswa dapat mencari dan melihat daftar
                RPS berdasarkan kode mata kuliah, nama mata kuliah, SKS,
                semester, maupun keterangan tertentu.
              </p>
            </div>

            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                  <GraduationCap size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-black sm:text-xl">
                    Informasi RPS
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    Daftar RPS disusun agar mahasiswa lebih mudah menemukan
                    dokumen pembelajaran yang dibutuhkan.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {rpsHighlights.map((item) => {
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
              <FileText size={24} />
            </div>

            <h5 className="break-words text-lg font-bold uppercase leading-tight text-black sm:text-xl">
              Daftar Rencana Pembelajaran Semester
            </h5>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Berikut data Rencana Pembelajaran Semester tiap mata kuliah pada
              Program Studi Teknologi Informasi ULM.
            </p>
          </div>

          <div className="mx-auto mt-8 w-full max-w-6xl rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-black">
                  Total Data: {filteredData.length}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Menampilkan {paginatedData.length} data pada halaman{" "}
                  {totalPages === 0 ? 0 : currentPage} dari {totalPages}
                </p>
              </div>

              <div className="flex h-11 w-full items-center rounded-xl bg-[#f1f5f9] px-4 sm:max-w-xs">
                <input
                  type="text"
                  placeholder="Cari RPS..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="w-full bg-transparent text-sm text-black outline-none placeholder:text-[#8b98a7]"
                />

                <Search size={16} className="shrink-0 text-[#7b8794]" />
              </div>
            </div>

            <div className="w-full overflow-x-auto pb-2">
              <table className="w-full min-w-[900px] border-collapse text-black">
                <thead className="bg-[#f8fafc]">
                  <tr className="border-b border-[#cfd6df]">
                    <th className="px-3 py-4 text-left text-xs font-bold">
                      No.
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-bold">
                      Kode Mata Kuliah
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-bold">
                      Nama Mata Kuliah
                    </th>
                    <th className="px-3 py-4 text-center text-xs font-bold">
                      SKS
                    </th>
                    <th className="px-3 py-4 text-center text-xs font-bold">
                      Semester
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-bold">
                      Keterangan
                    </th>
                    <th className="px-3 py-4 text-center text-xs font-bold">
                      Dokumen RPS
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedData.map((rps, index) => (
                    <tr
                      key={rps.no}
                      className={`border-b border-[#d7dde5] transition-colors duration-200 hover:bg-[#f8fafc] ${
                        index % 2 === 0 ? "bg-white" : "bg-[#fffdf9]"
                      }`}
                    >
                      <td className="px-3 py-5 text-xs">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                      </td>

                      <td className="px-3 py-5 text-xs font-semibold text-black">
                        {rps.kode}
                      </td>

                      <td className="px-3 py-5 text-xs font-medium">
                        {rps.mataKuliah}
                      </td>

                      <td className="px-3 py-5 text-center text-xs">
                        {rps.sks}
                      </td>

                      <td className="px-3 py-5 text-center text-xs">
                        {rps.semester}
                      </td>

                      <td className="px-3 py-5 text-xs">
                        {rps.keterangan ? (
                          <span className="inline-flex rounded-full bg-[#00A6D6]/10 px-3 py-1 text-[11px] font-semibold text-[#00A6D6]">
                            {rps.keterangan}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>

                      <td className="px-3 py-5 text-center">
                        <button
                          type="button"
                          onClick={() => setSelectedFile(rps)}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#00A6D6] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#008fbb]"
                        >
                          <Download size={14} />
                          Unduh RPS
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredData.length === 0 && (
                    <tr>
                      <td
                        colSpan="7"
                        className="px-3 py-10 text-center text-sm text-gray-500"
                      >
                        Data tidak ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex justify-center py-4">
              <div className="flex h-10 overflow-hidden rounded-full border border-[#aeb8c4]">
                <button
                  type="button"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="flex w-20 items-center justify-center bg-[#eef1f5] text-[#6b7785] transition hover:bg-[#e2e8f0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className="flex w-20 items-center justify-center bg-[#00A6D6] text-white transition hover:bg-[#008fbb] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#00A6D6]/10 text-[#00A6D6]">
                  <FileText size={22} />
                </div>

                <h2 className="text-xl font-semibold text-black">
                  Detail File RPS
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Informasi dokumen sebelum diunduh
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedFile(null)}
                className="rounded-full p-1 text-black transition hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-3 text-sm text-black">
              {detailRows.map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between gap-4 rounded-xl bg-[#f8fafc] px-4 py-3"
                >
                  <span className="font-semibold">{row.label}</span>
                  <span className="text-right">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedFile(null)}
                className="rounded-xl border border-gray-300 px-4 py-2 text-sm text-black transition hover:bg-gray-50"
              >
                Batal
              </button>

              <a
                href={selectedFile.dokumen}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-[#00A6D6] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#008fbb]"
              >
                <Download size={15} />
                Unduh File
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default Rps