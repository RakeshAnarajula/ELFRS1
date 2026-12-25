import React, { useEffect, useLayoutEffect } from 'react'
import Hero from '../../components/marketing/Hero'
import Features from '../../components/marketing/Features'
import WhyUs from '../../components/marketing/WhyUs'
import Pricing from '../../components/marketing/Pricing'
import Testimonials from '../../components/marketing/Testimonials'
import FAQ from '../../components/marketing/FAQ'
import '../../styles/marketing/Home.css'

const NAV_OFFSET = 78

function jumpToSection(sectionId) {
  const el = document.getElementById(sectionId)
  if (!el) return false
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
  window.scrollTo({ top: Math.max(0, top), behavior: 'auto' })
  return true
}

export default function Home({ section = null }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useLayoutEffect(() => {
    if (!section) return undefined

    let rafId = null
    let t1 = null
    let t2 = null
    let t3 = null

    const alignAndReveal = () => {
      jumpToSection(section)
    }

    alignAndReveal()
    rafId = requestAnimationFrame(alignAndReveal)
    t1 = setTimeout(alignAndReveal, 80)
    t2 = setTimeout(alignAndReveal, 220)
    t3 = setTimeout(alignAndReveal, 480)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      if (t1) clearTimeout(t1)
      if (t2) clearTimeout(t2)
      if (t3) clearTimeout(t3)
    }
  }, [section])

  return (
    <main className="home-marketing-main" style={{ background: 'transparent', backgroundColor: 'transparent' }}>
      <Hero />
      <Features />
      <WhyUs />
      <Pricing />
      <Testimonials />
      <FAQ />
    </main>
  )
}
