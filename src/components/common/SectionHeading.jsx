import Reveal from './Reveal'

/**
 * Consistent section heading: small eyebrow label + H2 + optional
 * supporting line. `align="center"` is used for showcase-style sections,
 * `align="left"` for editorial ones — mirrors the alternating rhythm from
 * the approved homepage design spec.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action,
  className = '',
}) {
  const isCenter = align === 'center'

  return (
    <Reveal
      className={[
        'flex flex-col gap-4',
        isCenter ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
        className,
      ].join(' ')}
    >
      <div className={isCenter ? 'max-w-2xl' : ''}>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-teal">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base leading-relaxed text-neutral-500 dark:text-neutral-400">
            {subtitle}
          </p>
        )}
      </div>
      {action && !isCenter && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}
