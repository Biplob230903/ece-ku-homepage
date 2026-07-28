import useMeta from '../hooks/useMeta'
import PageBanner from '../components/common/PageBanner'
import LabCard from '../components/laboratory/LabCard'
import Reveal from '../components/common/Reveal'
import { LABS } from '../data/labs'

export default function Laboratory() {
  useMeta(
    'Laboratories',
    'Modern, well-equipped laboratories supporting hands-on learning and research at the ECE Discipline, Khulna University.'
  )

  return (
    <>
      <PageBanner
        eyebrow="Facilities"
        title="Laboratories"
        subtitle="Eight modern laboratories equip ECE students with hands-on experience in communication systems, VLSI design, electronics, and more."
      />

      <section className="bg-white py-20 dark:bg-primary-950 sm:py-24">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {LABS.map((lab, i) => (
              <LabCard key={lab.id} lab={lab} delay={(i % 3) * 0.07} />
            ))}
          </div>

          {/* Lab access note */}
          <Reveal className="mt-14 rounded-2xl border border-neutral-200 bg-neutral-50 p-7 dark:border-white/10 dark:bg-primary-900">
            <h3 className="font-display text-lg font-semibold text-neutral-900 dark:text-white">
              Laboratory Access &amp; Safety
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              All laboratories are accessible to registered ECE Discipline students during
              scheduled practical sessions. Students must adhere to safety regulations posted at
              each lab entrance. For research access outside class hours, prior approval from the
              supervising faculty member is required.
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                'Open weekdays, 8:00 AM – 5:00 PM',
                'Safety induction mandatory for new students',
                'Lab coats and safety glasses required',
                'Equipment booking via lab coordinator',
              ].map((rule) => (
                <li key={rule} className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal" aria-hidden="true" />
                  {rule}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  )
}
