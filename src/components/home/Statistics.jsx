import Reveal from '../common/Reveal'
import StatCounter from '../common/StatCounter'
import { STATS } from '../../data/stats'

export default function Statistics() {
  return (
    <section className="bg-primary-950 py-20">
      <div className="mx-auto max-w-container px-6 lg:px-12">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
          {STATS.map((stat, i) => {
            const Icon = stat.icon
            return (
              <Reveal
                key={stat.id}
                delay={i * 0.08}
                className="flex flex-col items-center text-center lg:px-6"
              >
                <Icon size={30} strokeWidth={1.5} className="text-accent-teal" aria-hidden="true" />
                <span className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="mt-2 text-xs font-medium uppercase tracking-[0.06em] text-white/70">
                  {stat.label}
                </span>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
