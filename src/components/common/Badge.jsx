const TONES = {
  teal: 'bg-accent-teal/10 text-accent-teal',
  amber: 'bg-accent-amber/15 text-amber-700 dark:text-accent-amber',
  navy: 'bg-primary-900/10 text-primary-900 dark:bg-white/10 dark:text-white',
  neutral: 'bg-neutral-100 text-neutral-600 dark:bg-white/10 dark:text-neutral-300',
}

export default function Badge({ children, tone = 'teal', className = '' }) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.04em]',
        TONES[tone] ?? TONES.teal,
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}
