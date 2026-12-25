import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const SECTION_ROUTES = new Set(['/features', '/whyus', '/pricing', '/faq'])

export default function ScrollToTop() {
  const { pathname, state, hash } = useLocation()
  const prevPathRef = useRef(pathname)

  useEffect(() => {
    const pathChanged = prevPathRef.current !== pathname
    prevPathRef.current = pathname

    if (pathChanged && !SECTION_ROUTES.has(pathname) && !state?.scrollToSection && !hash) {
      window.scrollTo(0, 0)
    }
  }, [pathname, state, hash])

  return null
}
