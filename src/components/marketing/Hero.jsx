import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  FiActivity,
  FiArrowRight,
  FiCode,
  FiCpu,
  FiGlobe,
  FiLayers,
  FiShield,
  FiSmartphone,
} from 'react-icons/fi'
import '../../styles/marketing/Home.css'

const ROTATING_PHRASES = [
  'Enterprise Platforms.',
  'Intelligent Mobile Apps.',
  'ABDM Healthcare Systems.',
  'State E-Governance Portals.',
]

const HERO_METRICS = [
  {
    value: '250+',
    label: 'Projects Delivered',
    lightBg: 'rgba(239, 246, 255, 0.92)',
    darkBg: '#1e3a8a',
    accent: '#2563EB',
  },
  {
    value: '10+ Yrs',
    label: 'Engineering Excellence',
    lightBg: 'rgba(240, 249, 255, 0.92)',
    darkBg: '#0c4a6e',
    accent: '#0284C7',
  },
  {
    value: '99.97%',
    label: 'Platform Uptime',
    lightBg: 'rgba(240, 253, 244, 0.92)',
    darkBg: '#14532d',
    accent: '#059669',
  },
]

const HERO_SLIDES = [
  {
    tag: 'ENTERPRISE ARCHITECTURE',
    title: 'Scalable ERP, CRM & Cloud Platforms',
    image: '/images/marketing/entrolabs-hero-visual.jpg',
    fallback: '/images/marketing/enterprise-cloud.jpg',
    accent: '#2563EB',
  },
  {
    tag: 'WEB & MOBILITY',
    title: 'High-Speed Web & Mobile Applications',
    image: '/images/marketing/entrolabs-solutions.jpg',
    fallback: '/images/marketing/enterprise-cloud.jpg',
    accent: '#0284C7',
  },
  {
    tag: 'ABDM HEALTHCARE',
    title: 'ABDM-Compliant EHR & Telemedicine',
    image: '/images/marketing/whyus-healthcare.jpg',
    fallback: '/images/marketing/enterprise-cloud.jpg',
    accent: '#059669',
  },
  {
    tag: 'E-GOVERNANCE',
    title: 'State Citizen Portals & Digitization',
    image: '/images/marketing/whyus-government.jpg',
    fallback: '/images/marketing/enterprise-cloud.jpg',
    accent: '#EA580C',
  },
]

export default function Hero() {
  const heroRef = useRef(null)
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [slideIdx, setSlideIdx] = useState(0)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const imageScrollY = useTransform(scrollYProgress, [0, 1], [0, 110])
  const imageScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.92])

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % ROTATING_PHRASES.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 3600)
    return () => clearInterval(slideTimer)
  }, [])

  const activeSlide = HERO_SLIDES[slideIdx] || HERO_SLIDES[0]

  const scrollToServices = () => {
    const el = document.getElementById('services')
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 78
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }

  return (
    <section
      ref={heroRef}
      className="entrolabs-modern-hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '6.5rem 0 4rem',
        overflow: 'hidden',
        background: 'transparent',
      }}
    >
      <style>{`
        .modern-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
          gap: 3rem;
          align-items: center;
        }
        .modern-hero-pill {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.48rem 1.05rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(37, 99, 235, 0.24);
          color: #1d4ed8;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          box-shadow: 0 8px 24px rgba(37, 99, 235, 0.1);
          margin-bottom: 1.4rem;
        }
        .modern-hero-title {
          font-family: var(--font-heading);
          font-size: clamp(2.35rem, 4.3vw, 3.85rem);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.03em;
          color: #0f172a;
          margin: 0 0 1.2rem;
        }
        .modern-hero-gradient {
          background: linear-gradient(125deg, #1d4ed8 0%, #2563eb 48%, #0ea5e9 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
        }
        .modern-hero-sub {
          font-size: 1.06rem;
          line-height: 1.68;
          color: #475569;
          max-width: 560px;
          margin: 0 0 1.9rem;
        }
        .modern-hero-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.95rem;
          margin-bottom: 2.25rem;
        }
        .modern-hero-metrics {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.9rem;
          max-width: 520px;
        }
        .modern-metric-card {
          padding: 0.95rem 1rem;
          border-radius: 16px;
          background: var(--m-light, rgba(239, 246, 255, 0.92));
          backdrop-filter: blur(10px);
          border: 1px solid rgba(37, 99, 235, 0.18);
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.05);
          transition: background 0.28s ease, border-color 0.28s ease, transform 0.28s ease, box-shadow 0.28s ease;
          cursor: default;
        }
        .modern-metric-card:hover {
          background: var(--m-dark, #1e3a8a);
          border-color: var(--m-accent, #2563eb);
          transform: translateY(-4px);
          box-shadow: 0 18px 34px rgba(15, 23, 42, 0.2);
        }
        .modern-metric-val {
          font-size: 1.38rem;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.1;
          transition: color 0.28s ease;
        }
        .modern-metric-lbl {
          font-size: 0.74rem;
          font-weight: 600;
          color: #64748b;
          margin-top: 0.25rem;
          transition: color 0.28s ease;
        }
        .modern-metric-card:hover .modern-metric-val {
          color: #ffffff;
        }
        .modern-metric-card:hover .modern-metric-lbl {
          color: rgba(255, 255, 255, 0.85);
        }
        .modern-bento-shell {
          position: relative;
          padding: 1.4rem;
          border-radius: 26px;
          background: rgba(255, 255, 255, 0.82);
          backdrop-filter: blur(18px);
          border: 1px solid rgba(37, 99, 235, 0.18);
          box-shadow: 0 28px 64px -18px rgba(15, 23, 42, 0.14);
        }
        .modern-bento-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1rem;
          margin-bottom: 1rem;
          border-bottom: 1px solid rgba(15, 23, 42, 0.08);
        }
        .hero-img-stage {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          aspect-ratio: 16 / 11;
          background: #0f172a;
        }
        .hero-img-stage img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .hero-thumb-strip {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.65rem;
          margin-top: 0.9rem;
        }
        .hero-thumb-btn {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          aspect-ratio: 16 / 10;
          border: 2px solid transparent;
          padding: 0;
          cursor: pointer;
          background: #0f172a;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .hero-thumb-btn:hover {
          transform: translateY(-3px);
        }
        .hero-thumb-btn.is-active {
          border-color: #2563eb;
          box-shadow: 0 10px 22px rgba(37, 99, 235, 0.28);
        }
        .hero-thumb-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          opacity: 0.72;
          transition: opacity 0.25s ease, transform 0.35s ease;
        }
        .hero-thumb-btn.is-active img,
        .hero-thumb-btn:hover img {
          opacity: 1;
          transform: scale(1.06);
        }
        .modern-bento-footer {
          margin-top: 1rem;
          padding: 0.85rem 1.05rem;
          border-radius: 16px;
          background: #0f172a;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }
        @media (max-width: 980px) {
          .modern-hero-grid {
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
          .modern-hero-metrics {
            max-width: 100%;
          }
        }
        @media (max-width: 560px) {
          .modern-bento-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <div className="modern-hero-grid">
          {/* Left Column */}
          <div>
            <motion.div
              className="modern-hero-pill"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                aria-hidden="true"
                initial={{ x: '-120%' }}
                animate={{ x: '260%' }}
                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  width: '40%',
                  background: 'linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.22), transparent)',
                  pointerEvents: 'none',
                }}
              />
              <span style={{ position: 'relative', width: 9, height: 9, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <motion.span
                  animate={{ scale: [1, 2.2, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                  style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#2563eb' }}
                />
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#2563eb', position: 'relative' }} />
              </span>
              ENTRO LABS IT SOLUTIONS · EST. 2015
            </motion.div>

            <motion.h1
              className="modern-hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Engineering Digital{' '}
              <span style={{ display: 'block', minHeight: '1.15em', overflow: 'hidden' }}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_PHRASES[phraseIdx]}
                    className="modern-hero-gradient"
                    initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
                    animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {ROTATING_PHRASES[phraseIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            <motion.p
              className="modern-hero-sub"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              We partner with enterprises, healthcare networks, and state governments to architect scalable web, mobile, API, and cloud ecosystems.
            </motion.p>

            <motion.div
              className="modern-hero-cta"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  style={{
                    background: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)',
                    color: '#ffffff',
                    padding: '0.92rem 1.95rem',
                    borderRadius: '999px',
                    fontWeight: 700,
                    fontSize: '0.96rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 14px 32px rgba(37, 99, 235, 0.32)',
                  }}
                >
                  Start a Project
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ display: 'inline-flex' }}
                  >
                    <FiArrowRight />
                  </motion.span>
                </Link>
              </motion.div>

              <motion.button
                type="button"
                onClick={scrollToServices}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'rgba(255, 255, 255, 0.92)',
                  color: '#0f172a',
                  padding: '0.92rem 1.75rem',
                  borderRadius: '999px',
                  fontWeight: 700,
                  fontSize: '0.96rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  border: '1px solid rgba(15, 23, 42, 0.2)',
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(15, 23, 42, 0.06)',
                }}
              >
                Explore Services <FiCode />
              </motion.button>
            </motion.div>

            <motion.div
              className="modern-hero-metrics"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {HERO_METRICS.map((m) => (
                <div
                  key={m.label}
                  className="modern-metric-card"
                  style={{
                    '--m-light': m.lightBg,
                    '--m-dark': m.darkBg,
                    '--m-accent': m.accent,
                  }}
                >
                  <div className="modern-metric-val">{m.value}</div>
                  <div className="modern-metric-lbl">{m.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Single Animated Image Card with Scroll Glide */}
          <motion.div
            initial={{ opacity: 0, x: 32, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: imageScrollY, scale: imageScrollScale }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="hero-img-stage"
              style={{
                borderRadius: 24,
                aspectRatio: '4 / 3.2',
                boxShadow: '0 28px 64px -18px rgba(15, 23, 42, 0.25)',
                border: '1px solid rgba(37, 99, 235, 0.2)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.tag}
                  initial={{ opacity: 0.25, scale: 1.09, clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ opacity: 1, scale: 1.0, clipPath: 'inset(0 0% 0 0)' }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    onError={(e) => {
                      if (activeSlide.fallback && e.currentTarget.src !== activeSlide.fallback) {
                        e.currentTarget.src = activeSlide.fallback
                      }
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(15, 23, 42, 0.05) 40%, rgba(15, 23, 42, 0.82) 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      padding: '1.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        letterSpacing: '0.1em',
                        color: '#38bdf8',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {activeSlide.tag}
                    </span>
                    <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.08rem', lineHeight: 1.35 }}>
                      {activeSlide.title}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
