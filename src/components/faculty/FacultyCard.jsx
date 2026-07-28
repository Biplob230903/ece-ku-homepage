import { Mail, GraduationCap, Star } from 'lucide-react'
import Reveal from '../common/Reveal'

/**
 * Faculty photo is intentionally an initials avatar, not an image — no
 * real faculty photos were provided, and fabricating headshots would
 * misrepresent real people. Swap in a real `photoUrl` field + <img> once
 * official photos are available.
 */
export default function FacultyCard({ faculty, delay = 0 }) {
  return (
    <Reveal
      delay={delay}
      className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated dark:border-white/10 dark:bg-primary-900"
    >
      <div className="flex items-start gap-4">
        <span
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary-900 font-display text-lg font-bold text-white dark:bg-accent-teal"
          aria-hidden="true"
        >
          {faculty.initials}
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-semibold text-neutral-900 dark:text-white">
            {faculty.name}
          </h3>
          <p className="text-sm text-accent-teal">{faculty.designation}</p>
          {faculty.isChair && (
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-accent-amber">
              <Star size={12} fill="currentColor" /> Discipline Chairperson
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 text-sm text-neutral-500 dark:text-neutral-400">
        <GraduationCap size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" />
        <span>{faculty.education}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {faculty.researchInterest.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600 dark:bg-white/10 dark:text-neutral-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        href={`mailto:${faculty.email}`}
        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary-900 transition-colors hover:text-accent-teal dark:text-white"
      >
        <Mail size={15} strokeWidth={1.75} />
        {faculty.email}
      </a>
    </Reveal>
  )
}
