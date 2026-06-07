import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { beritaData } from "../../dataBerita/beritaData"

function Hero() {
  const heroNews = beritaData.slice(0, 3)
  const [activeIndex, setActiveIndex] = useState(0)

  const currentSlide = heroNews[activeIndex]

  const goToNextSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === heroNews.length - 1 ? 0 : prevIndex + 1
    )
  }

  const goToPrevSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? heroNews.length - 1 : prevIndex - 1
    )
  }

  useEffect(() => {
    const slideInterval = setInterval(goToNextSlide, 5000)

    return () => clearInterval(slideInterval)
  }, [heroNews.length])

  const renderDots = () => (
    <div className="flex gap-[12px]">
      {heroNews.map((_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => setActiveIndex(index)}
          aria-label={`Slide ${index + 1}`}
          className={`h-[10px] w-[10px] rounded-full transition ${
            activeIndex === index ? "bg-[#00A6D6]" : "bg-gray-300"
          }`}
        />
      ))}
    </div>
  )

  const renderSlideButton = (direction) => {
    const isPrev = direction === "prev"

    return (
      <button
        type="button"
        onClick={isPrev ? goToPrevSlide : goToNextSlide}
        aria-label={isPrev ? "Slide sebelumnya" : "Slide berikutnya"}
        className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#00A6D6] text-white opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100 hover:scale-105 hover:bg-[#008fbb]"
      >
        {isPrev ? (
          <ChevronLeft size={20} strokeWidth={2.5} />
        ) : (
          <ChevronRight size={20} strokeWidth={2.5} />
        )}
      </button>
    )
  }

  return (
    <section className="group w-full overflow-hidden bg-white font-jakarta lg:h-[510px]">
      <div className="relative mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:h-full lg:px-0 lg:pb-14 lg:pt-[44px]">
        
        {/* Mobile & tablet */}
        <div className="grid grid-cols-1 gap-8 lg:hidden">
          <div>
            <p className="text-[13px] font-medium text-[#1f2937]">
              Berita Terbaru Program Studi Teknologi Informasi
            </p>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-[-0.8px] text-[#1b2237] sm:text-4xl">
              {currentSlide.title}
            </h1>

            <p className="mt-5 text-[15px] leading-relaxed text-[#6b7280]">
              {currentSlide.excerpt}
            </p>

            <Link
              to={`/berita/detail/${currentSlide.id}`}
              className="mt-7 inline-flex h-[44px] w-[202px] items-center justify-center rounded-[14px] bg-[#00A6D6] text-[14px] font-semibold text-white transition hover:bg-[#008fbb]"
            >
              Baca Selengkapnya
            </Link>
          </div>

          <div className="w-full overflow-hidden rounded-2xl sm:rounded-tl-[56px]">
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="h-[240px] w-full object-cover sm:h-[340px]"
            />
          </div>

          <div className="flex items-center justify-center gap-5">
            {renderSlideButton("prev")}
            {renderDots()}
            {renderSlideButton("next")}
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden h-full items-start justify-between gap-6 lg:flex">
          <div className="w-full max-w-[680px] pl-10 xl:pl-16">
            <p className="text-[13px] font-medium text-[#1f2937]">
              Berita Terbaru Program Studi Teknologi Informasi
            </p>

            <h1 className="mt-[34px] text-[30px] font-extrabold leading-[1.28] tracking-[-0.8px] text-[#1b2237]">
              {currentSlide.title}
            </h1>

            <p className="mt-[24px] text-[15px] leading-[30px] text-[#6b7280]">
              {currentSlide.excerpt}
            </p>

            <Link
              to={`/berita/detail/${currentSlide.id}`}
              className="mt-[30px] inline-flex h-[44px] w-[202px] items-center justify-center rounded-[14px] bg-[#00A6D6] text-[14px] font-semibold text-white transition hover:bg-[#008fbb]"
            >
              Baca Selengkapnya
            </Link>
          </div>

          <div className="absolute right-[-70px] top-[44px] h-[400px] w-[649px] overflow-hidden rounded-tl-[72px]">
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="h-full w-full object-cover transition duration-500"
            />
          </div>

          <div className="absolute bottom-[18px] left-1/2 z-20 flex w-max -translate-x-1/2 items-center gap-5">
            {renderSlideButton("prev")}
            {renderDots()}
            {renderSlideButton("next")}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero