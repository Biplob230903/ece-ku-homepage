import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Expand } from 'lucide-react'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import Lightbox from '../common/Lightbox'
import { GALLERY_ITEMS } from '../../data/gallery'

export default function GalleryPreview() {
  const [activeIndex, setActiveIndex] = useState(null)
  const items = GALLERY_ITEMS

  return (
    <section className="bg-white py-24 dark:bg-primary-950 sm:py-28">
      <div className="mx-auto max-w-container px-6 lg:px-12">
        <SectionHeading
          eyebrow="Gallery"
          title="Life at ECE"
          subtitle="Moments from departmental events, achievements, and laboratory sessions."
          action={
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-teal"
            >
              View Full Gallery
              <ArrowRight size={16} />
            </Link>
          }
        />

        <Reveal className="masonry-grid mt-10">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              data-span={item.span}
              onClick={() => setActiveIndex(i)}
              className="masonry-item group relative overflow-hidden rounded-xl"
            >
              <img
                src={item.src}
                alt={item.caption}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-primary-950/0 transition-colors duration-300 group-hover:bg-primary-950/50">
                <Expand
                  size={22}
                  className="text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
            </button>
          ))}
        </Reveal>
      </div>

      <Lightbox
        items={items}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  )
}
