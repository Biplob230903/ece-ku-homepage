import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useTransform, animate } from 'framer-motion'

/**
 * Animated count-up number, triggered once when scrolled into view.
 * Falls back to displaying the final value instantly when the user has
 * requested reduced motion.
 */
export default function StatCounter({ value, suffix = '', duration = 1.6 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const prefersReducedMotion = useReducedMotion()
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString())

  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion) {
      count.set(value)
      return
    }
    const controls = animate(count, value, { duration, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [inView, value, duration, prefersReducedMotion, count])

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}
