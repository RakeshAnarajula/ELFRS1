import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiCloud, FiCode, FiServer, FiSmartphone } from 'react-icons/fi'
import '../../styles/marketing/Home.css'

const TECH_STACKS = [
  {
    id: 'frontend',
    num: '01',
    title: 'Web & Frontend',
    subtitle: 'Modern reactive interfaces & portals',
    icon: <FiCode />,
    accent: '#2563EB',
    lightBg: 'rgba(239, 246, 255, 0.96)',
    bg: '#1e3a8a',
    image: '/images/marketing/feat-analytics.jpg',
    items: ['React.js', 'Next.js', 'TypeScript', 'Angular', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
  },
  {
    id: 'mobile',
    num: '02',
    title: 'Mobile Engineering',
    subtitle: 'Native & cross-platform mobility',
    icon: <FiSmartphone />,
    accent: '#0284C7',
    lightBg: 'rgba(240, 249, 255, 0.96)',
    bg: '#0c4a6e',
    image: '/images/marketing/entrolabs-solutions.jpg',
    items: ['Flutter', 'React Native', 'Swift (iOS)', 'Kotlin (Android)', 'Offline SQLite', 'Biometric SDKs'],
  },
  {
    id: 'backend',
    num: '03',
    title: 'Backend, APIs & Data',
    subtitle: 'High-throughput services & databases',
    icon: <FiServer />,
    accent: '#7C3AED',
    lightBg: 'rgba(245, 243, 255, 0.96)',
    bg: '#4c1d95',
    image: '/images/marketing/whyus-workflows.jpg',
    items: ['Node.js', 'Python / Django', 'Java Spring Boot', '.NET Core', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    id: 'cloud',
    num: '04',
    title: 'Cloud, DevOps & IoT',
    subtitle: 'Resilient infrastructure & telemetry',
    icon: <FiCloud />,
    accent: '#059669',
    lightBg: 'rgba(240, 253, 244, 0.96)',
    bg: '#14532d',
    image: '/images/marketing/enterprise-cloud.jpg',
    items: ['AWS', 'Microsoft Azure', 'Docker & K8s', 'CI/CD Pipelines', 'MQTT / IoT', 'ABDM & SNOMED CT'],
  },
]

export default function Pricing() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TECH_STACKS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <section
      id="technologies"
      className="section pricing-sec"
      style={{
        padding: '6.5rem 0',
        position: 'relative',
        overflow: 'hidden',
        background: 'transparent',
      }}
    >
      <style>{`
        .tech-deck-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          gap: 3rem;
          align-items: center;
          margin-top: 3rem;
        }
        .tech-selector-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .tech-selector-btn {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.15rem 1.35rem;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(15, 23, 42, 0.14);
          cursor: pointer;
          text-align: left;
          overflow: hidden;
          transition: transform 0.22s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .tech-selector-btn:hover {
          transform: translateX(4px);
          border-color: var(--t-accent, #2563eb);
          background: rgba(239, 246, 255, 0.96);
          box-shadow: 0 14px 30px -10px rgba(37, 99, 235, 0.22);
        }
        .tech-deck-nav-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(15, 23, 42, 0.18);
          background: rgba(255, 255, 255, 0.92);
          color: #0f172a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.22s ease, color 0.22s ease, border-color 0.22s ease, transform 0.2s ease;
        }
        .tech-deck-nav-btn:hover {
          background: #2563eb;
          color: #ffffff;
          border-color: #2563eb;
          transform: translateY(-2px);
        }
        .tech-selector-btn.is-active {
          border-color: transparent;
          box-shadow: 0 18px 36px -12px rgba(15, 23, 42, 0.25);
        }
        .tech-deck-stage {
          position: relative;
          height: 410px;
          perspective: 1400px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          overflow: visible;
        }
        .tech-deck-card {
          position: absolute;
          left: 0;
          width: 100%;
          max-width: 500px;
          height: 390px;
          border-radius: 26px;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.16);
          box-shadow: 0 28px 60px -18px rgba(15, 23, 42, 0.42);
        }
        .tech-deck-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.92;
          z-index: 0;
          pointer-events: none;
        }
        .tech-deck-scrim {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, var(--td-light, rgba(239, 246, 255, 0.94)) 72%);
          transition: background 0.35s ease;
        }
        .tech-deck-card:hover {
          background: var(--td-dark, #1e3a8a) !important;
          border-color: var(--td-accent, #38bdf8);
        }
        .tech-deck-card:hover .tech-deck-scrim {
          background: linear-gradient(180deg, rgba(10, 18, 36, 0.25) 0%, var(--td-dark, #1e3a8a) 85%);
        }
        .tech-deck-title {
          font-size: 1.55rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 0.35rem;
          transition: color 0.28s ease;
        }
        .tech-deck-sub {
          font-size: 0.9rem;
          color: #334155;
          margin-bottom: 1.2rem;
          transition: color 0.28s ease;
        }
        .tech-deck-num {
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: var(--td-accent, #2563eb);
          transition: color 0.28s ease;
        }
        .tech-deck-icon-box {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.92);
          color: var(--td-accent, #2563eb);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 1.35rem;
          transition: background 0.28s ease, color 0.28s ease;
        }
        .tech-deck-pill {
          padding: 0.4rem 0.85rem;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 650;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(8px);
          color: #0f172a;
          border: 1px solid rgba(15, 23, 42, 0.14);
          transition: background 0.22s ease, border-color 0.22s ease, color 0.22s ease;
        }
        .tech-deck-card:hover .tech-deck-title {
          color: #ffffff;
        }
        .tech-deck-card:hover .tech-deck-sub {
          color: rgba(255, 255, 255, 0.88);
        }
        .tech-deck-card:hover .tech-deck-num {
          color: #38bdf8;
        }
        .tech-deck-card:hover .tech-deck-icon-box {
          background: rgba(255, 255, 255, 0.18);
          color: #ffffff;
        }
        .tech-deck-card:hover .tech-deck-pill {
          background: rgba(255, 255, 255, 0.16);
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.28);
        }
        .tech-deck-pill:hover {
          background: var(--td-accent, #2563eb) !important;
          color: #ffffff !important;
          border-color: #ffffff !important;
        }
        @media (max-width: 960px) {
          .tech-deck-layout {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .tech-deck-stage {
            height: 410px;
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
          <span className="sec-subtitle" style={{ color: '#2563eb' }}>Technologies &amp; Stack</span>
          <h2 className="sec-title" style={{ color: '#0f172a' }}>Modern engineering at the core</h2>
          <p className="sec-desc" style={{ color: '#475569' }}>
            Explore our battle-tested technology stack across web, mobile, backend APIs, and resilient cloud platforms.
          </p>
        </motion.div>

        <div
          className="tech-deck-layout"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left Column: Interactive Stack Selector */}
          <div className="tech-selector-list">
            {TECH_STACKS.map((stack, idx) => {
              const isActive = idx === activeIdx
              return (
                <button
                  key={stack.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`tech-selector-btn ${isActive ? 'is-active' : ''}`}
                  style={{ '--t-accent': stack.accent }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tech-stack-active-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: stack.bg,
                        zIndex: 0,
                      }}
                    />
                  )}

                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
                    <span
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 12,
                        background: isActive ? 'rgba(255, 255, 255, 0.16)' : `${stack.accent}16`,
                        color: isActive ? '#ffffff' : stack.accent,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.15rem',
                        flexShrink: 0,
                      }}
                    >
                      {stack.icon}
                    </span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1.02rem', color: isActive ? '#ffffff' : '#0f172a' }}>
                        {stack.title}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: isActive ? 'rgba(255, 255, 255, 0.8)' : '#64748b', marginTop: '0.12rem' }}>
                        {stack.subtitle}
                      </div>
                    </div>
                  </div>

                  <span
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: isActive ? '#38bdf8' : '#94a3b8',
                    }}
                  >
                    {stack.num}
                  </span>
                </button>
              )
            })}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="tech-deck-nav-btn"
                  onClick={() => setActiveIdx((prev) => (prev - 1 + TECH_STACKS.length) % TECH_STACKS.length)}
                  aria-label="Previous stack"
                >
                  <FiArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  className="tech-deck-nav-btn"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % TECH_STACKS.length)}
                  aria-label="Next stack"
                >
                  <FiArrowRight size={15} />
                </button>
              </div>

              <Link
                to="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  color: '#2563eb',
                }}
              >
                Discuss Architecture <FiArrowRight />
              </Link>
            </div>
          </div>

          {/* Right Column: 3D Layered Card Stack (fanned to the right side) */}
          <div className="tech-deck-stage">
            {TECH_STACKS.map((stack, idx) => {
              const offset = (idx - activeIdx + TECH_STACKS.length) % TECH_STACKS.length
              const isFront = offset === 0
              const x = offset * 62
              const y = 0
              const scale = 1 - offset * 0.05
              const rotateY = offset === 0 ? 0 : -10
              const zIndex = TECH_STACKS.length - offset
              const opacity = 1 - offset * 0.14

              return (
                <motion.div
                  key={stack.id}
                  className="tech-deck-card"
                  onClick={() => setActiveIdx(idx)}
                  animate={{
                    x,
                    y,
                    scale,
                    rotateY,
                    opacity,
                  }}
                  transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                  style={{
                    zIndex,
                    background: stack.lightBg,
                    '--td-light': stack.lightBg,
                    '--td-dark': stack.bg,
                    '--td-accent': stack.accent,
                  }}
                >
                  <img src={stack.image} alt={stack.title} className="tech-deck-bg-img" loading="lazy" />
                  <div className="tech-deck-scrim" aria-hidden="true" />

                  <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="tech-deck-icon-box">
                      {stack.icon}
                    </span>
                    <span className="tech-deck-num">
                      STACK {stack.num} / 04
                    </span>
                  </div>

                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <h3 className="tech-deck-title">
                      {stack.title}
                    </h3>
                    <p className="tech-deck-sub">
                      {stack.subtitle}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {stack.items.map((item) => (
                        <motion.span
                          key={item}
                          className="tech-deck-pill"
                          whileHover={isFront ? { scale: 1.08, y: -2 } : undefined}
                          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
