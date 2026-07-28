import { useState, useMemo } from 'react'
import { BookOpen, FolderKanban } from 'lucide-react'
import useMeta from '../hooks/useMeta'
import PageBanner from '../components/common/PageBanner'
import SectionHeading from '../components/common/SectionHeading'
import Reveal from '../components/common/Reveal'
import Badge from '../components/common/Badge'
import FilterTabs from '../components/common/FilterTabs'
import { RESEARCH_AREAS, PUBLICATIONS, PROJECTS } from '../data/research'

const PUBLICATION_TYPES = ['All', 'Journal', 'Conference']

export default function Research() {
  useMeta(
    'Research',
    'Research areas, publications, and ongoing projects at the Discipline of Electronics & Communication Engineering, Khulna University.'
  )

  const [pubType, setPubType] = useState('All')

  const filteredPublications = useMemo(
    () => PUBLICATIONS.filter((p) => pubType === 'All' || p.type === pubType),
    [pubType]
  )

  return (
    <>
      <PageBanner
        eyebrow="Research"
        title="Research at ECE"
        subtitle="Faculty-led research spanning communication systems, VLSI design, signal processing, and renewable energy."
      />

      {/* Research Areas */}
      <section className="bg-white py-20 dark:bg-primary-950 sm:py-24">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <SectionHeading eyebrow="Focus Areas" title="Research Areas" />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_AREAS.map((area, i) => {
              const Icon = area.icon
              return (
                <Reveal
                  key={area.id}
                  delay={(i % 3) * 0.08}
                  className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-primary-900"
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
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="bg-neutral-50 py-20 dark:bg-primary-900 sm:py-24">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <SectionHeading
            eyebrow="Recent Output"
            title="Publications"
            action={<FilterTabs options={PUBLICATION_TYPES} active={pubType} onChange={setPubType} />}
          />
          <div className="mt-10 flex flex-col gap-4">
            {filteredPublications.map((pub, i) => (
              <Reveal
                key={pub.id}
                delay={i * 0.04}
                className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-primary-950 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <BookOpen size={18} className="mt-0.5 shrink-0 text-accent-teal" />
                  <div>
                    <h3 className="font-display text-sm font-semibold leading-snug text-neutral-900 dark:text-white sm:text-base">
                      {pub.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                      {pub.authors} &middot; <em>{pub.venue}</em>
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2 sm:pl-4">
                  <Badge tone={pub.type === 'Journal' ? 'teal' : 'navy'}>{pub.type}</Badge>
                  <span className="text-sm font-medium text-neutral-400">{pub.year}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="bg-white py-20 dark:bg-primary-950 sm:py-24">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <SectionHeading eyebrow="Ongoing & Completed" title="Research Projects" />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROJECTS.map((project, i) => (
              <Reveal
                key={project.id}
                delay={i * 0.08}
                className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-primary-900"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-amber/15 text-accent-amber">
                  <FolderKanban size={24} strokeWidth={1.75} />
                </span>
                <Badge tone={project.status === 'Ongoing' ? 'teal' : 'neutral'} className="mt-5 w-fit">
                  {project.status}
                </Badge>
                <h3 className="mt-3 font-display text-lg font-semibold text-neutral-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {project.summary}
                </p>
                <p className="mt-4 border-t border-neutral-100 pt-4 text-sm text-neutral-500 dark:border-white/10 dark:text-neutral-400">
                  Project Lead: <span className="font-medium text-neutral-800 dark:text-neutral-200">{project.lead}</span>
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
