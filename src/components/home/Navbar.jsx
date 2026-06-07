import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Search, ChevronDown, Menu, X } from "lucide-react"

import LogoTI from "../../assets/logo-ti-ulm.png"
import { beritaData } from "../../dataBerita/beritaData"

function Navbar() {
  const { pathname: currentPath } = useLocation()
  const navigate = useNavigate()

  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const layananItems = [
    { name: "Kurikulum", path: "/layanan/kurikulum" },
    { name: "CPL OBE", path: "/layanan/cpl-obe" },
    { name: "CPL KKNI", path: "/layanan/cpl-kkni" },
    { name: "CPL OBE - CPL KKNI", path: "/layanan/cpl-obe-cpl-kkni" },
    { name: "Laboratorium Komputer", path: "/layanan/laboratorium-komputer" },
    { name: "JTI ULM", path: "/layanan/jti-ulm" },
    { name: "Bahan Bacaan", path: "/layanan/bahan-bacaan" },
    { name: "RPS", path: "/layanan/rps" },
  ]

  const beritaItems = [
    { name: "Indeks Berita", path: "/berita" },
    { name: "Penelitian", path: "/berita/penelitian" },
    { name: "Kegiatan", path: "/berita/kegiatan" },
  ]

  const profilItems = [
    { name: "Program Studi", path: "/profil/program-studi" },
    { name: "Staff", path: "/profil/staff" },
  ]

  const searchPages = [
    {
      title: "Beranda",
      path: "/",
      category: "Halaman",
      description: "Halaman utama Website Teknologi Informasi ULM",
      keywords:
        "home utama hero layanan profil berita teknologi informasi ulm fakultas teknik",
    },
    {
      title: "Indeks Berita",
      path: "/berita",
      category: "Berita",
      description: "Daftar seluruh berita Program Studi Teknologi Informasi",
      keywords:
        "berita indeks artikel informasi terbaru kegiatan penelitian pengumuman views tanggal administrator",
    },
    {
      title: "Berita Penelitian",
      path: "/berita/penelitian",
      category: "Berita",
      description: "Daftar berita kategori penelitian",
      keywords:
        "penelitian riset publikasi dosen mahasiswa jurnal ilmiah teknologi informasi",
    },
    {
      title: "Berita Kegiatan",
      path: "/berita/kegiatan",
      category: "Berita",
      description: "Daftar berita kategori kegiatan",
      keywords:
        "kegiatan acara seminar workshop mahasiswa prodi teknologi informasi",
    },
    {
      title: "Kurikulum",
      path: "/layanan/kurikulum",
      category: "Layanan",
      description: "Informasi kurikulum Program Studi Teknologi Informasi",
      keywords:
        "kurikulum mata kuliah semester diagram alur studi wajib pilihan psti",
    },
    {
      title: "CPL OBE",
      path: "/layanan/cpl-obe",
      category: "Layanan",
      description: "Capaian Pembelajaran Lulusan berbasis OBE",
      keywords:
        "cpl obe outcome based education capaian pembelajaran lulusan profil lulusan mata kuliah",
    },
    {
      title: "CPL KKNI",
      path: "/layanan/cpl-kkni",
      category: "Layanan",
      description: "Capaian Pembelajaran Lulusan berdasarkan KKNI",
      keywords:
        "cpl kkni sikap keterampilan umum keterampilan khusus pengetahuan capaian pembelajaran lulusan",
    },
    {
      title: "CPL OBE - CPL KKNI",
      path: "/layanan/cpl-obe-cpl-kkni",
      category: "Layanan",
      description: "Matriks hubungan CPL OBE dan CPL KKNI",
      keywords:
        "matriks cpl obe kkni hubungan capaian pembelajaran outcome based learning",
    },
    {
      title: "Laboratorium Komputer",
      path: "/layanan/laboratorium-komputer",
      category: "Layanan",
      description: "Informasi laboratorium komputer Program Studi Teknologi Informasi",
      keywords:
        "laboratorium komputer lab big data manajemen teknologi informasi komputer dasar fasilitas praktikum jaringan",
    },
    {
      title: "JTI ULM",
      path: "/layanan/jti-ulm",
      category: "Layanan",
      description: "Jurnal Teknologi Informasi Universitas Lambung Mangkurat",
      keywords:
        "jti ulm jurnal teknologi informasi sinta road issn garuda mendeley grammarly turnitin",
    },
    {
      title: "Bahan Bacaan",
      path: "/layanan/bahan-bacaan",
      category: "Layanan",
      description: "Daftar sumber bahan bacaan dan ebook teknologi informasi",
      keywords:
        "bahan bacaan ebook buku gratis goalkicker pdf drive free tech books free books center",
    },
    {
      title: "RPS",
      path: "/layanan/rps",
      category: "Layanan",
      description: "Rencana Pembelajaran Semester Program Studi Teknologi Informasi",
      keywords:
        "rps rencana pembelajaran semester mata kuliah sks aljabar kalkulus pemrograman basis data sistem operasi pilihan",
    },
    {
      title: "Profil Program Studi",
      path: "/profil/program-studi",
      category: "Profil",
      description: "Profil Program Studi Teknologi Informasi ULM",
      keywords:
        "profil program studi visi misi kompetensi lulusan sejarah teknologi informasi fakultas teknik ulm",
    },
    {
      title: "Staff Pengajar",
      path: "/profil/staff",
      category: "Profil",
      description: "Daftar staff pengajar Program Studi Teknologi Informasi",
      keywords:
        "staff dosen pengajar nidn sinta jabatan bidang ilmu andryan nurul yuslena muti alkaff",
    },
    {
      title: "Unduhan",
      path: "/unduhan",
      category: "Unduhan",
      description: "Dokumen dan file yang dapat diunduh",
      keywords:
        "unduhan download dokumen file kalender akademik pedoman pkl ukuran file",
    },
    {
      title: "Kontak",
      path: "/kontak",
      category: "Kontak",
      description: "Alamat, email, nomor telepon, dan form kontak TI ULM",
      keywords:
        "kontak alamat email telepon whatsapp maps banjarmasin fakultas teknik ti ulm",
    },
  ]

  const searchItems = [
    ...searchPages,
    ...beritaData.map((news) => ({
      title: news.title,
      path: `/berita/detail/${news.id}`,
      category:
        news.category === "penelitian"
          ? "Berita Penelitian"
          : "Berita Kegiatan",
      description: news.excerpt,
      image: news.image,
      keywords: `${news.title} ${news.excerpt} ${news.author || ""} ${
        news.date || ""
      } ${news.category || ""}`,
    })),
  ]

  const filteredSearch = searchItems.filter((item) => {
    const keyword = searchTerm.toLowerCase()

    return (
      item.title.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword) ||
      item.category.toLowerCase().includes(keyword) ||
      item.keywords?.toLowerCase().includes(keyword)
    )
  })

  const closeMenu = () => {
    setIsOpen(false)
    setOpenDropdown(null)
  }

  const closeSearch = () => {
    setSearchOpen(false)
    setSearchTerm("")
  }

  const goToSearchResult = (path) => {
    closeMenu()
    closeSearch()
    navigate(path)
  }

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        closeSearch()
      }
    }

    window.addEventListener("keydown", handleEsc)

    return () => {
      window.removeEventListener("keydown", handleEsc)
    }
  }, [])

  const navLinkClass = (active) =>
    active
      ? "font-semibold text-[#00A6D6]"
      : "font-normal text-black transition hover:text-[#00A6D6]"

  const DropdownMenu = ({ label, name, active, items }) => {
    const isDropdownOpen = openDropdown === name

    return (
      <div className="group relative">
        <button
          type="button"
          onClick={() => setOpenDropdown(isDropdownOpen ? null : name)}
          className={`flex w-full items-center justify-between gap-[5px] ${navLinkClass(active)}`}
        >
          {label}
          <ChevronDown size={15} />
        </button>

        <div className="invisible absolute left-0 top-[28px] z-50 hidden w-[240px] rounded-[8px] bg-white py-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100 lg:block">
          {items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-4 py-2 text-[14px] hover:bg-gray-100 hover:text-[#00A6D6] ${
                currentPath === item.path
                  ? "font-semibold text-[#00A6D6]"
                  : "font-normal text-black"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {isDropdownOpen && (
          <div className="mt-3 space-y-1 rounded-xl bg-white/70 p-2 lg:hidden">
            {items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={`block rounded-lg px-3 py-2 text-sm ${
                  currentPath === item.path
                    ? "bg-white font-semibold text-[#00A6D6]"
                    : "font-normal text-black hover:bg-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      <header className="sticky top-0 z-50 h-[80px] w-full bg-[#f5a338] font-jakarta shadow-sm lg:h-[100px]">
        <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-[38px]">
          <Link to="/" onClick={closeMenu} className="shrink-0">
            <img
              src={LogoTI}
              alt="Logo TI ULM"
              className="h-[36px] w-[130px] object-contain"
            />
          </Link>

          <div className="hidden h-[46px] items-center gap-[28px] lg:flex">
            <nav className="flex items-center gap-[26px] text-[16px]">
              <Link to="/" className={navLinkClass(currentPath === "/")}>
                Beranda
              </Link>

              <DropdownMenu
                label="Berita"
                name="berita"
                active={currentPath.includes("/berita")}
                items={beritaItems}
              />

              <DropdownMenu
                label="Layanan"
                name="layanan"
                active={currentPath.includes("/layanan")}
                items={layananItems}
              />

              <DropdownMenu
                label="Profil"
                name="profil"
                active={currentPath.includes("/profil")}
                items={profilItems}
              />

              <Link
                to="/unduhan"
                className={navLinkClass(currentPath.includes("/unduhan"))}
              >
                Unduhan
              </Link>

              <Link
                to="/kontak"
                className={navLinkClass(currentPath.includes("/kontak"))}
              >
                Kontak
              </Link>
            </nav>

            <div className="h-[24px] w-px bg-black/35" />

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-[46px] items-center gap-[10px] rounded-[12px] bg-white px-[18px] text-[15px] font-medium shadow-sm transition hover:bg-gray-100"
            >
              <Search size={18} />
              Cari
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black shadow-sm lg:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="border-t border-black/10 bg-[#f5a338] px-4 pb-5 pt-3 lg:hidden">
            <nav className="mx-auto flex w-full max-w-7xl flex-col gap-4 text-base">
              <Link
                to="/"
                onClick={closeMenu}
                className={navLinkClass(currentPath === "/")}
              >
                Beranda
              </Link>

              <DropdownMenu
                label="Berita"
                name="berita"
                active={currentPath.includes("/berita")}
                items={beritaItems}
              />

              <DropdownMenu
                label="Layanan"
                name="layanan"
                active={currentPath.includes("/layanan")}
                items={layananItems}
              />

              <DropdownMenu
                label="Profil"
                name="profil"
                active={currentPath.includes("/profil")}
                items={profilItems}
              />

              <Link
                to="/unduhan"
                onClick={closeMenu}
                className={navLinkClass(currentPath.includes("/unduhan"))}
              >
                Unduhan
              </Link>

              <Link
                to="/kontak"
                onClick={closeMenu}
                className={navLinkClass(currentPath.includes("/kontak"))}
              >
                Kontak
              </Link>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-medium shadow-sm"
              >
                <Search size={18} />
                Cari
              </button>
            </nav>
          </div>
        )}
      </header>

      {searchOpen && (
        <div
          className="fixed inset-0 z-[999] bg-black/50 px-4 py-10"
          onClick={closeSearch}
        >
          <div
            className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
            onMouseLeave={closeSearch}
          >
            <div className="flex items-center gap-3">
              <Search size={20} className="text-[#00A6D6]" />

              <input
                type="text"
                autoFocus
                placeholder="Cari halaman atau berita..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="h-12 flex-1 border-none text-base outline-none"
              />

              <button
                type="button"
                onClick={closeSearch}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-500 hover:bg-gray-100"
              >
                Tutup
              </button>
            </div>

            {searchTerm && (
              <div className="mt-5 max-h-[420px] overflow-y-auto">
                {filteredSearch.length > 0 ? (
                  <div className="space-y-3">
                    {filteredSearch.map((item) => (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => goToSearchResult(item.path)}
                        className="flex w-full gap-4 rounded-xl p-3 text-left hover:bg-gray-100"
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-20 w-24 shrink-0 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-lg bg-[#e9edf2] px-2 text-center text-xs font-bold text-[#00A6D6]">
                            {item.category}
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="mb-1 text-xs font-semibold text-[#00A6D6]">
                            {item.category}
                          </p>

                          <h3 className="break-words text-sm font-bold leading-snug text-black">
                            {item.title}
                          </h3>

                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-600">
                            {item.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="py-8 text-center text-sm text-gray-500">
                    Data tidak ditemukan.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar