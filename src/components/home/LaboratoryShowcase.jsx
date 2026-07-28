import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { LABS } from '../../data/labs'

import 'swiper/css'
import 'swiper/css/navigation'

export default function LaboratoryShowcase() {
  const [prevEl, setPrevEl] = useState(null)
  const [nextEl, setNextEl] = useState(null)

  return (
    <section className="bg-neutral-50 py-24 dark:bg-primary-900 sm:py-28">
      <div className="mx-auto max-w-container px-6 lg:px-12">
        <SectionHeading
          eyebrow="Facilities"
          title="Laboratory Showcase"
          subtitle="Modern, well-equipped laboratories supporting hands-on learning and research."
          action={
            <div className="flex items-center gap-2">
              <Link
                to="/laboratories"
                className="mr-2 hidden text-sm font-semibold text-accent-teal sm:inline-flex"
              >
                View All Laboratories
              </Link>
              <button
                ref={setPrevEl}
                type="button"
                aria-label="Previous laboratory"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                ref={setNextEl}
                type="button"
                aria-label="Next laboratory"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          }
        />

        <div className="mt-10">
          <Swiper
            modules={[Navigation]}
            navigation={{ prevEl, nextEl }}
            spaceBetween={20}
            slidesPerView={1.15}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
            }}
            className="!overflow-visible"
          >
            {LABS.map((lab) => (
              <SwiperSlide key={lab.id}>
                <Link
                  to="/laboratories"
                  className="group relative block h-80 overflow-hidden rounded-2xl shadow-soft transition-shadow duration-300 hover:shadow-elevated"
                >
                  <img
                    src={lab.image}
                    alt={lab.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-950/20 to-transparent" />
                  <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                    {lab.capacity}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-display text-lg font-semibold text-white">{lab.name}</h3>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
