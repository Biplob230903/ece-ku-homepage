import { Award } from 'lucide-react'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import { FEATURED_ACHIEVEMENT, ACHIEVEMENTS } from '../../data/achievements'

export default function StudentAchievements() {
  return (
    <section className="bg-white py-24 dark:bg-primary-950 sm:py-28">
      <div className="mx-auto max-w-container px-6 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow="Achievements"
          title="Student Achievements"
          subtitle="Recognizing the accomplishments of ECE Discipline students in competitions, research, and innovation."
          className="mx-auto max-w-2xl"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-2xl shadow-elevated">
              <img
                src={FEATURED_ACHIEVEMENT.image}
                alt={FEATURED_ACHIEVEMENT.title}
                className="h-72 w-full object-cover sm:h-96"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-amber/90 px-3 py-1 text-xs font-semibold text-primary-950">
                  <Award size={14} /> Featured
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                  {FEATURED_ACHIEVEMENT.title}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/80">
                  {FEATURED_ACHIEVEMENT.description}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-5 lg:col-span-5">
            {ACHIEVEMENTS.map((item, i) => (
              <Reveal
                key={item.id}
                delay={0.1 + i * 0.08}
                className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-primary-900"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-amber/15 text-accent-amber">
                  <Award size={18} strokeWidth={1.75} />
                </span>
                <div>
                  <h4 className="font-display text-sm font-semibold leading-snug text-neutral-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
