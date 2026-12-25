import React, { lazy, Suspense, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ErrorBoundary from './components/common/ErrorBoundary'
import FullPageLoader from './components/common/FullPageLoader'
import ScrollToTop from './components/ScrollToTop'

const loadMarketingLayout = () => import('./components/marketing/MarketingLayout')
const loadMarketingHome = () => import('./pages/marketing/Home')
const MarketingLayout = lazy(loadMarketingLayout)
const MarketingHome = lazy(loadMarketingHome)
const MarketingAbout = lazy(() => import('./pages/marketing/About'))
const MarketingCareers = lazy(() => import('./pages/marketing/Careers'))
const MarketingComparePricing = lazy(() => import('./pages/marketing/ComparePricing'))
const MarketingContact = lazy(() => import('./pages/marketing/Contact'))
const MarketingPrivacy = lazy(() => import('./pages/marketing/Privacy'))
const MarketingTerms = lazy(() => import('./pages/marketing/Terms'))

export default function App() {
  const [showInitialLoader, setShowInitialLoader] = useState(true)

  React.useEffect(() => {
    const id = requestAnimationFrame(() => {
      loadMarketingLayout()
      loadMarketingHome()
    })
    return () => cancelAnimationFrame(id)
  }, [])

  const handleLoaderReveal = () => {
    if (typeof window !== 'undefined') {
      window.__entrolabsPreloaderDone = true
      window.dispatchEvent(new CustomEvent('entrolabs-loader-reveal'))
    }
  }

  return (
    <ErrorBoundary>
      {showInitialLoader && (
        <FullPageLoader
          onReveal={handleLoaderReveal}
          onComplete={() => setShowInitialLoader(false)}
        />
      )}
      <Suspense fallback={null}>
        <ScrollToTop />
        <Routes>
          <Route element={<MarketingLayout />}>
            <Route index element={<MarketingHome />} />
            <Route path="services" element={<MarketingHome section="services" />} />
            <Route path="solutions" element={<MarketingHome section="solutions" />} />
            <Route path="technologies" element={<MarketingHome section="technologies" />} />
            <Route path="projects" element={<MarketingHome section="projects" />} />
            <Route path="faq" element={<MarketingHome section="faq" />} />
            <Route path="features" element={<Navigate to="/services" replace />} />
            <Route path="whyus" element={<Navigate to="/solutions" replace />} />
            <Route path="pricing" element={<Navigate to="/technologies" replace />} />
            <Route path="about" element={<MarketingAbout />} />
            <Route path="careers" element={<MarketingCareers />} />
            <Route path="compare-pricing" element={<MarketingComparePricing />} />
            <Route path="demo" element={<Navigate to="/contact" replace />} />
            <Route path="contact" element={<MarketingContact />} />
            <Route path="privacy" element={<MarketingPrivacy />} />
            <Route path="terms" element={<MarketingTerms />} />
          </Route>

          <Route path="marketing" element={<Navigate to="/" replace />} />
          <Route path="landing" element={<Navigate to="/" replace />} />
          <Route path="privacy-policy" element={<Navigate to="/privacy" replace />} />
          <Route path="terms-of-service" element={<Navigate to="/terms" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
