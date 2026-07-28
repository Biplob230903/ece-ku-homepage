import { useState, useMemo } from 'react'
import { Bell, Paperclip, FileText } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useMeta from '../hooks/useMeta'
import PageBanner from '../components/common/PageBanner'
import SearchInput from '../components/common/SearchInput'
import FilterTabs from '../components/common/FilterTabs'
import Badge from '../components/common/Badge'
import Reveal from '../components/common/Reveal'
import { NOTICES, NOTICE_CATEGORIES } from '../data/notices'

const CATEGORY_TONE = {
  Academic: 'teal',
  Exam: 'amber',
  Admission: 'navy',
  General: 'neutral',
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function Notice() {
  useMeta(
    'Notices',
    'Latest notices, announcements, and updates from the Discipline of Electronics & Communication Engineering, Khulna University.'
  )

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return NOTICES.filter((n) => {
      const matchesCat = category === 'All' || n.category === category
      const matchesQ = !q || n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q)
      return matchesCat && matchesQ
    })
  }, [query, category])

  return (
    <>
      <PageBanner
        eyebrow="Stay Informed"
        title="Notice Board"
        subtitle="Official announcements, examination schedules, and updates from the ECE Discipline."
      />

      <section className="bg-white py-16 dark:bg-primary-950 sm:py-20">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          {/* Controls */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search notices..."
              className="max-w-md"
            />
            <FilterTabs
              options={NOTICE_CATEGORIES}
              active={category}
              onChange={setCategory}
            />
          </div>

          {/* Notice list */}
          <div className="mt-8 flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                filtered.map((notice, i) => (
                  <motion.article
                    key={notice.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, delay: i * 0.03 }}
                    className="group rounded-2xl border border-neutral-200 bg-white shadow-soft transition-shadow hover:shadow-elevated dark:border-white/10 dark:bg-primary-900"
                  >
                    <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-teal/10 text-accent-teal">
                          <Bell size={18} strokeWidth={1.75} />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge tone={CATEGORY_TONE[notice.category] ?? 'neutral'}>
                              {notice.category}
                            </Badge>
                            <time
                              dateTime={notice.date}
                              className="text-xs text-neutral-400"
                            >
                              {formatDate(notice.date)}
                            </time>
                          </div>
                          <h2 className="mt-2 font-display text-base font-semibold text-neutral-900 transition-colors group-hover:text-accent-teal dark:text-white">
                            {notice.title}
                          </h2>
                          <p className="mt-1.5 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                            {notice.excerpt}
                          </p>
                        </div>
                      </div>

                      {/* Attachment placeholder — wire to a real download URL when CMS is added */}
                      <button
                        type="button"
                        aria-label={`Download attachment for: ${notice.title}`}
                        className="flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-200 px-4 py-2 text-xs font-medium text-neutral-500 transition-colors hover:border-accent-teal hover:text-accent-teal dark:border-white/15 dark:text-neutral-400 sm:mt-1"
                      >
                        <Paperclip size={13} />
                        Attachment
                      </button>
                    </div>
                  </motion.article>
                ))
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center py-20 text-center"
                >
                  <FileText size={40} strokeWidth={1.5} className="text-neutral-300 dark:text-neutral-600" />
                  <p className="mt-4 text-base text-neutral-500 dark:text-neutral-400">
                    No notices match your search.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setQuery(''); setCategory('All') }}
                    className="mt-3 text-sm font-medium text-accent-teal underline underline-offset-2"
                  >
                    Clear filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  )
}
