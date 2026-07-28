import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'

/**
 * Command-palette style site search, triggered from the Navbar search icon.
 * UI-complete; wiring to a real search index/API is intentionally left as
 * a follow-up once the rest of the site's content (notices, faculty, etc.)
 * exists to search over.
 */
export default function SearchModal({ open, onClose }) {
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    // Autofocus the input once the entrance animation has settled.
    const t = setTimeout(() => inputRef.current?.focus(), 150)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      clearTimeout(t)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-start justify-center bg-primary-950/60 px-4 pt-[14vh] backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Site search"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-glass dark:bg-primary-950 dark:ring-1 dark:ring-white/10"
          >
            <div className="flex items-center gap-3 border-b border-neutral-200 px-5 py-4 dark:border-white/10">
              <Search size={20} className="text-neutral-400 shrink-0" strokeWidth={1.75} />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search notices, faculty, courses..."
                className="w-full bg-transparent font-body text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none dark:text-white"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/10"
              >
                <X size={16} />
              </button>
            </div>
            <div className="px-5 py-8 text-center text-sm text-neutral-400">
              Start typing to search across the ECE Discipline website.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
