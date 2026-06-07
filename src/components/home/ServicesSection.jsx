import { Link } from "react-router-dom"

const services = [
  {
    title: "KURIKULUM",
    desc: "Kurikulum Program Studi Teknologi Informasi ULM",
    path: "/layanan/kurikulum",
  },
  {
    title: "CPL OBE",
    desc: "CPL OBE TI ULM",
    path: "/layanan/cpl-obe",
  },
  {
    title: "CPL KKNI",
    desc: "CPL KKNI Prodi TI ULM",
    path: "/layanan/cpl-kkni",
  },
  {
    title: "CPL OBE - CPL KKNI",
    desc: "CPL OBE - CPL KKNI Prodi TI ULM",
    path: "/layanan/cpl-obe-cpl-kkni",
  },
  {
    title: "LABORATORIUM KOMPUTER",
    desc: "Lab. Big Data, Lab. Manajemen TI, Lab. Komdas",
    path: "/layanan/laboratorium-komputer",
  },
  {
    title: "JTI ULM",
    desc: "Jurnal Teknologi Informasi Universitas Lambung Mangkurat (JTULM)",
    path: "/layanan/jti-ulm",
  },
  {
    title: "RPS",
    desc: "Rencana Pembelajaran Semester (RPS) pada Program Studi Teknologi Informasi ULM",
    path: "/layanan/rps",
  },
  {
    title: "BAHAN BACAAN",
    desc: "Bahan Bacaan Program Studi Teknologi Informasi ULM",
    path: "/layanan/bahan-bacaan",
  },
]

function ServicesSection() {
  return (
    <section className="w-full overflow-hidden bg-white font-jakarta lg:h-[1048px] lg:pt-[48px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-0 lg:py-0">

        {/* Mobile & Tablet */}
        <div className="lg:hidden">
          <h2 className="text-center text-3xl font-extrabold leading-tight text-black sm:text-4xl">
            LAYANAN DI PROGRAM STUDI TEKNOLOGI INFORMASI,
            <br />
            FAKULTAS TEKNIK, ULM
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex min-h-[240px] flex-col rounded-[22px] bg-white px-6 pt-8 shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
              >
                <h3 className="text-center text-xl font-extrabold leading-tight text-black">
                  {service.title}
                </h3>

                <p className="mt-6 text-center text-[14px] leading-relaxed text-[#7a7a7a]">
                  {service.desc}
                </p>

                <Link
                  to={service.path}
                  className="mt-auto mb-7 mt-8 inline-flex h-[38px] w-[170px] items-center justify-center self-center rounded-[12px] bg-[#00A6D6] text-[13px] font-semibold text-white transition hover:bg-[#008fbb]"
                >
                  Baca Selengkapnya
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden lg:block">
          <h2 className="mx-auto w-[900px] text-center text-[28px] font-extrabold leading-[1.25] text-black">
            LAYANAN DI PROGRAM STUDI TEKNOLOGI INFORMASI,
            <br />
            FAKULTAS TEKNIK, ULM
          </h2>

          <div className="mt-[58px] flex flex-wrap justify-center gap-x-[70px] gap-y-[42px]">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex h-[228px] w-[360px] flex-col items-center rounded-[22px] bg-white px-[28px] pt-[32px] shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
              >
                <h3 className="text-center text-[18px] font-extrabold leading-[1.15] text-black">
                  {service.title}
                </h3>

                <p className="mt-[38px] text-center text-[14px] leading-[20px] text-[#7a7a7a]">
                  {service.desc}
                </p>

                <Link
                  to={service.path}
                  className="mt-auto mb-[28px] inline-flex h-[38px] w-[170px] items-center justify-center rounded-[12px] bg-[#00A6D6] text-[13px] font-semibold text-white transition hover:bg-[#008fbb]"
                >
                  Baca Selengkapnya
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default ServicesSection