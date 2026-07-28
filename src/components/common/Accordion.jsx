import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Accordion({ items, renderContent }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null)

  return (
    <div className="divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 dark:divide-white/10 dark:border-white/10">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id} className="bg-white dark:bg-primary-900">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
            >
              <span className="font-display text-sm font-semibold text-neutral-900 dark:text-white sm:text-base">
                {item.name}
              </span>
              <ChevronDown
                size={18}
                className={[
                  'shrink-0 text-neutral-400 transition-transform duration-300',
                  isOpen ? 'rotate-180' : '',
                ].join(' ')}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5">{renderContent(item)}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
