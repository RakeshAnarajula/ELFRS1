import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiBriefcase,
  FiHeart,
  FiShoppingCart,
  FiHome,
  FiCheckCircle,
  FiArrowRight,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { Tilt3D } from './Marketing3DUtils'
import '../../styles/marketing/WhyUs.css'

const SLIDE_MS = 5000

const SOLUTIONS = [
  {
    id: 'enterprise',
    label: 'Enterprise Software',
    badge: 'ERP · CRM · CMS · HRM · EAM',
    title: 'Unified Enterprise Software Suites',
    desc: 'End-to-end enterprise platforms tailored to automate operations, unify customer pipelines, and manage assets across departments.',
    points: [
      'Custom ERP, CRM, CMS, HRM, and Enterprise Asset Management (EAM)',
      'Lead Management Systems (LMS) and marketing automation workflows',
      'Role-based access, audit trails, and centralized executive reporting',
    ],
    icon: <FiBriefcase />,
    image: '/images/marketing/entrolabs-solutions.jpg',
    fallbackImage: '/images/marketing/whyus-corporate.jpg',
    accent: '#2563eb',
  },
  {
    id: 'healthcare',
    label: 'Healthcare Solutions',
    badge: 'ABDM · SNOMED · TELEMEDICINE',
    title: 'ABDM-Compliant Healthcare Platforms',
    desc: 'Modern digital health infrastructure connecting clinics, hospitals, diagnostics, and patients with clinical precision.',
    points: [
      'ABDM-compliant EHR systems with SNOMED CT clinical terminology',
      'Telemedicine consultations, digital prescriptions, and patient portals',
      'Clinical analytics and hospital resource scheduling dashboards',
    ],
    icon: <FiHeart />,
    image: '/images/marketing/whyus-healthcare.jpg',
    fallbackImage: '/images/marketing/whyus-healthcare.jpg',
    accent: '#059669',
  },
  {
    id: 'ecommerce',
    label: 'POS & E-Commerce',
    badge: 'MULTI-STORE · PAYMENTS',
    title: 'POS, Retail & Marketplace Platforms',
    desc: 'High-conversion digital commerce ecosystems engineered for multi-store retail, digital payments, and online marketplaces.',
    points: [
      'Multi-store e-commerce storefronts and custom marketplace development',
      'Retail digital payment integrations, POS billing, and inventory sync',
      'B2C ordering, loyalty programs, and real-time dispatch tracking',
    ],
    icon: <FiShoppingCart />,
    image: '/images/marketing/whyus-retail.jpg',
    fallbackImage: '/images/marketing/whyus-retail.jpg',
    accent: '#7C3AED',
  },
  {
    id: 'egov',
    label: 'E-Governance & Telecom',
    badge: 'AP & TS STATE DEPTS · CHATBOTS',
    title: 'E-Governance, Public Welfare & Telecom',
    desc: 'Trusted by state government departments and public institutions for citizen portals, chatbots, and massive-scale digitization.',
    points: [
      'State-level e-governance portals for Andhra Pradesh & Telangana departments',
      'Public welfare citizen services and automated chatbot integrations',
      'Telecommunications software and high-concurrency public portals',
    ],
    icon: <FiHome />,
    image: '/images/marketing/whyus-government.jpg',
    fallbackImage: '/images/marketing/whyus-government.jpg',
    accent: '#EA580C',
  },
]

export default function WhyUs() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [cycleSeed, setCycleSeed] = useState(0)
  const active = SOLUTIONS[activeIdx] || SOLUTIONS[0]

  const handleSelect = (idx) => {
    setActiveIdx(idx)
    setCycleSeed((prev) => prev + 1)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SOLUTIONS.length)
      setCycleSeed((prev) => prev + 1)
    }, SLIDE_MS)
    return () => clearInterval(timer)
  }, [cycleSeed])

  return (
    <section
      id="solutions"
      className="why-us-sec whyus-modern-sec"
      style={{ padding: '6rem 0', position: 'relative', background: 'transparent' }}
    >
      <style>{`
        @keyframes auroraFloatA {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(40px, -28px, 0) scale(1.12); }
        }
        @keyframes auroraFloatB {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-36px, 24px, 0) scale(1.1); }
        }
        .whyus-aurora-a,
        .whyus-aurora-b {
          position: absolute;
          border-radius: 999px;
          filter: blur(70px);
          pointer-events: none;
          z-index: 0;
        }
        .whyus-aurora-a {
          width: 380px;
          height: 380px;
          top: 4%;
          left: -60px;
          background: radial-gradient(circle, rgba(37, 99, 235, 0.14) 0%, transparent 70%);
          animation: auroraFloatA 12s ease-in-out infinite;
        }
        .whyus-aurora-b {
          width: 420px;
          height: 420px;
          bottom: 4%;
          right: -80px;
          background: radial-gradient(circle, rgba(5, 150, 105, 0.12) 0%, transparent 70%);
          animation: auroraFloatB 14s ease-in-out infinite;
        }
        .solutions-tabs-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 2.5rem;
        }
        .solution-tab-pill {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.78rem 1.35rem;
          border-radius: 999px;
          border: 1px solid rgba(15, 23, 42, 0.3);
          background: rgba(255, 255, 255, 0.92);
          color: #475569;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          overflow: hidden;
          transition: color 0.25s ease, border-color 0.25s ease;
        }
        .solution-tab-pill.is-active {
          color: #ffffff;
          border-color: transparent;
        }
        .solution-showcase-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
          gap: 2.5rem;
          align-items: center;
          padding: 2.25rem;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(15, 23, 42, 0.25);
          box-shadow: 0 24px 56px -18px rgba(15, 23, 42, 0.12);
        }
        .solution-img-frame {
          border-radius: 18px;
          overflow: hidden;
          aspect-ratio: 16 / 11;
          background: #0f172a;
        }
        .solution-img-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 920px) {
          .solution-showcase-grid {
            grid-template-columns: 1fr;
            padding: 1.5rem;
          }
        }
      `}</style>

      <div className="whyus-aurora-a" aria-hidden="true" />
      <div className="whyus-aurora-b" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          className="why-us-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="why-us-tagline">DOMAIN SOLUTIONS</span>
          <h2>
            Specialized software built for <br className="br-desktop" />
            <span className="highlight-teal">high-impact industries.</span>
          </h2>
          <p className="why-us-subtitle">
            From ABDM-compliant Healthcare EHR and Retail POS to State E-Governance and Enterprise ERP—Entro Labs delivers domain-ready platforms.
          </p>
        </motion.div>

        {/* Framer Motion layoutId Animated Tabs */}
        <div className="solutions-tabs-row" role="tablist" aria-label="Entro Labs Domain Solutions">
          {SOLUTIONS.map((sol, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={sol.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(idx)}
                className={`solution-tab-pill ${isActive ? 'is-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="solution-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: sol.accent,
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  {sol.icon} {sol.label}
                </span>
              </button>
            )
          })}
        </div>

        <div className="solution-showcase-grid">
          <div>
            {/* 5-Second Auto-Rotation Progress Bar */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.08em', color: '#64748b' }}>
                  {String(activeIdx + 1).padStart(2, '0')} / {String(SOLUTIONS.length).padStart(2, '0')} · AUTO-ROTATING 5S
                </span>
              </div>
              <div style={{ width: '100%', height: 3, borderRadius: 999, background: 'rgba(15, 23, 42, 0.22)', overflow: 'hidden' }}>
                <motion.div
                  key={`sol-bar-${activeIdx}-${cycleSeed}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                  style={{
                    width: '100%',
                    height: '100%',
                    transformOrigin: 'left center',
                    background: active.accent,
                  }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`sol-text-${active.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: active.accent,
                    padding: '0.32rem 0.75rem',
                    borderRadius: 999,
                    background: `${active.accent}14`,
                    marginBottom: '0.9rem',
                  }}
                >
                  {active.badge}
                </span>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' }}>
                  {active.title}
                </h3>
                <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.65, marginBottom: '1.35rem' }}>
                  {active.desc}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.65rem' }}>
                  {active.points.map((pt, i) => (
                    <motion.div
                      key={pt}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}
                    >
                      <FiCheckCircle style={{ color: active.accent, flexShrink: 0, marginTop: 4 }} />
                      <span style={{ fontSize: '0.92rem', color: '#0f172a', lineHeight: 1.5 }}>{pt}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} style={{ display: 'inline-block' }}>
                  <Link
                    to="/contact"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.78rem 1.45rem',
                      borderRadius: '0.65rem',
                      background: active.accent,
                      color: '#ffffff',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      boxShadow: `0 12px 26px ${active.accent}38`,
                    }}
                  >
                    Request {active.label} Demo <FiArrowRight />
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`sol-img-${active.id}`}
              initial={{ clipPath: 'inset(0 100% 0 0 round 18px)', scale: 1.06 }}
              animate={{ clipPath: 'inset(0 0% 0 0 round 18px)', scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <Tilt3D className="solution-img-frame" enableReveal={false} maxTilt={4} liftY={3}>
                <img
                  src={active.image}
                  alt={active.title}
                  onError={(e) => {
                    if (active.fallbackImage && e.currentTarget.src !== active.fallbackImage) {
                      e.currentTarget.src = active.fallbackImage
                    }
                  }}
                />
              </Tilt3D>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
