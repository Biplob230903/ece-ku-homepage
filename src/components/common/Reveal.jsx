import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Fade + rise scroll-reveal wrapper used across every section on the site
 * so animation timing/easing stays consistent without re-declaring Framer
 * Motion variants in every component. Respects prefers-reduced-motion.
 */
export default function Reveal({ children, delay = 0, y = 24, className = '', as = 'div', ...rest }) {
  const prefersReducedMotion = useReducedMotion()
  const Component = motion[as] ?? motion.div

  return (
    <Component
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  )
}
