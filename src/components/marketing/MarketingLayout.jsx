import React, { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import GlobalRibbonBg from './GlobalRibbonBg'

const SECTION_ROUTES = new Set(['/features', '/whyus', '/pricing', '/faq'])

export default function MarketingLayout() {
  const { pathname, state, hash } = useLocation()
  const prevPathRef = useRef(pathname)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const pathChanged = prevPathRef.current !== pathname
    prevPathRef.current = pathname

    if (pathChanged && !SECTION_ROUTES.has(pathname) && !state?.scrollToSection && !hash) {
      window.scrollTo(0, 0)
    }
  }, [pathname, state, hash])

  return (
    <div
      className="marketing-layout-shell"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', background: 'transparent' }}
    >
      <style>{`
        .marketing-layout-shell,
        .marketing-layout-shell main,
        .marketing-layout-shell .home-marketing-main {
          background: transparent !important;
          background-color: transparent !important;
        }
      `}</style>
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          transformOrigin: '0% 50%',
          scaleX,
          background: 'linear-gradient(90deg, #2563eb 0%, #38bdf8 50%, #059669 100%)',
          zIndex: 1100,
          pointerEvents: 'none',
        }}
      />
      <GlobalRibbonBg />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'transparent' }}>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'transparent' }}>
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>
  )
}
