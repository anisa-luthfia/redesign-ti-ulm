import { Mail, MapPin, Phone } from "lucide-react"

function Footer() {
  return (
    <footer className="w-full overflow-hidden bg-black font-jakarta text-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">

        {/* Mobile & Tablet */}
        <div className="lg:hidden">
          <h2 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-[-1px] text-white sm:text-4xl">
            Program Studi Teknologi Informasi,
            <br />
            Fakultas Teknik, ULM
          </h2>

          <div className="mt-8 space-y-5 text-sm text-cyan-200 sm:text-base">

            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-1 shrink-0" />

              <p>
                Jl. Brigjen H. Hasan Basri, Kayu Tangi, Banjarmasin
              </p>
            </div>

            <a
              href="tel:05113304405"
              className="flex items-center gap-3 transition hover:text-white"
            >
              <Phone size={18} className="shrink-0" />
              <p>05113304405</p>
            </a>

            <a
              href="mailto:ti@ulm.ac.id"
              className="flex items-center gap-3 transition hover:text-white"
            >
              <Mail size={18} className="shrink-0" />
              <p>ti@ulm.ac.id</p>
            </a>

          </div>
        </div>

        {/* Desktop */}
        <div className="hidden lg:block">
          <h2 className="w-[760px] text-[40px] font-extrabold leading-[1.15] tracking-[-1px] text-white">
            Program Studi Teknologi Informasi,
            <br />
            Fakultas Teknik, ULM
          </h2>

          <div className="mt-8 space-y-5 text-cyan-200">

            <div className="flex items-start gap-3">
  <MapPin size={18} className="mt-1 shrink-0" />

  <a
    href="https://maps.google.com/?q=Fakultas+Teknik+Universitas+Lambung+Mangkurat"
    target="_blank"
    rel="noopener noreferrer"
    className="transition hover:text-white"
  >
    Jl. Brigjen H. Hasan Basri, Kayu Tangi, Banjarmasin
  </a>
</div>

            <a
              href="tel:05113304405"
              className="flex items-center gap-3 transition hover:text-white"
            >
              <Phone size={18} className="shrink-0" />
              <p>05113304405</p>
            </a>

            <a
              href="mailto:ti@ulm.ac.id"
              className="flex items-center gap-3 transition hover:text-white"
            >
              <Mail size={18} className="shrink-0" />
              <p>ti@ulm.ac.id</p>
            </a>

          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer