import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal'
import Button from '../common/Button'

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-700 to-accent-teal py-20 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />
      <Reveal className="relative mx-auto max-w-2xl px-6 text-center">
        <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
          Begin Your Journey in Electronics &amp; Communication Engineering
        </h2>
        <p className="mt-4 text-base text-white/80 sm:text-lg">
          Join a discipline dedicated to academic excellence, hands-on research, and engineering
          innovation.
        </p>
        <div className="mt-8 flex justify-center">
          <Button as="link" href="/academic" variant="primary">
            Apply for Admission
          </Button>
        </div>
        <p className="mt-4 text-sm text-white/70">
          or{' '}
          <Link to="/contact" className="underline underline-offset-2 hover:text-white">
            contact the admission office
          </Link>
        </p>
      </Reveal>
    </section>
  )
}
