import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

import FtSmartCampus from "../../assets/ft-smart-campus.jpg"

function ProgramStudi() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">

        {/* Title */}
        <div className="flex flex-wrap items-center gap-3 text-2xl font-normal text-black sm:text-3xl lg:text-4xl">
          <h2>Profil</h2>

          <div className="h-7 w-px bg-black sm:h-8" />

          <h2>Program Studi</h2>
        </div>

        {/* Image */}
        <div className="mx-auto mt-10 flex w-full max-w-4xl justify-center overflow-hidden rounded-2xl shadow-sm">
          <img
            src={FtSmartCampus}
            alt="FT Smart Campus"
            className="w-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="mx-auto mt-10 max-w-5xl space-y-5 text-sm leading-relaxed text-[#1f1f1f] sm:text-base">
          <p>
            Program Studi Teknologi Informasi (Prodi TI) Universitas Lambung
            Mangkurat merupakan program studi yang berada di bawah Fakultas
            Teknik Universitas Lambung Mangkurat. Program Studi Teknologi
            Informasi bertujuan untuk mencetak lulusan yang mempunyai kompetensi
            di bidang Manajemen Teknologi Informasi dan Big Data guna mencapai
            tujuan untuk menerapkan keilmuan bidang teknologi informasi di bidang
            lingkungan lahan basah.
          </p>

          <p>
            Tujuan didirikannya Program Studi Teknologi Informasi ini adalah
            sebagai salah satu wujud dari peran aktif Universitas Lambung
            Mangkurat dalam pendidikan tinggi nasional. ULM melihat bidang
            komputer dan teknologi informasi adalah bidang yang perlu dibangun
            pondasi keilmuannya di lingkungan ULM.
          </p>

          <p>
            Prodi Teknologi Informasi Fakultas Teknik Universitas Lambung
            Mangkurat secara resmi berdiri pada tahun 2014 sesuai dengan SK
            Penyelenggaraan No. 54/E/O/2014.
          </p>

          {/* Vision */}
          <div className="rounded-2xl border border-[#d7dde5] bg-[#f8fafc] p-5">
            <h3 className="text-lg font-bold text-black">
              Visi Program Studi
            </h3>

            <p className="mt-3 leading-relaxed text-[#1f1f1f]">
              “Menjadi Program Studi Teknologi Informasi yang terkemuka dan
              berdaya saing di tingkat nasional dalam penerapan keilmuan
              teknologi informasi di bidang lingkungan lahan basah pada tahun
              2027”.
            </p>
          </div>

          {/* Mission */}
          <div className="rounded-2xl border border-[#d7dde5] bg-white p-5 shadow-sm">
            <h3 className="text-lg font-bold text-black">
              Misi Program Studi
            </h3>

            <ol className="mt-4 list-decimal space-y-3 pl-5 text-[#1f1f1f]">
              <li>
                Menyelenggarakan pendidikan berkualitas dan relevan di bidang
                teknologi informasi yang dikhususkan pada Big Data dan
                Manajemen Teknologi Informasi.
              </li>

              <li>
                Melaksanakan penelitian yang menerapkan keilmuan teknologi
                informasi di bidang lingkungan lahan basah.
              </li>

              <li>
                Menyelenggarakan pengabdian kepada masyarakat untuk
                mengaplikasikan inovasi teknologi informasi yang bermanfaat
                bagi masyarakat.
              </li>

              <li>
                Menjalin kemitraan dan kerja sama dengan berbagai pihak dalam
                rangka pelaksanaan Tridharma Perguruan Tinggi.
              </li>
            </ol>
          </div>

          {/* Graduate Competence */}
          <div className="rounded-2xl border border-[#d7dde5] bg-white p-5 shadow-sm">
            <h3 className="text-lg font-bold text-black">
              Kompetensi Lulusan
            </h3>

            <p className="mt-3 leading-relaxed text-[#1f1f1f]">
              Kompetensi pada Prodi TI yaitu mencetak para Sarjana Komputer
              yang mampu mengkaji dan menyelesaikan permasalahan kompleks di
              bidang teknologi informasi serta mendesain dan mengimplementasikan
              teknologi yang tepat sebagai solusi, berkomunikasi secara efektif,
              profesional, kolaboratif, dan berkarakter waja sampai kaputing
              sebagai ciri khas lulusan Universitas Lambung Mangkurat.
            </p>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default ProgramStudi