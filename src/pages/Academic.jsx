import { FileText, Download, CalendarDays, GraduationCap } from 'lucide-react'
import useMeta from '../hooks/useMeta'
import PageBanner from '../components/common/PageBanner'
import SectionHeading from '../components/common/SectionHeading'
import Reveal from '../components/common/Reveal'
import Accordion from '../components/common/Accordion'
import { PROGRAMS, CURRICULUM_SEMESTERS, DOWNLOADS, ACADEMIC_CALENDAR } from '../data/programs'

export default function Academic() {
  useMeta(
    'Academic',
    'Programs, curriculum, downloads, and academic calendar for the Discipline of Electronics & Communication Engineering, Khulna University.'
  )

  return (
    <>
      <PageBanner
        eyebrow="Academics"
        title="Programs & Curriculum"
        subtitle="Explore our undergraduate and graduate programs, semester-wise curriculum, and academic resources."
      />

      {/* Programs */}
      <section className="bg-white py-20 dark:bg-primary-950 sm:py-24">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <SectionHeading eyebrow="Degrees Offered" title="Programs" />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROGRAMS.map((program, i) => (
              <Reveal
                key={program.id}
                delay={i * 0.08}
                className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-primary-900"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-teal/10 text-accent-teal">
                  <GraduationCap size={24} strokeWidth={1.75} />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.08em] text-accent-teal">
                  {program.level}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-neutral-900 dark:text-white">
                  {program.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {program.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 text-sm text-neutral-500 dark:border-white/10 dark:text-neutral-400">
                  <span>{program.duration}</span>
                  <span>{program.seats} seats</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="bg-neutral-50 py-20 dark:bg-primary-900 sm:py-24">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <SectionHeading
            eyebrow="B.Sc. Engineering"
            title="Curriculum"
            subtitle="Semester-wise course structure for the undergraduate program."
          />
          <div className="mt-10">
            <Accordion
              items={CURRICULUM_SEMESTERS}
              renderContent={(sem) => (
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {sem.courses.map((course) => (
                    <li
                      key={course}
                      className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal" />
                      {course}
                    </li>
                  ))}
                </ul>
              )}
            />
          </div>
        </div>
      </section>

      {/* Downloads + Calendar */}
      <section className="bg-white py-20 dark:bg-primary-950 sm:py-24">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:px-12">
          <div>
            <SectionHeading eyebrow="Resources" title="Downloads" />
            <div className="mt-8 flex flex-col gap-3">
              {DOWNLOADS.map((file, i) => (
                <Reveal
                  key={file.id}
                  delay={i * 0.05}
                  as="a"
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-white px-5 py-4 transition-colors hover:border-accent-teal dark:border-white/10 dark:bg-primary-900"
                >
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="shrink-0 text-accent-teal" />
                    <span className="text-sm font-medium text-neutral-800 dark:text-neutral-100">
                      {file.title}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-xs text-neutral-400">
                    <span>
                      {file.type} · {file.size}
                    </span>
                    <Download size={16} />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Key Dates" title="Academic Calendar" />
            <div className="mt-8 flex flex-col gap-1">
              {ACADEMIC_CALENDAR.map((event, i) => (
                <Reveal
                  key={event.id}
                  delay={i * 0.05}
                  className="flex items-center gap-4 border-b border-neutral-100 py-3.5 last:border-0 dark:border-white/10"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-teal/10 text-accent-teal">
                    <CalendarDays size={16} strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-neutral-800 dark:text-neutral-100">
                      {event.event}
                    </p>
                    <p className="text-xs text-neutral-400">{event.date}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
