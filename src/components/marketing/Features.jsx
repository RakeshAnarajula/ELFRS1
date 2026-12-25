import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll } from 'framer-motion'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import '../../styles/marketing/Home.css'

const SERVICES = [
  {
    key: 'eas',
    pill: 'Enterprise',
    title: 'Enterprise Application Services',
    desc: 'Custom ERP, CRM, CMS, HRM, and workflow automation systems built for complex enterprise operations.',
    image: '/images/marketing/entrolabs-hero-visual.jpg',
    fallback: '/images/marketing/enterprise-cloud.jpg',
    accent: '#2563EB',
    lightBg: 'rgba(239, 246, 255, 0.96)',
    darkBg: '#1e3a8a',
    glow: 'rgba(37, 99, 235, 0.45)',
  },
  {
    key: 'mobile',
    pill: 'Mobile',
    title: 'Mobility Solutions',
    desc: 'Building native and cross-platform mobile apps that meet demanding enterprise and consumer needs.',
    image: '/images/marketing/entrolabs-solutions.jpg',
    fallback: '/images/marketing/feat-faceid.jpg',
    accent: '#0284C7',
    lightBg: 'rgba(240, 249, 255, 0.96)',
    darkBg: '#0c4a6e',
    glow: 'rgba(14, 165, 233, 0.48)',
  },
  {
    key: 'web',
    pill: 'Web',
    title: 'Web Application Development',
    desc: 'Impactful, full-scale, and next-gen web-based software tailored to your business.',
    image: '/images/marketing/feat-analytics.jpg',
    fallback: '/images/marketing/enterprise-cloud.jpg',
    accent: '#059669',
    lightBg: 'rgba(240, 253, 244, 0.96)',
    darkBg: '#14532d',
    glow: 'rgba(16, 185, 129, 0.45)',
  },
  {
    key: 'api',
    pill: 'Integration',
    title: 'API & System Integrations',
    desc: 'Robust RESTful & GraphQL APIs connecting ABDM, payment gateways, and ERP pipelines seamlessly.',
    image: '/images/marketing/whyus-workflows.jpg',
    fallback: '/images/marketing/enterprise-cloud.jpg',
    accent: '#7C3AED',
    lightBg: 'rgba(245, 243, 255, 0.96)',
    darkBg: '#4c1d95',
    glow: 'rgba(124, 58, 237, 0.45)',
  },
  {
    key: 'engineering',
    pill: 'Engineering',
    title: 'Software Product Engineering',
    desc: 'High-precision architecture and full-lifecycle product development from concept to scale.',
    image: '/images/marketing/whyus-corporate.jpg',
    fallback: '/images/marketing/enterprise-cloud.jpg',
    accent: '#EA580C',
    lightBg: 'rgba(255, 247, 237, 0.96)',
    darkBg: '#9a3412',
    glow: 'rgba(234, 88, 12, 0.45)',
  },
  {
    key: 'cloud',
    pill: 'Cloud & BPS',
    title: 'Business Process & Cloud',
    desc: 'Process automation, SaaS platforms, and resilient AWS/Azure cloud infrastructure.',
    image: '/images/marketing/enterprise-cloud.jpg',
    fallback: '/images/marketing/entrolabs-hero-visual.jpg',
    accent: '#0F766E',
    lightBg: 'rgba(240, 253, 250, 0.96)',
    darkBg: '#134e4a',
    glow: 'rgba(20, 184, 166, 0.45)',
  },
]

export default function Features() {
  const sectionRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(1) // Start on Mobility Solutions in center
  const [paused, setPaused] = useState(false)

  // Scroll-linked progression through services as user scrolls the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      if (paused) return
      if (v > 0.2 && v < 0.85) {
        const mapped = Math.min(
          SERVICES.length - 1,
          Math.max(0, Math.floor(((v - 0.2) / 0.65) * SERVICES.length))
        )
        setActiveIdx(mapped)
      }
    })
    return () => unsub()
  }, [scrollYProgress, paused])

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SERVICES.length)
    }, 4200)
    return () => clearInterval(timer)
  }, [paused])

  const getOffset = (idx) => {
    const n = SERVICES.length
    let diff = idx - activeIdx
    if (diff > n / 2) diff -= n
    if (diff < -n / 2) diff += n
    return diff
  }

  return (
    <section
      ref={sectionRef}
      id="services"
      className="features-sec features-modern-sec"
      style={{
        padding: '6.5rem 0 5.5rem',
        position: 'relative',
        background: 'transparent',
        overflow: 'hidden',
      }}
    >
      <style>{`
        .coverflow-stage {
          position: relative;
          height: 490px;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1400px;
          margin-top: 2rem;
        }
        .coverflow-watermark {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          user-select: none;
          font-size: clamp(3.5rem, 9vw, 8rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          color: rgba(15, 23, 42, 0.055);
          white-space: nowrap;
          z-index: 0;
        }
        .coverflow-card {
          position: absolute;
          width: clamp(300px, 31vw, 410px);
          height: 440px;
          border-radius: 26px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow: 0 30px 64px -18px rgba(15, 23, 42, 0.42);
          transform-style: preserve-3d;
        }
        .coverflow-card-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.9;
          z-index: 0;
          pointer-events: none;
          transition: transform 0.55s ease, opacity 0.35s ease;
        }
        .coverflow-card:hover .coverflow-card-bg-img {
          transform: scale(1.06);
          opacity: 1;
        }
        .coverflow-card-scrim {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, var(--cf-light, rgba(239, 246, 255, 0.94)) 72%);
          transition: background 0.35s ease;
        }
        .coverflow-card:hover .coverflow-card-scrim {
          background: linear-gradient(180deg, rgba(10, 18, 36, 0.22) 0%, var(--cf-dark, #1e3a8a) 84%);
        }
        .coverflow-radar-rings {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            repeating-radial-gradient(
              circle at 50% 45%,
              rgba(56, 189, 248, 0.08) 0px,
              rgba(56, 189, 248, 0.08) 1px,
              transparent 1px,
              transparent 24px
            );
          mask-image: radial-gradient(circle at 50% 45%, #000 10%, transparent 72%);
          -webkit-mask-image: radial-gradient(circle at 50% 45%, #000 10%, transparent 72%);
        }
        .coverflow-pill {
          display: inline-flex;
          align-items: center;
          padding: 0.36rem 0.95rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(15, 23, 42, 0.14);
          color: #0f172a;
          font-size: 0.78rem;
          font-weight: 700;
          backdrop-filter: blur(8px);
          transition: background 0.28s ease, color 0.28s ease, border-color 0.28s ease;
        }
        .coverflow-arrow-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #0f172a;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 1.05rem;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.2);
          transition: transform 0.22s ease, background 0.25s ease, color 0.25s ease;
        }
        .coverflow-card-title {
          font-size: clamp(1.38rem, 2.1vw, 1.75rem);
          font-weight: 800;
          color: #0f172a;
          line-height: 1.18;
          margin-bottom: 0.6rem;
          transition: color 0.28s ease;
        }
        .coverflow-card-desc {
          font-size: 0.92rem;
          color: #334155;
          line-height: 1.55;
          margin: 0;
          transition: color 0.28s ease;
        }
        .coverflow-card:hover {
          background: var(--cf-dark, #1e3a8a) !important;
          border-color: var(--cf-accent, #38bdf8);
          box-shadow: 0 32px 70px -14px var(--cf-glow, rgba(37, 99, 235, 0.45));
        }
        .coverflow-card:hover .coverflow-card-title {
          color: #ffffff;
        }
        .coverflow-card:hover .coverflow-card-desc {
          color: rgba(255, 255, 255, 0.88);
        }
        .coverflow-card:hover .coverflow-pill {
          background: var(--cf-accent, #2563eb);
          color: #ffffff;
          border-color: #ffffff;
        }
        .coverflow-card:hover .coverflow-arrow-btn {
          background: var(--cf-accent, #2563eb);
          color: #ffffff;
          transform: scale(1.1) translateX(2px);
        }
        .coverflow-explore-btn {
          background: #0f172a;
          color: #ffffff;
          padding: 0.88rem 1.85rem;
          border-radius: 999px;
          font-weight: 700;
          font-size: 0.92rem;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 14px 32px rgba(15, 23, 42, 0.25);
          transition: background 0.25s ease, transform 0.22s ease, box-shadow 0.25s ease;
        }
        .coverflow-explore-btn:hover {
          background: #2563eb;
          box-shadow: 0 18px 38px rgba(37, 99, 235, 0.42);
          transform: translateY(-2px);
        }
        .coverflow-bottom-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
          margin-top: 1.5rem;
          position: relative;
          z-index: 6;
        }
        .coverflow-circle-nav {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(15, 23, 42, 0.18);
          background: rgba(255, 255, 255, 0.92);
          color: #0f172a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
        }
        .coverflow-circle-nav:hover {
          background: #0f172a;
          color: #ffffff;
          transform: translateY(-2px);
        }
        @media (max-width: 760px) {
          .coverflow-stage {
            height: 430px;
          }
          .coverflow-card {
            width: 86vw;
            max-width: 340px;
            height: 390px;
          }
        }
      `}</style>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          className="sec-header"
          style={{ marginBottom: '1rem' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="sec-subtitle">Our Services</span>
          <h2 className="sec-title">End-to-End IT Engineering &amp; Digital Solutions.</h2>
          <p className="sec-desc">
            Scroll or select any service card to explore our full-lifecycle engineering capabilities.
          </p>
        </motion.div>

        {/* 3D Perspective Coverflow Stage */}
        <div
          className="coverflow-stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="coverflow-watermark" aria-hidden="true">
            Services · Software
          </div>

          {SERVICES.map((svc, idx) => {
            const offset = getOffset(idx)
            const absOffset = Math.abs(offset)
            const isVisible = absOffset <= 2

            const x = offset * 370
            const scale = offset === 0 ? 1 : absOffset === 1 ? 0.84 : 0.68
            const rotateY = offset === 0 ? 0 : offset > 0 ? -34 : 34
            const zIndex = 10 - absOffset * 2
            const opacity = !isVisible ? 0 : offset === 0 ? 1 : absOffset === 1 ? 0.92 : 0.45

            return (
              <motion.div
                key={svc.key}
                className="coverflow-card"
                onClick={() => setActiveIdx(idx)}
                animate={{
                  x,
                  scale,
                  rotateY,
                  opacity,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                style={{
                  zIndex,
                  background: svc.lightBg,
                  pointerEvents: isVisible ? 'auto' : 'none',
                  '--cf-light': svc.lightBg,
                  '--cf-dark': svc.darkBg,
                  '--cf-accent': svc.accent,
                  '--cf-glow': svc.glow,
                }}
              >
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="coverflow-card-bg-img"
                  loading="lazy"
                  onError={(e) => {
                    if (svc.fallback && e.currentTarget.src !== svc.fallback) {
                      e.currentTarget.src = svc.fallback
                    }
                  }}
                />
                <div className="coverflow-card-scrim" aria-hidden="true" />
                <div className="coverflow-radar-rings" aria-hidden="true" />

                <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="coverflow-pill">{svc.pill}</span>
                  <Link
                    to="/contact"
                    className="coverflow-arrow-btn"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Explore ${svc.title}`}
                  >
                    <FiArrowRight />
                  </Link>
                </div>

                <div style={{ position: 'relative', zIndex: 2 }}>
                  <h3 className="coverflow-card-title">{svc.title}</h3>
                  <p className="coverflow-card-desc">{svc.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Center Controls & Pill CTA */}
        <div className="coverflow-bottom-cta">
          <button
            type="button"
            className="coverflow-circle-nav"
            onClick={() => setActiveIdx((prev) => (prev - 1 + SERVICES.length) % SERVICES.length)}
            aria-label="Previous service"
          >
            <FiArrowLeft size={16} />
          </button>

          <Link to="/contact" className="coverflow-explore-btn">
            Explore All Services <FiArrowRight />
          </Link>

          <button
            type="button"
            className="coverflow-circle-nav"
            onClick={() => setActiveIdx((prev) => (prev + 1) % SERVICES.length)}
            aria-label="Next service"
          >
            <FiArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
