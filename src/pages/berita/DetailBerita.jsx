import { Link, useParams } from "react-router-dom"
import { ArrowLeft, CalendarDays, User } from "lucide-react"

import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"

import { beritaData } from "../../dataBerita/beritaData"

function DetailBerita() {
  const { id } = useParams()
  const berita = beritaData.find((news) => news.id === id)

  if (!berita) {
    return (
      <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
        <Navbar />

        <main className="flex min-h-[500px] flex-col items-center justify-center gap-5 px-4 text-center">
          <h1 className="text-2xl font-bold text-black sm:text-3xl">
            Berita Tidak Ditemukan
          </h1>

          <Link
            to="/berita"
            className="text-sm font-semibold text-[#00A6D6] transition hover:text-[#84b547]"
          >
            Kembali ke Berita
          </Link>
        </main>

        <Footer />
      </div>
    )
  }

  const renderContent = (content, index) => {
    if (typeof content === "string") {
      return (
        <p
          key={index}
          className="mb-6 break-words text-left text-base leading-relaxed sm:text-justify sm:text-lg"
        >
          {content}
        </p>
      )
    }

    if (content.type === "heading") {
      return (
        <h2
          key={index}
          className="mb-4 mt-10 break-words text-2xl font-extrabold leading-tight text-black sm:text-3xl"
        >
          {content.value}
        </h2>
      )
    }

    if (content.type === "paragraph") {
      return (
        <p
          key={index}
          className="mb-6 break-words text-left text-base leading-relaxed sm:text-justify sm:text-lg"
        >
          {content.value}
        </p>
      )
    }

    if (content.type === "image") {
      return (
        <figure key={index} className="my-10">
          <div className="w-full overflow-hidden rounded-xl">
            <img
              src={content.value}
              alt={content.caption || berita.title}
              className="mx-auto max-h-[520px] w-full object-contain"
            />
          </div>

          {content.caption && (
            <figcaption className="mt-3 px-2 text-center text-sm italic leading-relaxed text-[#666]">
              {content.caption}
            </figcaption>
          )}
        </figure>
      )
    }

    return null
  }

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />

      <main className="w-full">
        <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">

          {/* Back Link */}
          <Link
            to="/berita"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#00A6D6] transition hover:text-[#84b547]"
          >
            <ArrowLeft size={18} className="shrink-0" />
            Kembali ke Berita
          </Link>

          {/* Main Image */}
          <div className="mb-8 w-full overflow-hidden rounded-2xl">
            <img
              src={berita.image}
              alt={berita.title}
              className="h-[240px] w-full object-cover sm:h-[340px] lg:h-[430px]"
            />
          </div>

          {/* Title */}
          <h1 className="mb-5 break-words text-3xl font-extrabold leading-tight text-black sm:text-4xl lg:text-5xl">
            {berita.title}
          </h1>

          {/* Meta */}
          <div className="mb-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#77a84f]">
            <div className="flex items-center gap-2">
              <CalendarDays size={17} className="shrink-0" />
              <span>{berita.date}</span>
            </div>

            <div className="flex items-center gap-2">
              <User size={17} className="shrink-0" />
              <span>{berita.author}</span>
            </div>
          </div>

          {/* Article Content */}
          <div className="text-[#444]">
            {berita.content.map((content, index) =>
              renderContent(content, index)
            )}
          </div>

        </article>
      </main>

      <Footer />
    </div>
  )
}

export default DetailBerita