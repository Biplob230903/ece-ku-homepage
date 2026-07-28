import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../common/Reveal'
import auditorium from '../../assets/images/hero/hero-01-auditorium.jpg'

export default function Welcome() {
  return (
    <section className="bg-neutral-50 py-24 dark:bg-primary-950 sm:py-28">
      <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <Reveal className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-teal">
            Welcome to ECE
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Shaping the Engineers of Tomorrow
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-500 dark:text-neutral-400">
            The Discipline of Electronics &amp; Communication Engineering at Khulna University
            trains students to design, analyze, and innovate across electronics, communication
            systems, and signal processing — combining strong theoretical foundations with
            hands-on laboratory and project experience.
          </p>
          <Link
            to="/about"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary-900 transition-colors hover:text-accent-teal dark:text-white"
          >
            Learn more about us
            <ArrowRight
              size={16}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="relative lg:col-span-7">
          <div className="overflow-hidden rounded-2xl shadow-elevated">
            <img
              src={auditorium}
              alt="Faculty and students of the ECE Discipline gathered at a departmental event"
              className="h-[320px] w-full object-cover sm:h-[420px]"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 flex flex-col rounded-2xl bg-white px-6 py-4 shadow-glass dark:bg-primary-900 sm:-left-6">
            <span className="font-display text-2xl font-bold text-primary-900 dark:text-white">
              Est. Khulna University
            </span>
            <span className="text-sm text-neutral-500 dark:text-neutral-400">
              Advancing ECE education &amp; research
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
