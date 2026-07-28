import { useEffect, useState } from 'react'

/**
 * Returns true once the page has been scrolled past `threshold` px.
 * Used by the Navbar to switch from a transparent hero overlay
 * to a solid/glass background.
 */
export default function useScrolled(threshold = 80) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    // Run once on mount in case the page loads already scrolled
    // (e.g. anchor navigation, refresh mid-page).
    const evaluate = () => setScrolled(window.scrollY > threshold)
    evaluate()

    window.addEventListener('scroll', evaluate, { passive: true })
    return () => window.removeEventListener('scroll', evaluate)
  }, [threshold])

  return scrolled
}
