import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMapPin, FiClock, FiArrowRight, FiCode, FiSmartphone, FiServer, FiLayers } from 'react-icons/fi'
import { Tilt3D } from '../../components/marketing/Marketing3DUtils'
import '../../styles/marketing/About.css'

const OPEN_ROLES = [
  {
    title: 'Full-Stack React & Node.js Engineer',
    dept: 'Enterprise Web Engineering',
    location: 'Hyderabad (Madhapur) / Hybrid',
    type: 'Full-Time',
    icon: <FiCode />,
    sketch: '/images/marketing/whyus-workflows-sketch.svg',
    accent: '#2563EB',
    lightBg: 'rgba(239, 246, 255, 0.94)',
    darkBg: '#1e3a8a',
  },
  {
    title: 'Mobile App Developer (Flutter / Native iOS & Android)',
    dept: 'Mobility Solutions',
    location: 'Hyderabad / Vijayawada',
    type: 'Full-Time',
    icon: <FiSmartphone />,
    sketch: '/images/marketing/whyus-scale-sketch.svg',
    accent: '#0284C7',
    lightBg: 'rgba(240, 249, 255, 0.94)',
    darkBg: '#0c4a6e',
  },
  {
    title: 'Backend & API Architect (Python / Java)',
    dept: 'E-Governance & Healthcare',
    location: 'Hyderabad (Madhapur)',
    type: 'Full-Time',
    icon: <FiServer />,
    sketch: '/images/marketing/whyus-compliance-sketch.svg',
    accent: '#059669',
    lightBg: 'rgba(240, 253, 244, 0.94)',
    darkBg: '#14532d',
  },
  {
    title: 'UI/UX Product Designer',
    dept: 'Design & Prototyping',
    location: 'Hyderabad / Remote',
    type: 'Full-Time',
    icon: <FiLayers />,
    sketch: '/images/marketing/case-education-sketch.jpg',
    accent: '#7C3AED',
    lightBg: 'rgba(245, 243, 255, 0.94)',
    darkBg: '#4c1d95',
  },
]

export default function Careers() {
  return (
    <main className="about-page" style={{ paddingTop: '7.5rem', paddingBottom: '5rem' }}>
      <style>{`
        .career-role-card h3,
        .career-role-card span,
        .career-role-card a {
          transition: color 0.28s ease, background 0.28s ease;
        }
        .career-role-card:hover h3,
        .career-role-card:hover a {
          color: #ffffff !important;
        }
        .career-role-card:hover span {
          color: rgba(255, 255, 255, 0.88) !important;
        }
        .career-role-card:hover .career-role-icon,
        .career-role-card:hover .career-role-dept {
          background: rgba(255, 255, 255, 0.18) !important;
          color: #ffffff !important;
        }
        .career-role-sketch {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0.16;
          pointer-events: none;
          mix-blend-mode: multiply;
          transition: opacity 0.3s ease, transform 0.45s ease, filter 0.3s ease;
          z-index: 0;
        }
        .career-role-card:hover .career-role-sketch {
          opacity: 0.18;
          transform: scale(1.05);
          mix-blend-mode: normal;
          filter: brightness(0) invert(1);
        }
      `}</style>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          className="about-hero"
          style={{ paddingTop: '1.5rem', paddingBottom: '3rem' }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="about-subtitle" style={{ color: '#2563eb' }}>
            CAREERS AT ENTRO LABS
          </span>
          <h1>
            Build software that powers{' '}
            <span style={{ color: '#2563eb' }}>enterprises &amp; public scale.</span>
          </h1>
          <p style={{ maxWidth: 740, margin: '1rem auto 0', color: '#475569' }}>
            Join our engineering, mobile, design, and cloud teams in Hyderabad, Vijayawada, and Bhimavaram as we build next-generation digital platforms.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            marginBottom: '3.5rem',
          }}
        >
          {OPEN_ROLES.map((role, idx) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Tilt3D
                enableReveal={true}
                hoverBg={role.darkBg}
                accentGlow="rgba(15, 23, 42, 0.35)"
                maxTilt={4}
                liftY={4}
                className="career-role-card"
                style={{
                  padding: '1.85rem',
                  borderRadius: '20px',
                  background: role.lightBg,
                  border: '1px solid rgba(15, 23, 42, 0.25)',
                  boxShadow: '0 14px 36px rgba(15, 23, 42, 0.06)',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span
                      className="career-role-icon"
                      data-reveal-origin="true"
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 12,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: `${role.accent}18`,
                        color: role.accent,
                        fontSize: '1.2rem',
                      }}
                    >
                      {role.icon}
                    </span>
                    <span
                      className="career-role-dept"
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: role.accent,
                        padding: '0.25rem 0.65rem',
                        borderRadius: 999,
                        background: `${role.accent}14`,
                      }}
                    >
                      {role.dept}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.75rem' }}>
                    {role.title}
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.84rem', color: '#64748b' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <FiMapPin /> {role.location}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <FiClock /> {role.type}
                    </span>
                  </div>
                </div>

                <img
                  src={role.sketch}
                  alt=""
                  aria-hidden="true"
                  className="career-role-sketch"
                  loading="lazy"
                />

                <div style={{ marginTop: '1.5rem', position: 'relative', zIndex: 1 }}>
                  <Link
                    to="/contact"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      color: role.accent,
                    }}
                  >
                    Apply Now <FiArrowRight />
                  </Link>
                </div>
              </Tilt3D>
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#475569', marginBottom: '1rem' }}>
            Don&apos;t see a matching role? Send your resume to{' '}
            <a href="mailto:support@entrolabs.com" style={{ color: '#2563eb', fontWeight: 700 }}>
              support@entrolabs.com
            </a>
          </p>
        </div>
      </div>
    </main>
  )
}
