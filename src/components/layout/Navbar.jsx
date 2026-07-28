import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Search, Sun, Moon } from 'lucide-react'
import useScrolled from '../../hooks/useScrolled'
import { NAV_LINKS } from '../../constants/navigation'
import SearchModal from './SearchModal'

const EASE = [0.22, 1, 0.36, 1]

export default function Navbar() {
  const scrolled = useScrolled(80)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

  // Initialise dark mode from saved preference or OS setting.
  useEffect(() => {
    const saved = localStorage.getItem('ece-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldUseDark = saved ? saved === 'dark' : prefersDark
    setIsDark(shouldUseDark)
    document.documentElement.classList.toggle('dark', shouldUseDark)
  }, [])

  const toggleDarkMode = () => {
    setIsDark((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('dark', next)
      localStorage.setItem('ece-theme', next ? 'dark' : 'light')
      return next
    })
  }

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Close the mobile drawer automatically if the viewport is resized
  // up to desktop width while it's open.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const isSolid = scrolled || mobileOpen

  return (
    <>
      {/* `fixed` (not CSS `sticky`) is what actually delivers the required
          behaviour: pinned to the viewport at all scroll positions, and
          transparent-over-content at the top so it can overlay a fullscreen
          hero/banner on pages that have one, rather than pushing content
          down by its own height. */}
      <header
        className={[
          'fixed inset-x-0 top-0 z-50 w-full transition-[height,background-color,backdrop-filter,box-shadow,border-color] duration-300 ease-out',
          isSolid
            ? 'h-[72px] bg-white/95 backdrop-blur-xl border-b border-neutral-200 shadow-soft dark:bg-primary-950/90 dark:border-white/10'
            : 'h-[88px] bg-transparent border-b border-transparent',
        ].join(' ')}
      >
        {/* Contrast guarantee for the transparent state, regardless of the
            underlying page content behind the navbar. */}
        {!isSolid && (
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary-950/40 to-transparent"
            aria-hidden="true"
          />
        )}

        <nav
          aria-label="Primary"
          className="relative mx-auto flex h-full max-w-container items-center justify-between px-6 lg:px-12"
        >
          {/* Logo lockup — University mark + ECE mark.
              Swap the two <LogoMark> instances below for real <img> logo
              assets once official files are provided by the department. */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0"
            aria-label="ECE Discipline, Khulna University — Home"
          >
            <LogoMark label="KU" isSolid={isSolid} />
            <span
              className={[
                'hidden h-8 w-px sm:block',
                isSolid ? 'bg-neutral-200 dark:bg-white/15' : 'bg-white/40',
              ].join(' ')}
              aria-hidden="true"
            />
            <LogoMark label="ECE" isSolid={isSolid} accent />
            <span
              className={[
                'hidden flex-col leading-tight md:flex',
                isSolid ? 'text-primary-900 dark:text-white' : 'text-white',
              ].join(' ')}
            >
              <span className="font-display text-sm font-semibold tracking-tight">ECE Discipline</span>
              <span className="text-xs opacity-70">Khulna University</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  end={link.href === '/'}
                  className={({ isActive }) =>
                    [
                      'group relative py-2 text-[15px] font-medium tracking-[0.01em] transition-colors duration-200',
                      isSolid
                        ? isActive
                          ? 'text-accent-teal'
                          : 'text-neutral-900 hover:text-accent-teal dark:text-neutral-100'
                        : isActive
                        ? 'text-accent-teal'
                        : 'text-white hover:text-accent-teal',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className={[
                          'absolute -bottom-0.5 left-1/2 h-0.5 -translate-x-1/2 bg-accent-teal transition-all duration-200',
                          isActive ? 'w-full' : 'w-0 group-hover:w-full',
                        ].join(' ')}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Utility cluster */}
          <div className="flex items-center gap-1.5">
            <UtilityButton label="Search" isSolid={isSolid} onClick={() => setSearchOpen(true)}>
              <Search size={19} strokeWidth={1.75} />
            </UtilityButton>

            <UtilityButton
              label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              isSolid={isSolid}
              onClick={toggleDarkMode}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'sun' : 'moon'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex"
                >
                  {isDark ? <Sun size={19} strokeWidth={1.75} /> : <Moon size={19} strokeWidth={1.75} />}
                </motion.span>
              </AnimatePresence>
            </UtilityButton>

            {/* Mobile menu trigger */}
            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((v) => !v)}
              className={[
                'flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 lg:hidden',
                isSolid
                  ? 'text-primary-900 hover:bg-neutral-100 dark:text-white dark:hover:bg-white/10'
                  : 'text-white hover:bg-white/10',
              ].join(' ')}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        isDark={isDark}
        onToggleDark={toggleDarkMode}
        onSearch={() => {
          setMobileOpen(false)
          setSearchOpen(true)
        }}
      />

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

function LogoMark({ label, isSolid, accent = false }) {
  return (
    <span
      className={[
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold',
        accent
          ? 'bg-accent-teal text-white'
          : isSolid
          ? 'bg-primary-900 text-white'
          : 'bg-white/15 text-white backdrop-blur-sm ring-1 ring-white/40',
      ].join(' ')}
      aria-hidden="true"
    >
      {label}
    </span>
  )
}

function UtilityButton({ children, label, isSolid, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={[
        'flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200',
        isSolid
          ? 'text-primary-900 hover:bg-neutral-100 dark:text-white dark:hover:bg-white/10'
          : 'text-white hover:bg-white/10',
      ].join(' ')}
    >
      {children}
    </button>
  )
}

function MobileDrawer({ open, onClose, isDark, onToggleDark, onSearch }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-primary-950/60 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
          <motion.div
            id="mobile-nav-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-y-0 right-0 z-50 flex h-full w-[82%] max-w-sm flex-col bg-white px-7 pt-28 pb-10 shadow-glass dark:bg-primary-950 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * i, ease: EASE }}
                >
                  <NavLink
                    to={link.href}
                    end={link.href === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      [
                        'block rounded-lg px-2 py-3 font-display text-lg font-medium',
                        isActive
                          ? 'text-accent-teal'
                          : 'text-primary-900 hover:text-accent-teal dark:text-white',
                      ].join(' ')
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>

            <div className="mt-auto flex items-center justify-between border-t border-neutral-200 pt-6 dark:border-white/10">
              <button
                type="button"
                onClick={onSearch}
                className="flex items-center gap-2 text-sm font-medium text-neutral-500 dark:text-neutral-300"
              >
                <Search size={18} strokeWidth={1.75} />
                Search
              </button>
              <button
                type="button"
                onClick={onToggleDark}
                className="flex items-center gap-2 text-sm font-medium text-neutral-500 dark:text-neutral-300"
              >
                {isDark ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
                {isDark ? 'Light mode' : 'Dark mode'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
