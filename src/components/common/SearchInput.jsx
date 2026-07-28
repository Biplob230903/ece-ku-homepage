import { Search, X } from 'lucide-react'

export default function SearchInput({ value, onChange, placeholder = 'Search...', className = '' }) {
  return (
    <div className={['relative', className].join(' ')}>
      <Search
        size={18}
        strokeWidth={1.75}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
        aria-hidden="true"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-neutral-200 bg-white py-3 pl-11 pr-11 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-accent-teal dark:border-white/15 dark:bg-primary-900 dark:text-white dark:placeholder:text-neutral-500"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/10"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
