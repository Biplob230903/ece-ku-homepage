import { Users, Cpu } from 'lucide-react'
import Reveal from '../common/Reveal'

export default function LabCard({ lab, delay = 0 }) {
  return (
    <Reveal
      delay={delay}
      className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-soft transition-shadow duration-300 hover:shadow-elevated dark:border-white/10 dark:bg-primary-900"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={lab.image}
          alt={lab.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-primary-900 backdrop-blur-md">
          <Users size={13} /> {lab.capacity}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-neutral-900 dark:text-white">
          {lab.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          {lab.description}
        </p>

        <div className="mt-5 border-t border-neutral-100 pt-4 dark:border-white/10">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-neutral-400">
            <Cpu size={13} /> Key Equipment
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {lab.equipment.map((item) => (
              <span
                key={item}
                className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600 dark:bg-white/10 dark:text-neutral-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  )
}
