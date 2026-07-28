import { Link } from 'react-router-dom'
import { ArrowRight, Bell } from 'lucide-react'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import Badge from '../common/Badge'
import { NOTICES } from '../../data/notices'

const CATEGORY_TONE = {
  Academic: 'teal',
  Exam: 'amber',
  Admission: 'navy',
  General: 'neutral',
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function LatestNotices() {
  const latest = NOTICES.slice(0, 5)

  return (
    <section className="bg-neutral-50 py-24 dark:bg-primary-900 sm:py-28">
      <div className="mx-auto max-w-container px-6 lg:px-12">
        <SectionHeading
          eyebrow="Stay Updated"
          title="Latest Notices"
          subtitle="Announcements, schedules, and updates from the ECE Discipline."
          action={
            <Link
              to="/notice"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-teal"
            >
              View All Notices
              <ArrowRight size={16} />
            </Link>
          }
        />

        <div className="mt-10 divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-soft dark:divide-white/10 dark:border-white/10 dark:bg-primary-950">
          {latest.map((notice, i) => (
            <Reveal
              key={notice.id}
              delay={i * 0.05}
              as="div"
              className="group flex flex-col gap-3 p-5 transition-colors hover:bg-neutral-50 dark:hover:bg-white/5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-teal/10 text-accent-teal">
                  <Bell size={16} strokeWidth={1.75} />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={CATEGORY_TONE[notice.category] ?? 'neutral'}>{notice.category}</Badge>
                    <span className="text-xs text-neutral-400">{formatDate(notice.date)}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-neutral-900 dark:text-white">
                    {notice.title}
                  </h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
