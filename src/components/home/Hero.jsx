import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '../common/Button'
import { HERO_SLIDES } from '../../data/heroSlides'

import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const EASE = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  // useState instead of useRef so Swiper re-reads the element after first render
  const [prevEl, setPrevEl] = useState(null)
  const [nextEl, setNextEl] = useState(null)

  const scrollToNext = () => {
    document.getElementById('welcome')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-primary-950"
    >
      {/* Left / right arrows rendered BEFORE Swiper so the DOM elements
          exist before Swiper's onBeforeInit fires */}
      <button
        ref={setPrevEl}
        type="button"
        aria-label="Previous slide"
        className="group absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-colors duration-200 hover:bg-white/20 sm:left-6 sm:h-12 sm:w-12"
      >
        <ChevronLeft size={22} strokeWidth={1.75} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
      </button>
      <button
        ref={setNextEl}
        type="button"
        aria-label="Next slide"
        className="group absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-colors duration-200 hover:bg-white/20 sm:right-6 sm:h-12 sm:w-12"
      >
        <ChevronRight size={22} strokeWidth={1.75} className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>

      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1000}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={{ prevEl, nextEl }}
        loop
        allowTouchMove
        className="hero-swiper absolute inset-0 h-full w-full"
      >
        {HERO_SLIDES.map((slide) => (
          <SwiperSlide key={slide.id} className="hero-slide relative h-full w-full">
            <img
              src={slide.image}
              alt={slide.alt}
              className="h-full w-full object-cover"
              style={{ objectPosition: slide.focal }}
              loading="eager"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-primary-950/60 via-primary-950/50 to-primary-950/60"
              aria-hidden="true"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Content overlay */}
      <div className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="pointer-events-auto mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.h1
            variants={item}
            className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            <span className="block">Electronics and Communication Engineering</span>
            <span className="block">Khulna University</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            Innovating Today, Leading Tomorrow
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button as="link" href="/about" variant="primary">
              Explore Department
            </Button>
            <Button as="link" href="/contact" variant="secondary">
              Contact Us
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToNext}
        aria-label="Scroll to next section"
        className="absolute inset-x-0 bottom-8 z-10 mx-auto flex w-fit flex-col items-center gap-2 text-white/70 transition-colors hover:text-white"
      >
        <span className="hidden text-[11px] font-medium uppercase tracking-[0.14em] sm:block">
          Scroll
        </span>
        <span className={prefersReducedMotion ? '' : 'animate-bounce-slow'}>
          <ChevronDown size={22} strokeWidth={1.75} />
        </span>
      </button>
    </section>
  )
}
