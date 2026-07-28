import { useEffect } from 'react'

const SITE_NAME = 'ECE Discipline, Khulna University'

/**
 * Minimal, dependency-free per-page SEO: sets document.title and the
 * meta description tag. Kept deliberately simple (no react-helmet) since
 * it's the only thing needed for a client-rendered SPA of this size —
 * revisit with proper SSR/prerendering meta tooling if the site later
 * needs richer social/OG tags server-rendered per route.
 */
export default function useMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME

    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
}
