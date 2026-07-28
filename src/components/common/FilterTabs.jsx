export default function FilterTabs({ options, active, onChange, className = '' }) {
  return (
    <div
      role="tablist"
      aria-label="Filter by category"
      className={['flex flex-wrap gap-2', className].join(' ')}
    >
      {options.map((option) => {
        const isActive = option === active
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option)}
            className={[
              'rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200',
              isActive
                ? 'bg-primary-900 text-white dark:bg-accent-teal'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-white/10 dark:text-neutral-300 dark:hover:bg-white/15',
            ].join(' ')}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
