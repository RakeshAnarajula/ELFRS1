import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiBookOpen, FiShield, FiTrendingUp, FiCreditCard } from 'react-icons/fi'
import { Tilt3D } from './Marketing3DUtils'
import '../../styles/marketing/Home.css'

const FEATURED_PROJECTS = [
  {
    tag: 'ED-TECH PLATFORM',
    metric: '100K+ Students',
    title: 'RIZEE — Online Learning & Exam Prep',
    desc: 'High-concurrency learning, adaptive test series, and performance analytics platform serving thousands of students.',
    icon: <FiBookOpen />,
    image: '/images/marketing/case-education.jpg',
    fallback: '/images/marketing/feat-analytics.jpg',
    accent: '#2563EB',
    lightBg: 'rgba(239, 246, 255, 0.96)',
    darkBg: '#1e3a8a',
  },
  {
    tag: 'E-GOVERNANCE',
    metric: '3 State Govts',
    title: 'State Government & Public Welfare Portals',
    desc: 'Large-scale digitization and citizen service portals deployed for state departments in Andhra Pradesh, Telangana, and Bihar.',
    icon: <FiShield />,
    image: '/images/marketing/whyus-government.jpg',
    fallback: '/images/marketing/enterprise-cloud.jpg',
    accent: '#059669',
    lightBg: 'rgba(240, 253, 244, 0.96)',
    darkBg: '#14532d',
  },
  {
    tag: 'ENTERPRISE',
    metric: '4.2x Pipeline',
    title: 'Lead Management Systems (LMS) & CRM',
    desc: 'Custom automated lead pipelines, sales routing, and analytics dashboards built for high-growth enterprises.',
    icon: <FiTrendingUp />,
    image: '/images/marketing/whyus-corporate.jpg',
    fallback: '/images/marketing/entrolabs-hero-visual.jpg',
    accent: '#7C3AED',
    lightBg: 'rgba(245, 243, 255, 0.96)',
    darkBg: '#4c1d95',
  },
  {
    tag: 'RETAIL & FINTECH',
    metric: '500+ Stores',
    title: 'Retail Digital Payment & POS Solutions',
    desc: 'Multi-store POS, payment gateway integrations, and e-commerce marketplaces engineered for seamless retail operations.',
    icon: <FiCreditCard />,
    image: '/images/marketing/whyus-retail.jpg',
    fallback: '/images/marketing/entrolabs-solutions.jpg',
    accent: '#EA580C',
    lightBg: 'rgba(255, 247, 237, 0.96)',
    darkBg: '#9a3412',
  },
]

const CLIENT_REVIEWS = [
  {
    name: 'State E-Governance Program',
    role: 'Public Sector Digitization, AP & Telangana',
    tag: 'E-GOVERNANCE',
    accent: '#2563EB',
    cardBg: 'rgba(255, 247, 237, 0.94)',
    borderColor: 'rgba(37, 99, 235, 0.25)',
    hoverBg: '#1e3a8a',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80',
    text: '"Entro Labs engineered resilient citizen portals and mobile workflows that scaled seamlessly across state departments."',
  },
  {
    name: 'RIZEE Leadership Team',
    role: 'Online Learning Platform',
    tag: 'ED-TECH',
    accent: '#EA580C',
    cardBg: 'rgba(240, 253, 250, 0.94)',
    borderColor: 'rgba(234, 88, 12, 0.25)',
    hoverBg: '#9a3412',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
    text: '"Their product engineering team helped us deliver fast, reliable online assessments and analytics to students nationwide."',
  },
  {
    name: 'Apex Clinical Network',
    role: 'ABDM Healthcare & Telemedicine',
    tag: 'HEALTHCARE',
    accent: '#059669',
    cardBg: 'rgba(239, 246, 255, 0.94)',
    borderColor: 'rgba(5, 150, 105, 0.25)',
    hoverBg: '#134e4a',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=256&q=80',
    text: '"Entro Labs delivered an ABDM-compliant EHR and telemedicine suite with SNOMED integration and zero rollout downtime."',
  },
  {
    name: 'Metro Retail Group',
    role: 'POS & Multi-Store E-Commerce',
    tag: 'RETAIL & POS',
    accent: '#7C3AED',
    cardBg: 'rgba(240, 249, 255, 0.94)',
    borderColor: 'rgba(124, 58, 237, 0.25)',
    hoverBg: '#4c1d95',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&q=80',
    text: '"Our multi-store e-commerce and digital payment integrations run smoothly thanks to Entro Labs\' robust API architecture."',
  },
  {
    name: 'Vanguard InfraTech',
    role: 'Enterprise ERP & IoT Operations',
    tag: 'ENTERPRISE IOT',
    accent: '#0284C7',
    cardBg: 'rgba(245, 243, 255, 0.94)',
    borderColor: 'rgba(2, 132, 199, 0.25)',
    hoverBg: '#0c4a6e',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    text: '"Real-time IoT telemetry and automated ERP dashboards gave our operations team complete visibility across every site."',
  },
]

export default function Testimonials() {
  const [activeProject, setActiveProject] = useState(0)
  const [paused, setPaused] = useState(false)
  const [activeReview, setActiveReview] = useState(1)
  const [reviewPaused, setReviewPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveProject((prev) => (prev + 1) % FEATURED_PROJECTS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused])

  useEffect(() => {
    if (reviewPaused) return undefined
    const revTimer = setInterval(() => {
      // Decrement index so cards flow smoothly Left -> Middle (big) -> Right (small)
      setActiveReview((prev) => (prev - 1 + CLIENT_REVIEWS.length) % CLIENT_REVIEWS.length)
    }, 3600)
    return () => clearInterval(revTimer)
  }, [reviewPaused])

  return (
    <section
      id="projects"
      className="section testimonials-sec"
      style={{
        padding: '6rem 0',
        background: 'transparent',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @keyframes entrolabsMarqueeLeft {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .projects-expand-gallery {
          display: flex;
          gap: 1rem;
          height: 430px;
          margin-bottom: 4rem;
        }
        .project-expand-panel {
          position: relative;
          flex: 0.85;
          border-radius: 24px;
          overflow: hidden;
          cursor: pointer;
          border: 1px solid rgba(15, 23, 42, 0.14);
          box-shadow: 0 20px 44px -14px rgba(15, 23, 42, 0.16);
          background: var(--p-light, rgba(239, 246, 255, 0.96));
          transition: flex 0.55s cubic-bezier(0.22, 1, 0.36, 1), background 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.65rem;
        }
        .project-expand-panel.is-active {
          flex: 2.65;
          border-color: var(--p-accent, #2563eb);
          box-shadow: 0 28px 60px -16px rgba(15, 23, 42, 0.25);
        }
        .project-expand-panel:hover {
          background: var(--p-dark, #1e3a8a);
          border-color: var(--p-accent, #38bdf8);
        }
        .project-expand-scrim {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, var(--p-light, rgba(239, 246, 255, 0.94)) 72%);
          transition: background 0.35s ease;
        }
        .project-expand-panel:hover .project-expand-scrim {
          background: linear-gradient(180deg, rgba(10, 18, 36, 0.22) 0%, var(--p-dark, #1e3a8a) 84%);
        }
        .project-expand-title {
          color: #0f172a;
          transition: color 0.28s ease, font-size 0.3s ease;
        }
        .project-expand-p {
          color: #334155;
          transition: color 0.28s ease;
        }
        .project-expand-panel:hover .project-expand-title {
          color: #ffffff;
        }
        .project-expand-panel:hover .project-expand-p {
          color: rgba(255, 255, 255, 0.88);
        }
        .project-expand-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.84rem;
          font-weight: 700;
          color: #0f172a;
          padding: 0.45rem 0.95rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(15, 23, 42, 0.16);
          transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease, transform 0.2s ease;
        }
        .project-expand-panel:hover .project-expand-cta {
          background: rgba(255, 255, 255, 0.16);
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.32);
        }
        .project-expand-cta:hover {
          background: var(--p-accent, #2563eb) !important;
          color: #ffffff !important;
          border-color: #ffffff !important;
          transform: translateY(-2px);
        }
        .project-expand-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.88;
          z-index: 0;
          transition: transform 0.65s ease, opacity 0.35s ease;
        }
        .project-expand-panel.is-active .project-expand-bg {
          transform: scale(1.04);
          opacity: 0.96;
        }
        .project-expand-scrim {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(180deg, rgba(10, 18, 36, 0.18) 0%, rgba(10, 18, 36, 0.88) 100%);
        }
        .project-expand-desc {
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, opacity 0.35s ease, margin 0.35s ease;
        }
        .project-expand-panel.is-active .project-expand-desc {
          max-height: 160px;
          opacity: 1;
          margin-top: 0.6rem;
        }
        .testimonials-marquee-card:hover .quote-text,
        .testimonials-marquee-card:hover .author-name {
          color: #ffffff !important;
        }
        .testimonials-marquee-card:hover .author-role {
          color: rgba(255, 255, 255, 0.82) !important;
        }
        .testimonials-marquee-card:hover .marquee-logo-badge {
          background: rgba(255, 255, 255, 0.16) !important;
          border-color: rgba(255, 255, 255, 0.28) !important;
          color: #ffffff !important;
        }
        .testimonials-marquee-card:hover .marquee-logo-tag {
          color: rgba(255, 255, 255, 0.92) !important;
          background: rgba(255, 255, 255, 0.14) !important;
        }
        .testimonials-marquee-shell {
          display: flex;
          width: 100%;
          overflow: hidden;
          padding: 0.75rem 0 1.25rem;
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
          mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
        }
        .testimonials-marquee-track {
          display: flex;
          width: max-content;
          gap: 1.5rem;
          animation: entrolabsMarqueeLeft 34s linear infinite;
        }
        .testimonials-marquee-shell:hover .testimonials-marquee-track {
          animation-play-state: paused;
        }
        .testimonials-marquee-card {
          width: clamp(310px, 28vw, 400px);
          flex-shrink: 0;
          padding: 2rem;
          border-radius: 1.35rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 205px;
        }
        .voices-flow-stage {
          position: relative;
          height: 320px;
          display: flex;
          align-items: center;
          justify-content: center;
          max-width: 1320px;
          margin: 0 auto;
          overflow: visible;
        }
        .voices-flow-item {
          position: absolute;
          width: clamp(270px, 26vw, 345px);
          cursor: pointer;
        }
        .voices-card {
          border-radius: 1.4rem;
          padding: 2rem;
          width: 100%;
          min-height: 230px;
          transition: box-shadow 0.35s ease;
        }
        .voices-flow-item.is-center .voices-card {
          box-shadow: 0 26px 56px -16px rgba(15, 23, 42, 0.2);
        }
        .voices-nav-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(15, 23, 42, 0.16);
          background: rgba(255, 255, 255, 0.92);
          color: #0f172a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
          transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
        }
        .voices-nav-btn:hover {
          background: #2563eb;
          color: #ffffff;
          border-color: #2563eb;
          transform: translateY(-2px);
        }
        @media (max-width: 900px) {
          .voices-flow-stage {
            height: 290px;
          }
          .voices-flow-item {
            width: 88vw;
            max-width: 380px;
          }
          .voices-flow-item.is-side {
            pointer-events: none;
          }
        }
        @media (max-width: 900px) {
          .projects-expand-gallery {
            flex-direction: column;
            height: auto;
          }
          .project-expand-panel {
            min-height: 150px;
          }
          .project-expand-panel.is-active {
            min-height: 290px;
          }
        }
      `}</style>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          className="sec-header"
          style={{ marginBottom: '3.25rem' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="sec-subtitle" style={{ color: '#2563eb' }}>Projects &amp; Case Studies</span>
          <h2 className="sec-title" style={{ color: '#0f172a' }}>250+ Projects Delivered Across Sectors.</h2>
          <p className="sec-desc" style={{ color: '#475569' }}>
            From online learning platforms like RIZEE to state e-governance, healthcare, and retail payment systems.
          </p>
        </motion.div>

        <div
          className="projects-expand-gallery"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {FEATURED_PROJECTS.map((proj, idx) => {
            const isActive = idx === activeProject
            return (
              <div
                key={proj.title}
                className={`project-expand-panel ${isActive ? 'is-active' : ''}`}
                style={{ '--p-accent': proj.accent, '--p-light': proj.lightBg, '--p-dark': proj.darkBg }}
                onMouseEnter={() => setActiveProject(idx)}
                onClick={() => setActiveProject(idx)}
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="project-expand-bg"
                  loading="lazy"
                  onError={(e) => {
                    if (proj.fallback && e.currentTarget.src !== proj.fallback) {
                      e.currentTarget.src = proj.fallback
                    }
                  }}
                />
                <div className="project-expand-scrim" aria-hidden="true" />

                <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
                  <span
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: isActive ? proj.accent : 'rgba(255, 255, 255, 0.16)',
                      color: '#ffffff',
                      fontSize: '1.15rem',
                      flexShrink: 0,
                      transition: 'background 0.3s ease',
                    }}
                  >
                    {proj.icon}
                  </span>
                  {isActive && (
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        color: '#ffffff',
                        padding: '0.3rem 0.72rem',
                        borderRadius: 999,
                        background: 'rgba(255, 255, 255, 0.16)',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      {proj.metric}
                    </span>
                  )}
                </div>

                <div style={{ position: 'relative', zIndex: 2 }}>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.09em',
                      color: '#38bdf8',
                      marginBottom: '0.3rem',
                    }}
                  >
                    {proj.tag}
                  </span>
                  <h3
                    className="project-expand-title"
                    style={{
                      fontSize: isActive ? '1.38rem' : '1.02rem',
                      fontWeight: 800,
                      lineHeight: 1.25,
                      margin: 0,
                    }}
                  >
                    {proj.title}
                  </h3>
                  <div className="project-expand-desc">
                    <p className="project-expand-p" style={{ fontSize: '0.92rem', lineHeight: 1.55, margin: '0 0 0.85rem' }}>
                      {proj.desc}
                    </p>
                    <Link
                      to="/contact"
                      className="project-expand-cta"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Delivered by Entro Labs <FiArrowUpRight />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Client Voices 3-Card Spotlight Carousel */}
      <div
        className="container"
        style={{ position: 'relative', zIndex: 2 }}
        onMouseEnter={() => setReviewPaused(true)}
        onMouseLeave={() => setReviewPaused(false)}
      >
        <motion.div
          className="sec-header"
          style={{ marginBottom: '2.5rem', textAlign: 'center' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="sec-subtitle" style={{ color: '#2563eb' }}>Client Voices</span>
          <h3 className="sec-title" style={{ color: '#0f172a', fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)' }}>
            Trusted by Leaders Across Sectors
          </h3>
        </motion.div>

        <div className="voices-flow-stage">
          {CLIENT_REVIEWS.map((rev, idx) => {
            const n = CLIENT_REVIEWS.length
            let offset = idx - activeReview
            if (offset > n / 2) offset -= n
            if (offset < -n / 2) offset += n
            // Keep 4th card off-stage smoothly
            const isCenter = offset === 0
            const isVisible = Math.abs(offset) <= 1

            const x = offset * 375
            const scale = isCenter ? 1.08 : Math.abs(offset) === 1 ? 0.84 : 0.7
            const zIndex = isCenter ? 10 : Math.abs(offset) === 1 ? 5 : 1
            const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.88 : 0

            return (
              <motion.div
                key={rev.name}
                className={`voices-flow-item ${isCenter ? 'is-center' : 'is-side'}`}
                onClick={() => setActiveReview(idx)}
                animate={{ x, scale, opacity }}
                transition={{
                  x: { type: 'spring', stiffness: 190, damping: 24 },
                  scale: { type: 'spring', stiffness: 190, damping: 24 },
                  opacity: { duration: 0.2 },
                }}
                style={{
                  zIndex,
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
              >
                <Tilt3D
                  className="testimonial-card testimonials-marquee-card voices-card"
                  accentGlow={rev.accent}
                  hoverBg={rev.hoverBg}
                  style={{
                    '--card-accent': rev.accent,
                    width: '100%',
                    background: rev.cardBg,
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${rev.borderColor}`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.95rem',
                        marginBottom: '1.15rem',
                      }}
                    >
                      <div
                        className="marquee-logo-badge"
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          padding: 2,
                          background: `${rev.accent}22`,
                          border: `2px solid ${rev.accent}66`,
                          overflow: 'hidden',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          transition: 'background 0.3s ease, border-color 0.3s ease, transform 0.3s ease',
                        }}
                      >
                        <img
                          src={rev.avatar}
                          alt={rev.name}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      </div>
                      <div>
                        <div
                          className="author-name"
                          style={{
                            fontWeight: 800,
                            fontSize: '1.05rem',
                            color: '#0f172a',
                          }}
                        >
                          {rev.name}
                        </div>
                        <div
                          className="author-role"
                          style={{
                            fontSize: '0.78rem',
                            color: '#64748b',
                            marginTop: '0.15rem',
                          }}
                        >
                          {rev.role}
                        </div>
                      </div>
                    </div>

                    <p
                      className="quote-text"
                      style={{
                        color: '#0f172a',
                        fontSize: '0.94rem',
                        lineHeight: 1.62,
                        fontStyle: 'italic',
                        margin: 0,
                      }}
                    >
                      {rev.text}
                    </p>
                  </div>
                </Tilt3D>
              </motion.div>
            )
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.85rem', marginTop: '2rem' }}>
          <button
            type="button"
            className="voices-nav-btn"
            onClick={() => setActiveReview((prev) => (prev - 1 + CLIENT_REVIEWS.length) % CLIENT_REVIEWS.length)}
            aria-label="Previous client testimonial"
          >
            <FiArrowLeft size={17} />
          </button>
          <button
            type="button"
            className="voices-nav-btn"
            onClick={() => setActiveReview((prev) => (prev + 1) % CLIENT_REVIEWS.length)}
            aria-label="Next client testimonial"
          >
            <FiArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}
