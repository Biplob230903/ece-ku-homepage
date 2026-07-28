import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Facebook, Youtube, Linkedin, Mail, MapPin, Phone, ArrowUp } from 'lucide-react'
import useScrolled from '../../hooks/useScrolled'
import { NAV_LINKS } from '../../constants/navigation'

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { label: 'Email', href: 'mailto:ece@ku.ac.bd', icon: Mail },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-primary-950 text-white/80">
      <div className="mx-auto max-w-container px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 font-display text-xs font-bold text-white"
                aria-hidden="true"
              >
                ECE
              </span>
              <span className="font-display text-sm font-semibold text-white">
                ECE Discipline, KU
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Discipline of Electronics &amp; Communication Engineering, Khulna University —
              advancing teaching, research, and innovation in electronics and communication
              technology.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick links">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-white/50">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/75 transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-white/50">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin size={17} strokeWidth={1.75} className="mt-0.5 shrink-0 text-white/50" aria-hidden="true" />
                <span>Khulna University, Khulna-9208, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={17} strokeWidth={1.75} className="shrink-0 text-white/50" aria-hidden="true" />
                <a href="tel:+880417731832" className="transition-colors duration-150 hover:text-white">
                  +880-41-7731832
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={17} strokeWidth={1.75} className="shrink-0 text-white/50" aria-hidden="true" />
                <a href="mailto:ece@ku.ac.bd" className="transition-colors duration-150 hover:text-white">
                  ece@ku.ac.bd
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-white/50">
              Social Media
            </h2>
            <div className="mt-4 flex items-center gap-2">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors duration-150 hover:bg-white/10 hover:text-white"
                >
                  <Icon size={19} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="mt-14 flex flex-col items-center gap-3 border-t border-white/10 pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-white/50">
            &copy; {year} Discipline of Electronics &amp; Communication Engineering, Khulna
            University. All rights reserved.
          </p>
          <p className="text-xs text-white/50">Built by the ECE Discipline web team</p>
        </div>
      </div>

      <BackToTop />
    </footer>
  )
}

function BackToTop() {
  const visible = useScrolled(400)
  const prefersReducedMotion = useReducedMotion()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-accent-teal text-white shadow-elevated hover:brightness-105 sm:bottom-8 sm:right-8"
        >
          <ArrowUp size={20} strokeWidth={2} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
