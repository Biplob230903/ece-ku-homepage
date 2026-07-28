import Reveal from './Reveal'

/**
 * Solid dark banner used at the top of every inner page (About, Faculty,
 * Academic, Research, Laboratories, Gallery, Notice, Contact).
 *
 * Deliberately a solid `bg-primary-950` (not a transparent/hero-dependent
 * treatment) — this is what actually resolves the earlier-flagged
 * contrast problem: the Navbar's transparent state assumes a dark
 * background behind it, and now every inner page provides one via this
 * banner, exactly like Home's Hero does with its image + overlay.
 */
export default function PageBanner({ eyebrow, title, subtitle }) {
  return (
    <div className="relative overflow-hidden bg-primary-950 pb-14 pt-[152px] text-white sm:pb-16">
      {/* Faint decorative grid, purely textural, echoes the accent-teal
          circuit motif used elsewhere without being literal. */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-container px-6 lg:px-12">
        <Reveal>
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-teal">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {subtitle}
            </p>
          )}
        </Reveal>
      </div>
    </div>
  )
}
