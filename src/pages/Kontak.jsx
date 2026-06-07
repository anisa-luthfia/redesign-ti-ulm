import { useState } from "react"
import {
  AlertCircle,
  CheckCircle,
  Mail,
  MapPin,
  PhoneCall,
  Send,
  X,
} from "lucide-react"

import Navbar from "../components/home/Navbar"
import Footer from "../components/home/Footer"

function Kontak() {
  const emailTujuan = "ti@ulm.ac.id"

  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    subject: "",
    pesan: "",
  })

  const [popup, setPopup] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const contactInfo = {
    address:
      "Jl. Brigjen H. Hasan Basri Jl. Kayu Tangi, Pangeran, Kec. Banjarmasin Utara, Kota Banjarmasin, Kalimantan Selatan 70123",
    mapsUrl:
      "https://maps.google.com/maps?q=Faculty%20of%20Engineering%2C%20Lambung%20Mangkurat%20University&ll=-3.296048878038564,114.58696755767248&z=18&output=embed",
    phones: ["05113304405", "6281953777679"],
    emails: [emailTujuan, "tiulm@gmail.com"],
  }

  const socialLinks = [
    {
      label: "Facebook",
      url: "https://www.facebook.com/",
      text: "f",
      className: "bg-[#4267B2]",
    },
    {
      label: "Twitter",
      url: "https://twitter.com/",
      text: "t",
      className: "bg-[#1DA1F2]",
    },
    {
      label: "Instagram",
      url: "https://www.instagram.com/",
      text: "i",
      className: "bg-[#E4405F]",
    },
  ]

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const resetForm = () => {
    setFormData({
      nama: "",
      email: "",
      subject: "",
      pesan: "",
    })
  }

  const showPopup = (type, title, message) => {
    setPopup({
      type,
      title,
      message,
    })
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const isFormEmpty =
      !formData.nama ||
      !formData.email ||
      !formData.subject ||
      !formData.pesan

    if (isFormEmpty) {
      showPopup(
        "error",
        "Form belum lengkap",
        "Mohon isi semua field sebelum mengirim pesan."
      )

      return
    }

    if (!isValidEmail(formData.email)) {
      showPopup(
        "error",
        "Email tidak valid",
        "Mohon masukkan alamat email yang benar."
      )

      return
    }

    setIsLoading(true)

    setTimeout(() => {
      const subject = encodeURIComponent(formData.subject)

      const body = encodeURIComponent(
        `Nama: ${formData.nama}\nEmail: ${formData.email}\n\nPesan:\n${formData.pesan}`
      )

      window.location.href = `mailto:${emailTujuan}?subject=${subject}&body=${body}`

      setIsLoading(false)

      showPopup(
        "success",
        "Email berhasil disiapkan",
        "Aplikasi email Anda akan terbuka dengan pesan yang sudah terisi."
      )

      resetForm()
    }, 700)
  }

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />

      <main className="w-full">
        <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">

          {/* Title */}
          <div className="flex flex-wrap items-center gap-3 text-2xl font-normal text-black sm:text-3xl lg:text-4xl">
            <h2>Kontak</h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">

            {/* Contact Form */}
            <div>
              <h2 className="mb-6 text-lg font-bold uppercase text-black sm:text-xl">
                HUBUNGI KAMI
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <input
                    type="text"
                    name="nama"
                    placeholder="Nama Lengkap"
                    value={formData.nama}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl bg-[#e8ebee] px-5 text-sm text-black outline-none placeholder:text-[#9aa3ad]"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl bg-[#e8ebee] px-5 text-sm text-black outline-none placeholder:text-[#9aa3ad]"
                  />
                </div>

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="h-12 w-full rounded-xl bg-[#e8ebee] px-5 text-sm text-black outline-none placeholder:text-[#9aa3ad]"
                />

                <textarea
                  name="pesan"
                  placeholder="Pesan"
                  value={formData.pesan}
                  onChange={handleChange}
                  className="h-32 w-full resize-none rounded-xl bg-[#e8ebee] px-5 py-4 text-sm text-black outline-none placeholder:text-[#9aa3ad]"
                />

                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#4b7bec] px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-[#3867d6] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Send size={16} />
                  {isLoading ? "Mengirim..." : "Kirim Email"}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="mb-8 text-xl font-bold text-black sm:text-2xl">
                Kontak Kami
              </h2>

              <div className="space-y-8 text-sm leading-relaxed text-black">

                {/* Address */}
                <div className="flex gap-4">
                  <MapPin size={38} className="shrink-0 text-[#00A6D6]" />

                  <a
                    href="https://maps.google.com/?q=Fakultas+Teknik+Universitas+Lambung+Mangkurat"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-words transition hover:text-[#4b7bec]"
                  >
                    {contactInfo.address}
                  </a>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <PhoneCall size={36} className="shrink-0 text-[#00A6D6]" />

                  <div>
                    {contactInfo.phones.map((phone, index) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className={`block hover:text-[#4b7bec] ${
                          index > 0 ? "mt-1" : ""
                        }`}
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <Mail size={36} className="shrink-0 text-[#00A6D6]" />

                  <div>
                    {contactInfo.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="block hover:text-[#4b7bec]"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-white ${social.className}`}
                    >
                      <span className="text-sm font-bold">{social.text}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="h-[260px] w-full overflow-hidden sm:h-[320px] lg:h-[420px]">
          <iframe
            title="Lokasi Fakultas Teknik ULM Banjarmasin"
            src={contactInfo.mapsUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </main>

      {popup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            {/* Popup Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-3">
                {popup.type === "success" ? (
                  <CheckCircle
                    size={26}
                    className="shrink-0 text-green-500"
                  />
                ) : (
                  <AlertCircle
                    size={26}
                    className="shrink-0 text-red-500"
                  />
                )}

                <div>
                  <h2 className="text-lg font-semibold text-black">
                    {popup.title}
                  </h2>

                  <p className="mt-1 text-sm leading-relaxed text-gray-600">
                    {popup.message}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPopup(null)}
                className="rounded-full p-1 text-black hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* Popup Action */}
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPopup(null)}
                className="rounded-xl bg-[#4b7bec] px-5 py-2 text-sm font-medium text-white hover:bg-[#3867d6]"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default Kontak