import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import { RESEARCH_AREAS } from '../../data/research'

export default function ResearchHighlights() {
  return (
    <section className="bg-white py-24 dark:bg-primary-950 sm:py-28">
      <div className="mx-auto max-w-container px-6 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow="Research"
          title="Research Highlights"
          subtitle="Faculty and students at the ECE Discipline pursue research across a broad range of electronics and communication technologies."
          className="mx-auto max-w-2xl"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_AREAS.slice(0, 3).map((area, i) => {
            const Icon = area.icon
            return (
              <Reveal
                key={area.id}
                delay={i * 0.08}
                className="group rounded-2xl border border-neutral-200 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated dark:border-white/10 dark:bg-primary-900"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-teal/10 text-accent-teal">
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-neutral-900 dark:text-white">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {area.description}
                </p>
                <Link
                  to="/research"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-teal"
                >
                  Learn more
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 rounded-full border border-primary-900 px-6 py-3 text-sm font-semibold text-primary-900 transition-colors hover:bg-primary-900 hover:text-white dark:border-white/30 dark:text-white dark:hover:bg-white/10"
          >
            View All Research Areas
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
