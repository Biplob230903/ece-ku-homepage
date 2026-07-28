import { useMemo, useState } from 'react'
import { Users } from 'lucide-react'
import useMeta from '../hooks/useMeta'
import PageBanner from '../components/common/PageBanner'
import SearchInput from '../components/common/SearchInput'
import FilterTabs from '../components/common/FilterTabs'
import FacultyCard from '../components/faculty/FacultyCard'
import { FACULTY, DESIGNATIONS } from '../data/faculty'

export default function Faculty() {
  useMeta(
    'Faculty',
    'Meet the faculty members of the Discipline of Electronics & Communication Engineering, Khulna University.'
  )

  const [query, setQuery] = useState('')
  const [designation, setDesignation] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return FACULTY.filter((f) => {
      const matchesDesignation = designation === 'All' || f.designation === designation
      const matchesQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.researchInterest.some((r) => r.toLowerCase().includes(q))
      return matchesDesignation && matchesQuery
    })
  }, [query, designation])

  return (
    <>
      <PageBanner
        eyebrow="Our People"
        title="Faculty & Staff"
        subtitle="Meet the faculty members of the ECE Discipline — their expertise spans electronics, communication systems, and signal processing."
      />

      <section className="bg-white py-16 dark:bg-primary-950 sm:py-20">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search by name or research interest..."
              className="max-w-md"
            />
            <FilterTabs options={DESIGNATIONS} active={designation} onChange={setDesignation} />
          </div>

          {filtered.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((faculty, i) => (
                <FacultyCard key={faculty.id} faculty={faculty} delay={(i % 6) * 0.05} />
              ))}
            </div>
          ) : (
            <div className="mt-16 flex flex-col items-center text-center">
              <Users size={40} strokeWidth={1.5} className="text-neutral-300 dark:text-neutral-600" />
              <p className="mt-4 text-base text-neutral-500 dark:text-neutral-400">
                No faculty members match your search.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
