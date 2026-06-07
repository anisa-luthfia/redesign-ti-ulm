import { useState } from "react"
import { Link } from "react-router-dom"

import { CalendarDays, ChevronDown, Eye, User } from "lucide-react"

import { beritaData } from "../../dataBerita/beritaData"

function PenelitianList() {
  const [filterOpen, setFilterOpen] = useState(false)
  const [filter, setFilter] = useState("Tanggal")

  const filterOptions = ["Populer", "Tanggal"]

  const penelitianBerita = beritaData.filter(
    (news) => news.category === "penelitian"
  )

  const getDateValue = (news) => {
    return new Date(news.uploadDate || news.date).getTime()
  }

  const getViewValue = (news) => {
    return Number(news.views || news.popular || 0)
  }

  const sortedBerita = [...penelitianBerita].sort((a, b) => {
    if (filter === "Populer") {
      return getViewValue(b) - getViewValue(a)
    }

    return getDateValue(b) - getDateValue(a)
  })

  const handleFilterChange = (selectedFilter) => {
    setFilter(selectedFilter)
    setFilterOpen(false)
  }

  return (
    <section className="min-h-screen w-full overflow-hidden bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-wrap items-center gap-3 text-2xl font-normal text-black sm:text-3xl lg:text-4xl">
          <h2>Berita</h2>

          <div className="h-7 w-px bg-black sm:h-8" />

          <h2>Penelitian</h2>
        </div>

        <div className="relative mt-6 flex justify-start sm:justify-end">
          <button
            type="button"
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex h-12 w-full max-w-[230px] items-center justify-between rounded-2xl bg-[#e9edf2] px-5 text-base font-normal text-[#6b7280]"
          >
            <span>{filter}</span>

            <ChevronDown
              size={22}
              strokeWidth={3}
              className={`text-[#7b8794] transition ${
                filterOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {filterOpen && (
            <div className="absolute left-0 top-[58px] z-50 w-full max-w-[230px] rounded-xl bg-white py-2 shadow-lg sm:left-auto sm:right-0">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleFilterChange(option)}
                  className={`block w-full px-5 py-3 text-left text-sm hover:bg-gray-100 hover:text-[#00A6D6] ${
                    filter === option ? "text-[#00A6D6]" : "text-black"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-8">
          {sortedBerita.map((news) => (
            <article
              key={news.id}
              className="grid grid-cols-1 gap-5 border-b border-gray-200 pb-8 last:border-b-0 md:grid-cols-[280px_1fr] lg:grid-cols-[330px_1fr] lg:gap-7"
            >
              <Link
                to={`/berita/detail/${news.id}`}
                className="block w-full overflow-hidden rounded-lg"
              >
                <img
                  src={news.image}
                  alt={news.title}
                  className="h-[220px] w-full object-cover transition duration-300 hover:scale-105 md:h-[210px] lg:h-[220px]"
                />
              </Link>

              <div className="w-full min-w-0">
                <Link to={`/berita/detail/${news.id}`}>
                  <h3 className="break-words text-xl font-bold leading-tight text-[#222] transition hover:text-[#00A6D6] sm:text-2xl lg:text-3xl">
                    {news.title}
                  </h3>
                </Link>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#00A6D6]">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={15} className="shrink-0" />
                    <span>{news.date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <User size={15} className="shrink-0" />
                    <span>{news.author}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Eye size={15} className="shrink-0" />
                    <span>{getViewValue(news)} views</span>
                  </div>
                </div>

                <p className="mt-5 max-w-3xl break-words text-sm leading-relaxed text-[#666] sm:text-base">
                  {news.excerpt}
                </p>

                <Link
                  to={`/berita/detail/${news.id}`}
                  className="mt-5 inline-flex h-[40px] items-center justify-center rounded-[12px] bg-[#00A6D6] px-5 text-sm font-semibold text-white transition hover:bg-[#008fbb]"
                >
                  Baca Selengkapnya
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PenelitianList