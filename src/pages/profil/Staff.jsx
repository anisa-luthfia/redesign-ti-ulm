import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

import Andryan from "../../assets/staff-andryan.png"
import Nurul from "../../assets/staff-nurul.png"
import Yuslena from "../../assets/staff-yuslena.png"
import Muti from "../../assets/staff-muti.png"
import Rusliansyah from "../../assets/staff-rusliansyah.jpg"
import Alkaff from "../../assets/staff-alkaff.jpg"
import Helda from "../../assets/staff-helda.jpg"
import Fadliyanur from "../../assets/staff-fadliyanur.jpg"
import Fajrian from "../../assets/staff-fajrian.jpg"
import Bahit from "../../assets/staff-bahit.jpg"
import Mujaddid from "../../assets/staff-mujaddid.jpg"
import Irham from "../../assets/staff-irham.jpg"
import Erika from "../../assets/staff-erika.jpg"
import Eka from "../../assets/staff-eka.jpg"
import Rendy from "../../assets/staff-rendy.jpg"

function Staff() {
  const staffData = [
    {
      image: Andryan,
      sinta: "6731386",
      nama: "Andreyan Rizky Baskara, S.Kom., M.Kom",
      nidn: "0003079303",
      jabatan: "Lektor",
      tugas: "Koordinator Program Studi",
      bidang: "Teknologi Informasi",
    },
    {
      image: Nurul,
      sinta: "6714358",
      nama: "Nurul Fathanah Mustamin, S.Pd., M.T.",
      nidn: "0025109102",
      jabatan: "Lektor",
      tugas: "Sekretaris Program Studi",
      bidang: "Kecerdasan Buatan / Pengenalan Pola",
    },
    {
      image: Yuslena,
      sinta: "53347",
      nama: "Dr. Ir. Yuslena Sari, S.Kom., M.Kom",
      nidn: "0020118403",
      jabatan: "Lektor",
      tugas: "Sekretaris Lembaga Penelitian dan Pengabdian Masyarakat",
      bidang: "AI/Pencitraan Digital/Pengenalan Pola/Jaringan Syaraf Tiruan",
    },
    {
      image: Muti,
      sinta: "6884186",
      nama: "Muti’a Maulida, S.Kom., M.T.I",
      nidn: "1127108801",
      jabatan: "Lektor",
      tugas: "Kepala Laboratorium Manajemen Teknologi Informasi",
      bidang: "Teknik Sistem Informasi / Antarmuka Manusia dan Mesin",
    },
    {
      image: Rusliansyah,
      sinta: "6660866",
      nama: "Ir. RUSLIANSYAH, M.Sc.",
      nidn: "0031016302",
      jabatan: "Lektor",
      tugas: "Kepala Laboratorium Big Data",
      bidang: "Geoteknik - Teknik Fondasi",
    },
    {
      image: Alkaff,
      sinta: "268475",
      nama: "Ir. Muhammad Alkaff, S.Kom., M.Kom., Ph.D.",
      nidn: "0013068601",
      jabatan: "Lektor Kepala",
      tugas: "Koordinator Minat Bakat Mahasiswa",
      bidang: "AI / Reinforcement Learning",
    },
    {
      image: Helda,
      sinta: "6131105",
      nama: "Helda Yunita, S.Kom., M.Kom.",
      nidn: "1119069101",
      jabatan: "Lektor",
      tugas: "Pengelola Jurnal",
      bidang: "Teknik Sistem Informasi / Antarmuka Manusia dan Mesin",
    },
    {
      image: Fadliyanur,
      sinta: "6825085",
      nama: "FADLIYANUR, S.Pd.I., M.Pd",
      nidn: "8874111019",
      jabatan: "Tenaga Pengajar",
      tugas: "Pengelola Jurnal",
      bidang: "Umum",
    },
    {
      image: Fajrian,
      sinta: "6796323",
      nama: "Muhammad Fajrian Noor, S.Kom., M.Kom",
      nidn: "1109119101",
      jabatan: "Asisten Ahli",
      tugas: "Pengelola Jurnal",
      bidang: "Multimedia, Big Data, Cyber Security",
    },
    {
      image: Bahit,
      sinta: "6732505",
      nama: "Muhammad Bahit, S.Kom., M.Eng",
      nidn: "0016048903",
      jabatan: "Lektor",
      tugas: "Pengelola Jurnal",
      bidang: "-",
    },
    {
      image: Mujaddid,
      sinta: "6957237",
      nama: "Achmad Mujaddid Islami, S.Kom., M.Kom",
      nidn: "004277667130193",
      jabatan: "Tenaga Pengajar",
      tugas: "-",
      bidang: "AI / Machine Learning / Big Data",
    },
    {
      image: Irham,
      sinta: "6957238",
      nama: "Irham Maulani Abdul Gani, S.Kom., M.Kom",
      nidn: "8363775676130183",
      jabatan: "Tenaga Pengajar",
      tugas: "-",
      bidang: "Big Data, Web",
    },
    {
      image: Erika,
      sinta: "6957239",
      nama: "Erika Maulidiya, S.Kom., M.Kom",
      nidn: "1951778679230082",
      jabatan: "Tenaga Pengajar",
      tugas: "-",
      bidang: "AI, Machine Learning, Big Data",
    },
    {
      image: Eka,
      sinta: "6118895",
      nama: "Eka Setya Wijaya",
      nidn: "0008058205",
      jabatan: "Lektor",
      tugas: "Kepala Laboratorium Komputer Dasar",
      bidang: "Jarkomdat",
    },
    {
      image: Rendy,
      sinta: "-",
      nama: "Rendy Oktafianto, S.Kom",
      nidn: "-",
      jabatan: "Staf Teknis",
      tugas: "Pengadministrasian",
      bidang: "Teknik Informatika",
    },
  ]

  const renderStaffInfo = (label, value, className = "") => (
    <>
      <p className="font-semibold">{label}</p>
      <p className={`break-words ${className}`}>{value}</p>
    </>
  )

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">

        {/* Title */}
        <div className="flex flex-wrap items-center gap-3 text-2xl font-normal text-black sm:text-3xl lg:text-4xl">
          <h2>Profil</h2>

          <div className="h-7 w-px bg-black sm:h-8" />

          <h2>Staff Pengajar</h2>
        </div>

        {/* Staff Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {staffData.map((staff) => (
            <div
              key={staff.nama}
              className="rounded-2xl border border-[#d7dde5] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex flex-col gap-5 sm:flex-row">

                {/* Image */}
                <div className="shrink-0">
                  <img
                    src={staff.image}
                    alt={staff.nama}
                    className="h-[160px] w-[120px] rounded-xl border border-gray-200 object-cover"
                  />

                  <a
                    href={
                      staff.sinta !== "-"
                        ? `https://sinta.kemdikbud.go.id/authors/profile/${staff.sinta}`
                        : "#"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-3 block rounded-lg bg-[#f3f6fa] px-3 py-2 text-center text-xs text-black transition hover:bg-[#e8eef7] ${
                      staff.sinta === "-"
                        ? "pointer-events-none opacity-60"
                        : ""
                    }`}
                  >
                    <span className="font-semibold">ID SINTA</span>
                    <br />

                    <span className="text-[#4b7bec]">
                      {staff.sinta}
                    </span>
                  </a>
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1 text-sm leading-relaxed text-black">
                  <div className="grid grid-cols-[95px_1fr] gap-x-3 gap-y-3">
                    {renderStaffInfo("Nama", staff.nama, "font-medium")}

                    {renderStaffInfo("NIDN", staff.nidn)}

                    <p className="font-semibold">Jabatan</p>

                    <div>
                      <p>{staff.jabatan}</p>

                      {staff.tugas !== "-" && (
                        <p className="mt-1 break-words font-semibold text-[#4b7bec]">
                          {staff.tugas}
                        </p>
                      )}
                    </div>

                    {renderStaffInfo("Bidang", staff.bidang)}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default Staff