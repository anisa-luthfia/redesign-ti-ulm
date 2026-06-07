import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Download,
  FileArchive,
  Search,
  X,
} from "lucide-react"

import Navbar from "../components/home/Navbar"
import Footer from "../components/home/Footer"

function Unduhan() {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedFile, setSelectedFile] = useState(null)

  const itemsPerPage = 5

  const unduhanData = [
    {
      no: 1,
      judul: "walet2",
      keterangan: "berita2",
      file: "#",
      ukuran: "1.2 MB",
    },
    {
      no: 2,
      judul: "Pedoman PRA-SKRIPSI Dan SKRIPSI",
      keterangan:
        "Pedoman PRA-SKRIPSI Dan SKRIPSI Pada Program Studi Teknologi Informasi ULM",
      file: "#",
      ukuran: "950 KB",
    },
    {
      no: 3,
      judul: "Kurikulum Program Studi Teknologi Informasi",
      keterangan:
        "Mata kuliah wajib dan pilihan Program Studi Teknologi Informasi (PSTI), dijabarkan sebagai alur ideal yang diambil oleh mahasiswa. Struktur mata kuliah ini dijabarkan ke dalam semester-semester yang diuraikan sebagaimana mestinya.",
      file: "#",
      ukuran: "2.4 MB",
    },
    {
      no: 4,
      judul: "Kalender Akademik 2025",
      keterangan:
        "Berikut informasi terkait Kalender Akademik TA. 2025-2026, diharapkan seluruh mahasiswa dapat memperhatikan dan mematuhi semua kegiatan yang telah direncanakan pada jadwal tersebut dengan sebaik-baiknya.",
      file: "#",
      ukuran: "2.6 MB",
    },
    {
      no: 5,
      judul: "Pedoman PKL",
      keterangan: "Pedoman PKL Pada Program Studi Teknologi Informasi ULM",
      file: "#",
      ukuran: "1.8 MB",
    },
  ]

  const filteredData = unduhanData.filter((file) => {
    const keyword = searchTerm.toLowerCase()

    return (
      file.judul.toLowerCase().includes(keyword) ||
      file.keterangan.toLowerCase().includes(keyword)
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
        { label: "Judul", value: selectedFile.judul },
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
            <h2>Unduhan</h2>
          </div>

          <p className="mt-20 text-sm font-bold text-black sm:text-base">
            Berikut data file yang dapat anda unduh
          </p>

          <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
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
                  placeholder="Cari file..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="w-full bg-transparent text-sm text-black outline-none placeholder:text-[#8b98a7]"
                />

                <Search size={16} className="shrink-0 text-[#7b8794]" />
              </div>
            </div>

            <div className="w-full overflow-x-auto pb-2">
              <table className="w-full min-w-[760px] border-collapse text-black">
                <thead className="bg-[#f8fafc]">
                  <tr className="border-b border-[#cfd6df]">
                    <th className="w-[70px] px-3 py-4 text-left text-xs font-bold">
                      No.
                    </th>
                    <th className="w-[230px] px-3 py-4 text-left text-xs font-bold">
                      Judul
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-bold">
                      Keterangan
                    </th>
                    <th className="w-[150px] px-3 py-4 text-center text-xs font-bold">
                      Unduh
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedData.map((file, index) => (
                    <tr
                      key={file.no}
                      className={`border-b border-[#d7dde5] transition-colors duration-200 hover:bg-[#f8fafc] ${
                        index % 2 === 0 ? "bg-white" : "bg-[#fffdf9]"
                      }`}
                    >
                      <td className="px-3 py-5 text-xs">
                        {(currentPage - 1) * itemsPerPage + index + 1}
                      </td>

                      <td className="px-3 py-5 text-xs font-semibold text-black">
                        {file.judul}
                      </td>

                      <td className="px-3 py-5 text-xs leading-relaxed">
                        {file.keterangan}
                      </td>

                      <td className="px-3 py-5 text-center">
                        <button
                          type="button"
                          onClick={() => setSelectedFile(file)}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#00A6D6] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#008fbb]"
                        >
                          <Download size={14} />
                          Unduh
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredData.length === 0 && (
                    <tr>
                      <td
                        colSpan="4"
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
                  <FileArchive size={22} />
                </div>

                <h2 className="text-xl font-semibold text-black">
                  Detail File Unduhan
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Informasi file sebelum diunduh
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

              <div className="rounded-xl bg-[#f8fafc] px-4 py-3">
                <p className="font-semibold">Keterangan</p>

                <p className="mt-1 leading-7 text-gray-600">
                  {selectedFile.keterangan}
                </p>
              </div>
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
                href={selectedFile.file}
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

export default Unduhan