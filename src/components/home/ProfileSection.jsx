import CampusImage from "../../assets/ft-smart-campus.jpg"

function ProfileSection() {
  return (
    <section className="w-full overflow-hidden bg-white font-jakarta lg:h-[465px]">
      <div className="relative mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:h-full lg:px-0 lg:py-0">

        {/* Mobile & tablet layout */}
        <div className="grid grid-cols-1 gap-8 lg:hidden">
          <div>
            <h2 className="mb-5 text-3xl font-extrabold leading-tight text-[#222222]">
              Profil Program Studi
            </h2>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#666666]">
              <p>
                Program Studi Teknologi Informasi (Prodi TI) Universitas Lambung
                Mangkurat merupakan program studi yang berada di bawah Fakultas
                Teknik Universitas Lambung Mangkurat. Program Studi Teknologi
                Informasi bertujuan untuk mencetak lulusan yang mempunyai
                kompetensi di bidang Manajemen Teknologi Informasi dan Big Data
                guna mencapai tujuan untuk menerapkan keilmuan bidang teknologi
                informasi di bidang lingkungan lahan basah.
              </p>

              <p>
                Tujuan didirikannya Program Studi Teknologi Informasi ini adalah
                sebagai salah satu wujud dari peran aktif Universitas Lambung
                Mangkurat dalam pendidikan tinggi nasional. ULM melihat bidang
                komputer dan teknologi informasi adalah bidang yang perlu dibangun
                pondasi keilmuannya di lingkungan ULM. Prodi Teknologi Informasi
                Fakultas Teknik Universitas Lambung Mangkurat secara resmi berdiri
                pada tahun 2014 sesuai dengan SK Penyelenggaraan No. 541/E/O/2014.
              </p>
            </div>
          </div>

          <img
            src={CampusImage}
            alt="Profil Program Studi"
            className="h-[220px] w-full rounded-xl object-cover sm:h-[300px]"
          />
        </div>

        {/* Desktop layout sesuai desain lama */}
        <div className="hidden lg:block">
          {/* Text kiri */}
          <div className="absolute left-[64px] top-[88px] w-[650px]">
            <h2 className="mb-[34px] text-[32px] font-extrabold leading-none text-[#222222]">
              Profil Program Studi
            </h2>

            <p className="text-[15px] leading-[18px] text-[#666666]">
              Program Studi Teknologi Informasi (Prodi TI) Universitas Lambung
              Mangkurat merupakan program studi yang berada di bawah Fakultas
              Teknik Universitas Lambung Mangkurat. Program Studi Teknologi
              Informasi bertujuan untuk mencetak lulusan yang mempunyai
              kompetensi di bidang Manajemen Teknologi Informasi dan Big Data
              guna mencapai tujuan untuk menerapkan keilmuan bidang teknologi
              informasi di bidang lingkungan lahan basah.
            </p>

            <p className="mt-[24px] text-[15px] leading-[18px] text-[#666666]">
              Tujuan didirikannya Program Studi Teknologi Informasi ini adalah
              sebagai salah satu wujud dari peran aktif Universitas Lambung
              Mangkurat dalam pendidikan tinggi nasional. ULM melihat bidang
              komputer dan teknologi informasi adalah bidang yang perlu dibangun
              pondasi keilmuannya di lingkungan ULM. Prodi Teknologi Informasi
              Fakultas Teknik Universitas Lambung Mangkurat secara resmi berdiri
              pada tahun 2014 sesuai dengan SK Penyelenggaraan No. 541/E/O/2014.
            </p>
          </div>

          {/* Gambar kanan */}
          <img
            src={CampusImage}
            alt="Profil Program Studi"
            className="absolute right-[15px] top-[95px] h-[255px] w-[610px]"
          />
        </div>

      </div>
    </section>
  )
}

export default ProfileSection