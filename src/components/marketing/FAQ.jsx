import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiArrowRight,
  FiChevronDown,
  FiLayers,
  FiMapPin,
  FiShield,
  FiZap,
} from 'react-icons/fi'
import { Tilt3D } from './Marketing3DUtils'
import '../../styles/marketing/Home.css'

function FaqRevealCard({ item, index, isOpen, onToggle }) {
  const cardRef = useRef(null)
  const iconRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [origin, setOrigin] = useState({ x: 46, y: 44, r: 640 })

  const updateOrigin = () => {
    const cardEl = cardRef.current
    const iconEl = iconRef.current
    if (!cardEl || !iconEl) return
    const cardRect = cardEl.getBoundingClientRect()
    const iconRect = iconEl.getBoundingClientRect()
    const x = iconRect.left - cardRect.left + iconRect.width / 2
    const y = iconRect.top - cardRect.top + iconRect.height / 2
    const maxDx = Math.max(x, cardRect.width - x)
    const maxDy = Math.max(y, cardRect.height - y)
    const r = Math.hypot(maxDx, maxDy) + 16
    setOrigin({ x, y, r })
  }

  const active = hovered || isOpen

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: 45 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`faq-card-item ${isOpen ? 'open' : ''}`}
      onMouseEnter={() => {
        updateOrigin()
        setHovered(true)
      }}
      onMouseLeave={() => {
        updateOrigin()
        setHovered(false)
      }}
      style={{
        '--faq-hover-bg': item.hoverBg,
        '--faq-glow': item.glow,
        '--faq-accent': item.accent,
        '--faq-icon-bg': item.iconBg,
        background: item.cardBg,
        borderColor: active ? 'rgba(255, 255, 255, 0.45)' : item.borderColor,
      }}
    >
      <motion.div
        className="faq-card-hover-fill"
        aria-hidden="true"
        style={{ background: item.hoverBg }}
        initial={false}
        animate={{
          clipPath: active
            ? `circle(${origin.r}px at ${origin.x}px ${origin.y}px)`
            : `circle(0px at ${origin.x}px ${origin.y}px)`,
          opacity: active ? 1 : 0.92,
        }}
        transition={{
          clipPath: active
            ? { duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }
            : { duration: 0.18, ease: [0.4, 0, 1, 1] },
          opacity: { duration: 0.1 },
        }}
      />

      <button
        type="button"
        className="faq-card-trigger"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <div className="faq-trigger-left">
          <div ref={iconRef} className="faq-icon-box">
            {item.icon}
          </div>
          <div className="faq-q-meta">
            <span className="faq-q-tag">
              {item.num} · {item.tag}
            </span>
            <span className="faq-q-title">{item.question}</span>
          </div>
        </div>

        <div
          className="faq-chevron-orb"
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <FiChevronDown />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="faq-answer-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const faqData = [
    {
      num: '01',
      tag: 'SERVICES',
      icon: <FiLayers />,
      cardBg: 'rgba(239, 246, 255, 0.95)',
      borderColor: 'rgba(37, 99, 235, 0.22)',
      iconBg: 'rgba(37, 99, 235, 0.12)',
      hoverBg: '#1e3a8a',
      glow: 'rgba(37, 99, 235, 0.32)',
      accent: '#2563eb',
      question: 'What services does Entro Labs IT Solutions provide?',
      answer:
        'Entro Labs provides end-to-end custom software development, native & cross-platform mobile apps (iOS & Android), e-governance platforms, IoT & connected hardware integrations, enterprise dashboards, and cloud architecture.',
    },
    {
      num: '02',
      tag: 'SECURITY & IP',
      icon: <FiShield />,
      cardBg: 'rgba(240, 253, 244, 0.95)',
      borderColor: 'rgba(5, 150, 105, 0.22)',
      iconBg: 'rgba(5, 150, 105, 0.12)',
      hoverBg: '#14532d',
      glow: 'rgba(5, 150, 105, 0.32)',
      accent: '#059669',
      question: 'Who owns the source code and intellectual property?',
      answer:
        'You do. All custom software, repositories, designs, and documentation engineered under our client engagements are 100% owned by your organization, backed by strict NDAs and bank-grade security practices.',
    },
    {
      num: '03',
      tag: 'SCALE & E-GOV',
      icon: <FiMapPin />,
      cardBg: 'rgba(255, 247, 237, 0.95)',
      borderColor: 'rgba(234, 88, 12, 0.22)',
      iconBg: 'rgba(234, 88, 12, 0.12)',
      hoverBg: '#9a3412',
      glow: 'rgba(234, 88, 12, 0.32)',
      accent: '#EA580C',
      question: 'Can Entro Labs handle enterprise and government-scale deployments?',
      answer:
        'Yes. Since 2015, we have delivered state-wide e-governance systems, e-ticketing platforms, and enterprise mobility apps handling lakhs of daily users across Hyderabad, Vijayawada, Bhimavaram, and pan-India deployments.',
    },
    {
      num: '04',
      tag: 'ENGAGEMENT',
      icon: <FiZap />,
      cardBg: 'rgba(240, 249, 255, 0.95)',
      borderColor: 'rgba(2, 132, 199, 0.22)',
      iconBg: 'rgba(2, 132, 199, 0.12)',
      hoverBg: '#0c4a6e',
      glow: 'rgba(2, 132, 199, 0.32)',
      accent: '#0284C7',
      question: 'How quickly can we kick off a new software project?',
      answer:
        'We typically begin technical discovery and architecture scoping within 48 hours of your initial consultation, followed by rapid two-week sprint milestones and continuous staging previews.',
    },
  ]

  const [openIndex, setOpenIndex] = useState(0)

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section
      id="faq"
      className="section faq-sec faq-modern-section"
    >
      <style>{`
        @keyframes faqBlobMorph {
          0%, 100% { border-radius: 42% 58% 64% 36% / 44% 38% 62% 56%; transform: rotate(0deg) scale(1); }
          50% { border-radius: 60% 40% 38% 62% / 56% 62% 38% 44%; transform: rotate(18deg) scale(1.06); }
        }
        .faq-morph-blob {
          position: absolute;
          width: 340px;
          height: 340px;
          top: 8%;
          left: -70px;
          background: radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, rgba(14, 165, 233, 0.04) 60%, transparent 75%);
          animation: faqBlobMorph 11s ease-in-out infinite;
          pointer-events: none;
          z-index: 0;
        }
        .faq-modern-section {
          position: relative;
          padding: 6.5rem 0;
          background: transparent !important;
          border-top: none !important;
          overflow: hidden;
        }
        .faq-modern-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
          gap: 3rem;
          align-items: start;
        }
        .faq-left-panel {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: left;
        }
        .faq-modern-pill {
          display: inline-block;
          width: fit-content;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          color: #2563eb;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(37, 99, 235, 0.24);
          padding: 0.38rem 1.05rem;
          border-radius: 999px;
          backdrop-filter: blur(10px);
        }
        .faq-left-panel h2 {
          font-size: clamp(2.15rem, 3.6vw, 2.85rem);
          font-weight: 850;
          color: #0f172a;
          line-height: 1.16;
          letter-spacing: -0.025em;
          margin: 0;
        }
        .faq-left-panel .faq-left-desc {
          font-size: 1.06rem;
          color: #475569;
          line-height: 1.6;
          margin: 0;
        }
        .faq-support-card-3d {
          position: relative;
          border-radius: 1.65rem;
          overflow: hidden;
          padding: 2rem;
          background: #0f172a;
          border: 1px solid rgba(15, 23, 42, 0.25);
          color: #ffffff;
          box-shadow: 0 26px 56px -18px rgba(15, 23, 42, 0.32);
          transition: all 0.35s ease;
        }
        .faq-support-card-3d:hover {
          background: #C2410C;
          border-color: rgba(255, 255, 255, 0.45);
        }
        .faq-support-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.16;
          pointer-events: none;
          transition: transform 0.6s ease, opacity 0.35s ease;
        }
        .faq-support-card-3d:hover .faq-support-bg-img {
          transform: scale(1.06);
          opacity: 0.22;
        }
        .faq-support-content {
          position: relative;
          z-index: 3;
        }
        .faq-live-status {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #7dd3fc;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 0.3rem 0.8rem;
          border-radius: 999px;
          margin-bottom: 1rem;
        }
        .faq-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #34d399;
          box-shadow: 0 0 10px #34d399;
        }
        .faq-support-content h4 {
          font-size: 1.38rem;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 0.45rem 0;
        }
        .faq-support-content p {
          font-size: 0.94rem;
          color: rgba(255, 255, 255, 0.88);
          line-height: 1.58;
          margin: 0 0 1.35rem 0;
        }
        .faq-support-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.92);
          color: #0f172a;
          font-size: 0.9rem;
          font-weight: 750;
          padding: 0.78rem 1.55rem;
          border-radius: 999px;
          text-decoration: none;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.25);
          transition: transform 0.22s ease, background 0.22s ease, color 0.22s ease;
        }
        .faq-support-cta:hover {
          transform: translateY(-2px);
          background: #2563eb;
          color: #ffffff;
        }
        .faq-right-stack {
          display: flex;
          flex-direction: column;
          gap: 1.05rem;
        }
        .faq-card-item {
          position: relative;
          border-radius: 1.35rem;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(37, 99, 235, 0.22);
          box-shadow: 0 14px 32px -18px rgba(15, 23, 42, 0.12);
          overflow: hidden;
          transition: border-color 0.32s ease, box-shadow 0.32s ease;
        }
        .faq-card-item:hover,
        .faq-card-item.open {
          border-color: rgba(255, 255, 255, 0.45);
          box-shadow: 0 24px 48px -16px var(--faq-glow, rgba(37, 99, 235, 0.38));
        }
        .faq-card-hover-fill {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          border-radius: inherit;
          will-change: clip-path;
        }
        .faq-card-trigger {
          position: relative;
          z-index: 2;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.35rem 1.55rem;
          background: transparent;
          border: none;
          cursor: pointer;
          text-align: left;
        }
        .faq-trigger-left {
          display: flex;
          align-items: center;
          gap: 1rem;
          min-width: 0;
        }
        .faq-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: var(--faq-icon-bg, rgba(37, 99, 235, 0.1));
          border: 1px solid var(--faq-accent, rgba(37, 99, 235, 0.22));
          color: var(--faq-accent, #2563eb);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.18rem;
          flex-shrink: 0;
          transition: all 0.28s ease;
        }
        .faq-card-item:hover .faq-icon-box,
        .faq-card-item.open .faq-icon-box {
          background: rgba(255, 255, 255, 0.92);
          color: var(--faq-accent, #2563eb);
          border-color: #ffffff;
        }
        .faq-q-meta {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          min-width: 0;
        }
        .faq-q-tag {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: var(--faq-accent, #2563eb);
          transition: color 0.25s ease;
        }
        .faq-q-title {
          font-size: 1.06rem;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.35;
          transition: color 0.25s ease;
        }
        .faq-card-item:hover .faq-q-tag,
        .faq-card-item.open .faq-q-tag {
          color: rgba(255, 255, 255, 0.92);
        }
        .faq-card-item:hover .faq-q-title,
        .faq-card-item.open .faq-q-title {
          color: #ffffff;
        }
        .faq-chevron-orb {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: var(--faq-icon-bg, rgba(37, 99, 235, 0.1));
          color: var(--faq-accent, #2563eb);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.28s ease;
        }
        .faq-card-item:hover .faq-chevron-orb,
        .faq-card-item.open .faq-chevron-orb {
          background: rgba(255, 255, 255, 0.22);
          color: #ffffff;
        }
        .faq-answer-panel {
          position: relative;
          z-index: 2;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.92);
          border-top: 1px solid rgba(255, 255, 255, 0.25);
        }
        .faq-answer-panel p {
          margin: 0;
          padding: 1.3rem 1.55rem 1.4rem;
          font-size: 0.96rem;
          color: #475569;
          line-height: 1.65;
        }
        @media (max-width: 991px) {
          .faq-modern-grid {
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
          .faq-left-panel {
            text-align: center;
            align-items: center;
          }
          .faq-support-card-3d {
            text-align: left;
            width: 100%;
          }
        }
        @media (max-width: 640px) {
          .faq-modern-section {
            padding: 4.5rem 0;
          }
          .faq-card-trigger {
            padding: 1.15rem 1.2rem;
          }
          .faq-answer-panel p {
            padding: 1.1rem 1.2rem;
          }
        }
      `}</style>

      <div className="faq-morph-blob" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="faq-modern-grid">
          {/* Left Panel + 3D Support CTA Card */}
          <motion.div
            className="faq-left-panel"
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="faq-modern-pill">FAQ</span>
            <h2>Frequently asked questions</h2>
            <p className="faq-left-desc">Everything you need to know about partnering with Entro Labs</p>

            <Tilt3D className="faq-support-card-3d" enableReveal={false}>
              <img
                src="/images/marketing/whyus-workflows.jpg"
                alt="Entro Labs Engineering & Solutions Desk"
                className="faq-support-bg-img"
                loading="lazy"
              />
              <div className="faq-support-content">
                <span className="faq-live-status">
                  <span className="faq-live-dot" /> ENTRO LABS SOLUTIONS DESK
                </span>
                <h4>Have a custom requirement?</h4>
                <p>Call +91-4042016637 or email support@entrolabs.com to speak with our engineering team.</p>
                <Link to="/contact" className="faq-support-cta">
                  Contact Entro Labs <FiArrowRight />
                </Link>
              </div>
            </Tilt3D>
          </motion.div>

          {/* Right Interactive Glassmorphic Accordions */}
          <div className="faq-right-stack">
            {faqData.map((item, index) => (
              <FaqRevealCard
                key={item.num}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => toggleFAQ(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
