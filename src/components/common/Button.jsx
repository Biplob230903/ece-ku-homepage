import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const MotionLink = motion(Link)

const VARIANTS = {
  primary:
    'bg-accent-amber text-primary-950 shadow-elevated hover:brightness-105',
  secondary:
    'bg-white/10 text-white border border-white/60 backdrop-blur-md hover:bg-white/15',
}

/**
 * Pill-shaped CTA button used across the Hero and CTA sections.
 * `as="link"` renders a React Router `<Link>` for client-side internal
 * navigation (preferred whenever `href` is an in-app route); `as="a"`
 * renders a plain anchor (external links); default renders a `<button>`
 * for form/JS actions.
 */
const Button = forwardRef(function Button(
  { children, variant = 'primary', as = 'a', href = '#', icon = true, className = '', ...rest },
  ref
) {
  const Component = as === 'link' ? MotionLink : as === 'a' ? motion.a : motion.button
  const componentProps = as === 'link' ? { to: href } : as === 'a' ? { href } : {}

  return (
    <Component
      ref={ref}
      {...componentProps}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={[
        'group inline-flex items-center gap-2 rounded-full px-8 py-4',
        'font-body text-[15px] font-semibold tracking-wide',
        'transition-colors duration-200',
        VARIANTS[variant],
        className,
      ].join(' ')}
      {...rest}
    >
      <span>{children}</span>
      {icon && (
        <ArrowRight
          size={18}
          strokeWidth={2}
          className="transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Component>
  )
})

export default Button
