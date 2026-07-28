import { Link } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'
import useMeta from '../hooks/useMeta'

export default function NotFound() {
  useMeta('404 — Page Not Found', 'The page you are looking for does not exist.')

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-display text-8xl font-bold text-accent-teal/20 sm:text-9xl">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-neutral-900 dark:text-white sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-base text-neutral-500 dark:text-neutral-400">
        The page you are looking for does not exist or may have been moved. Please check the URL
        or head back to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-primary-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700 dark:bg-accent-teal dark:hover:bg-accent-teal/80"
        >
          <Home size={16} />
          Go to Homepage
        </Link>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-6 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
        >
          <ArrowLeft size={16} />
          Go Back
        </button>
      </div>
    </div>
  )
}
