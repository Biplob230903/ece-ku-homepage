import { useState, useMemo } from 'react'
import { Expand } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useMeta from '../hooks/useMeta'
import PageBanner from '../components/common/PageBanner'
import FilterTabs from '../components/common/FilterTabs'
import Lightbox from '../components/common/Lightbox'
import { GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data/gallery'

export default function Gallery() {
  useMeta(
    'Gallery',
    'Photos from events, achievements, and laboratory sessions at the ECE Discipline, Khulna University.'
  )

  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  )

  return (
    <>
      <PageBanner
        eyebrow="Gallery"
        title="Life at ECE"
        subtitle="Capturing moments from departmental events, student achievements, and laboratory sessions."
      />

      <section className="bg-white py-16 dark:bg-primary-950 sm:py-20">
        <div className="mx-auto max-w-container px-6 lg:px-12">
          {/* Category filter */}
          <FilterTabs
            options={GALLERY_CATEGORIES}
            active={activeCategory}
            onChange={(cat) => {
              setActiveCategory(cat)
              setLightboxIndex(null)
            }}
          />

          {/* Masonry grid */}
          <div className="masonry-grid mt-8">
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  data-span={item.span}
                  onClick={() => setLightboxIndex(filtered.indexOf(item))}
                  className="masonry-item group relative overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal"
                  aria-label={`Open photo: ${item.caption}`}
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-primary-950/70 via-primary-950/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {item.category}
                    </span>
                    <Expand size={18} className="ml-auto text-white" aria-hidden="true" />
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Lightbox
        items={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  )
}
