import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiCpu, FiGlobe, FiShield, FiUsers } from 'react-icons/fi'
import { Tilt3D } from '../../components/marketing/Marketing3DUtils'
import '../../styles/marketing/About.css'

gsap.registerPlugin(ScrollTrigger)

function MaskedSplitWords({ text, ready, startDelay = 0, highlight = false }) {
  const words = String(text || '').split(' ')
  return (
    <>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'bottom',
            paddingBottom: '0.08em',
            marginRight: idx === words.length - 1 ? 0 : '0.25em',
          }}
        >
          <motion.span
            style={{
              display: 'inline-block',
              color: highlight ? '#2563eb' : undefined,
            }}
            initial={{ y: '115%', opacity: 0 }}
            animate={ready ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
            transition={{
              duration: 0.78,
              delay: startDelay + idx * 0.065,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </>
  )
}

export default function About() {
  const mainRef = useRef(null)
  const [textReady, setTextReady] = useState(() => Boolean(typeof window !== 'undefined' && window.__entrolabsPreloaderDone))

  useEffect(() => {
    if (typeof window !== 'undefined' && window.__entrolabsPreloaderDone) {
      setTextReady(true)
      return undefined
    }
    const onReveal = () => setTextReady(true)
    window.addEventListener('entrolabs-loader-reveal', onReveal)
    const fallbackTimer = setTimeout(() => setTextReady(true), 1700)
    return () => {
      window.removeEventListener('entrolabs-loader-reveal', onReveal)
      clearTimeout(fallbackTimer)
    }
  }, [])

  useEffect(() => {
    const el = mainRef.current
    if (!el) return undefined

    const ctx = gsap.context(() => {
      gsap.from('.about-stat-item', {
        y: 28,
        rotateX: 12,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-stats-grid',
          start: 'top 86%',
        },
      })

      gsap.from('.value-item-box', {
        y: 34,
        rotateX: 10,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.values-list-grid',
          start: 'top 85%',
        },
      })
    }, el)

    return () => ctx.revert()
  }, [])

  const stats = [
    {
      step: '01 · ORIGIN',
      number: '2015',
      label: 'Founded in Hyderabad',
      sub: 'Started engineering custom enterprise & public-sector platforms.',
      sketch: '/images/marketing/whyus-workflows-sketch.svg',
      accent: '#2563EB',
      cardBg: 'rgba(239, 246, 255, 0.95)',
      borderColor: 'rgba(37, 99, 235, 0.24)',
      glow: 'rgba(37, 99, 235, 0.3)',
      hoverBg: '#1e3a8a',
    },
    {
      step: '02 · EXPANSION',
      number: '3 Cities',
      label: 'HYD · VJA · BVRM',
      sub: 'Expanded delivery hubs across Hyderabad, Vijayawada & Bhimavaram.',
      sketch: '/images/marketing/case-education-sketch.jpg',
      accent: '#0284C7',
      cardBg: 'rgba(240, 249, 255, 0.95)',
      borderColor: 'rgba(2, 132, 199, 0.24)',
      glow: 'rgba(2, 132, 199, 0.3)',
      hoverBg: '#0c4a6e',
    },
    {
      step: '03 · SCALE',
      number: '250+',
      label: 'Projects Delivered',
      sub: 'Shipped enterprise ERP, ABDM healthcare & state e-governance apps.',
      sketch: '/images/marketing/whyus-scale-sketch.svg',
      accent: '#059669',
      cardBg: 'rgba(240, 253, 244, 0.95)',
      borderColor: 'rgba(5, 150, 105, 0.24)',
      glow: 'rgba(5, 150, 105, 0.3)',
      hoverBg: '#14532d',
    },
    {
      step: '04 · RELIABILITY',
      number: '99.97%',
      label: 'Platform Reliability',
      sub: 'Sustained mission-critical uptime, security & post-launch support.',
      sketch: '/images/marketing/whyus-compliance-sketch.svg',
      accent: '#7C3AED',
      cardBg: 'rgba(245, 243, 255, 0.95)',
      borderColor: 'rgba(124, 58, 237, 0.24)',
      glow: 'rgba(124, 58, 237, 0.3)',
      hoverBg: '#4c1d95',
    },
  ]

  const values = [
    {
      num: '01',
      pill: 'PRECISION',
      icon: <FiCpu />,
      title: 'Engineering Precision',
      desc: 'We architect clean, maintainable web, mobile, and cloud systems designed for long-term performance.',
      image: '/images/marketing/entrolabs-hero-visual.jpg',
      accent: '#2563EB',
      cardBg: 'rgba(239, 246, 255, 0.96)',
      hoverBg: '#1e3a8a',
      glow: 'rgba(37, 99, 235, 0.35)',
    },
    {
      num: '02',
      pill: 'SECURITY',
      icon: <FiShield />,
      title: 'Uncompromising Security',
      desc: 'Enterprise and e-governance data demands trust. We build with end-to-end encryption and strict access controls.',
      image: '/images/marketing/whyus-workflows.jpg',
      accent: '#059669',
      cardBg: 'rgba(240, 253, 244, 0.96)',
      hoverBg: '#14532d',
      glow: 'rgba(5, 150, 105, 0.35)',
    },
    {
      num: '03',
      pill: 'SCALE',
      icon: <FiGlobe />,
      title: 'Built for Public & Enterprise Scale',
      desc: 'From Hyderabad, Vijayawada, and Bhimavaram to pan-India state rollouts, our platforms scale effortlessly.',
      image: '/images/marketing/whyus-government.jpg',
      accent: '#EA580C',
      cardBg: 'rgba(255, 247, 237, 0.96)',
      hoverBg: '#9a3412',
      glow: 'rgba(234, 88, 12, 0.35)',
    },
    {
      num: '04',
      pill: 'PARTNERSHIP',
      icon: <FiUsers />,
      title: 'Client-First Partnership',
      desc: 'Technology should solve real operational bottlenecks. We collaborate closely from discovery through post-launch scale.',
      image: '/images/marketing/about-team.jpg',
      accent: '#7C3AED',
      cardBg: 'rgba(245, 243, 255, 0.96)',
      hoverBg: '#4c1d95',
      glow: 'rgba(124, 58, 237, 0.35)',
    },
  ]

  const LENS_PHOTOS = [
    { src: '/images/marketing/about-team.jpg', label: 'ENGINEERING COLLABORATION', focal: 'TEAM · HYDERABAD' },
    { src: '/images/marketing/entrolabs-hero-visual.jpg', label: 'ENTERPRISE ARCHITECTURE', focal: 'SYSTEMS · SCALE' },
    { src: '/images/marketing/whyus-corporate.jpg', label: 'HYDERABAD HQ STUDIO', focal: 'MADHAPUR · HQ' },
    { src: '/images/marketing/enterprise-cloud.jpg', label: 'CLOUD & INFRASTRUCTURE', focal: 'AWS · AZURE' },
    { src: '/images/marketing/entrolabs-solutions.jpg', label: 'WEB & MOBILE PLATFORMS', focal: 'REACT · FLUTTER' },
  ]
  const [lensIdx, setLensIdx] = useState(0)

  useEffect(() => {
    const lensTimer = setInterval(() => {
      setLensIdx((prev) => (prev + 1) % LENS_PHOTOS.length)
    }, 5000)
    return () => clearInterval(lensTimer)
  }, [LENS_PHOTOS.length])

  const [activeValIdx, setActiveValIdx] = useState(0)
  const [valPaused, setValPaused] = useState(false)

  useEffect(() => {
    if (valPaused) return undefined
    const timer = setInterval(() => {
      setActiveValIdx((prev) => (prev + 1) % values.length)
    }, 4200)
    return () => clearInterval(timer)
  }, [valPaused, values.length])

  const getValOffset = (idx) => {
    const n = values.length
    let diff = idx - activeValIdx
    if (diff > n / 2) diff -= n
    if (diff < -n / 2) diff += n
    return diff
  }

  return (
    <main ref={mainRef} className="about-page">
      {/* Hero Section with Global Three.js Backdrop & Split Reveal */}
      <section className="about-hero-stage">
        <div className="about-hero">
          <div style={{ overflow: 'hidden', display: 'inline-block', marginBottom: '1.25rem' }}>
            <motion.span
              className="about-subtitle"
              style={{ marginBottom: 0, color: '#2563eb' }}
              initial={{ y: '115%', opacity: 0 }}
              animate={textReady ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              ABOUT US
            </motion.span>
          </div>

          <h1>
            <MaskedSplitWords text="Engineering digital platforms that" ready={textReady} startDelay={0.08} />{' '}
            <MaskedSplitWords text="power modern enterprises." ready={textReady} startDelay={0.34} highlight />
          </h1>

          <div style={{ overflow: 'hidden', maxWidth: '820px', margin: '0 auto 3rem' }}>
            <motion.p
              initial={{ y: '105%', opacity: 0 }}
              animate={textReady ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              style={{ margin: 0 }}
            >
              Founded in 2015, Entro Labs IT Solutions Private Limited builds custom web &amp; mobile applications, e-governance infrastructure, IoT ecosystems, and enterprise analytics—helping organizations digitize with confidence.
            </motion.p>
          </div>

          {/* HD Visual 3D Card Stack Showcase (matching Technologies & Stack) */}
          <div className="container">
            <style>{`
                .about-deck-stage {
                  position: relative;
                  height: 520px;
                  max-width: 1240px;
                  margin: 0 auto;
                  perspective: 1400px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  overflow: visible;
                }
                .about-deck-card {
                  position: absolute;
                  width: 100%;
                  max-width: 760px;
                  height: 480px;
                  border-radius: 26px;
                  overflow: hidden;
                  cursor: pointer;
                  border: 1px solid rgba(15, 23, 42, 0.16);
                  box-shadow: 0 28px 60px -18px rgba(15, 23, 42, 0.28);
                  background: #0f172a;
                }
                .about-deck-card img {
                  width: 100%;
                  height: 100%;
                  object-fit: cover;
                  display: block;
                }
                .about-deck-scrim {
                  position: absolute;
                  inset: 0;
                  background: linear-gradient(180deg, rgba(10, 18, 36, 0.08) 38%, rgba(10, 18, 36, 0.84) 100%);
                  display: flex;
                  flex-direction: column;
                  justify-content: flex-end;
                  padding: 1.5rem;
                  text-align: left;
                }
                @media (max-width: 760px) {
                  .about-deck-stage {
                    height: 310px;
                  }
                  .about-deck-card {
                    height: 290px;
                    max-width: 100%;
                  }
                }
              `}</style>

            <div className="about-deck-stage">
              {LENS_PHOTOS.map((photo, idx) => {
                const n = LENS_PHOTOS.length
                let offset = idx - lensIdx
                if (offset > n / 2) offset -= n
                if (offset < -n / 2) offset += n
                const absOffset = Math.abs(offset)

                const x = offset * 125
                const scale = offset === 0 ? 1 : absOffset === 1 ? 0.87 : 0.74
                const rotateY = offset === 0 ? 0 : offset > 0 ? -14 : 14
                const zIndex = 10 - absOffset * 2
                const opacity = offset === 0 ? 1 : absOffset === 1 ? 0.9 : 0.72

                return (
                  <motion.div
                    key={photo.src}
                    className="about-deck-card"
                    onClick={() => setLensIdx(idx)}
                    animate={{ x, y: 0, scale, rotateY, opacity }}
                    transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                    style={{ zIndex }}
                  >
                    <img src={photo.src} alt={photo.label} loading="lazy" />
                    <div className="about-deck-scrim">
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', color: '#38bdf8', marginBottom: '0.25rem' }}>
                        {photo.focal}
                      </span>
                      <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>
                        {photo.label}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Modern Connected Milestone Timeline */}
      <section className="about-stats-row" style={{ padding: '4.5rem 0' }}>
        <style>{`
            .about-timeline-wrap {
              position: relative;
              padding-top: 2.25rem;
            }
            .about-timeline-track {
              position: absolute;
              top: 18px;
              left: 6%;
              right: 6%;
              height: 4px;
              border-radius: 999px;
              background: linear-gradient(90deg, #2563EB 0%, #0284C7 35%, #059669 68%, #7C3AED 100%);
              opacity: 0.35;
              z-index: 0;
            }
            .about-timeline-grid {
              display: grid;
              grid-template-columns: repeat(4, minmax(0, 1fr));
              gap: 1.35rem;
              position: relative;
              z-index: 1;
            }
            .about-timeline-col {
              display: flex;
              flex-direction: column;
              align-items: center;
            }
            .about-timeline-node {
              width: 36px;
              height: 36px;
              border-radius: 50%;
              background: #ffffff;
              border: 3px solid var(--tl-accent, #2563EB);
              box-shadow: 0 0 0 6px rgba(37, 99, 235, 0.12);
              display: flex;
              align-items: center;
              justify-content: center;
              margin-bottom: 1.35rem;
              position: relative;
              z-index: 2;
            }
            .about-timeline-dot {
              width: 11px;
              height: 11px;
              border-radius: 50%;
              background: var(--tl-accent, #2563EB);
            }
            .about-timeline-card {
              width: 100%;
              padding: 1.6rem 1.4rem;
              border-radius: 22px;
              border: 1px solid rgba(15, 23, 42, 0.14);
              box-shadow: 0 16px 38px -12px rgba(15, 23, 42, 0.1);
              text-align: left;
              height: 100%;
              transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
            }
            .about-timeline-card:hover {
              transform: translateY(-4px);
              border-color: var(--tl-accent, #2563EB);
            }
            .about-timeline-card.is-hovered .tl-step,
            .about-timeline-card.is-hovered .tl-num,
            .about-timeline-card.is-hovered .tl-lbl {
              color: #ffffff !important;
            }
            .about-timeline-card.is-hovered .tl-sub {
              color: rgba(255, 255, 255, 0.86) !important;
            }
            .about-timeline-sketch {
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              object-fit: cover;
              opacity: 0.16;
              pointer-events: none;
              mix-blend-mode: multiply;
              z-index: 0;
              transition: opacity 0.3s ease, transform 0.45s ease, filter 0.3s ease;
            }
            .about-timeline-card.is-hovered .about-timeline-sketch {
              opacity: 0.18;
              transform: scale(1.05);
              mix-blend-mode: normal;
              filter: brightness(0) invert(1);
            }
            @media (max-width: 960px) {
              .about-timeline-track {
                display: none;
              }
              .about-timeline-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
              }
            }
            @media (max-width: 600px) {
              .about-timeline-grid {
                grid-template-columns: 1fr;
              }
            }
          `}</style>
        <div className="container">
          <div className="about-timeline-wrap">
            <div className="about-timeline-track" aria-hidden="true" />
            <div className="about-timeline-grid">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.number}
                  className="about-timeline-col"
                  style={{ '--tl-accent': stat.accent }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="about-timeline-node">
                    <span className="about-timeline-dot" />
                  </div>
                  <Tilt3D
                    className="about-timeline-card"
                    accentGlow={stat.glow}
                    hoverBg={stat.hoverBg}
                    style={{
                      background: stat.cardBg,
                      borderColor: stat.borderColor,
                    }}
                  >
                    <img
                      src={stat.sketch}
                      alt=""
                      aria-hidden="true"
                      className="about-timeline-sketch"
                      loading="lazy"
                    />
                    <div style={{ position: 'relative', zIndex: 1 }}>
                      <span
                        className="tl-step"
                        style={{
                          display: 'inline-block',
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          letterSpacing: '0.1em',
                          color: stat.accent,
                          marginBottom: '0.5rem',
                          transition: 'color 0.28s ease',
                        }}
                      >
                        {stat.step}
                      </span>
                      <div
                        className="tl-num"
                        style={{
                          fontSize: 'clamp(1.75rem, 2.6vw, 2.25rem)',
                          fontWeight: 800,
                          color: '#0f172a',
                          lineHeight: 1.1,
                          marginBottom: '0.35rem',
                          transition: 'color 0.28s ease',
                        }}
                      >
                        {stat.number}
                      </div>
                      <div
                        className="tl-lbl"
                        style={{
                          fontSize: '0.96rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          marginBottom: '0.4rem',
                          transition: 'color 0.28s ease',
                        }}
                      >
                        {stat.label}
                      </div>
                      <p
                        className="tl-sub"
                        style={{
                          fontSize: '0.84rem',
                          color: '#475569',
                          lineHeight: 1.5,
                          margin: 0,
                          transition: 'color 0.28s ease',
                        }}
                      >
                        {stat.sub}
                      </p>
                    </div>
                  </Tilt3D>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section — 3D Perspective Coverflow */}
      <section className="values-sec" style={{ overflow: 'hidden' }}>
        <style>{`
            .values-coverflow-stage {
              position: relative;
              height: 440px;
              display: flex;
              align-items: center;
              justify-content: center;
              perspective: 1400px;
              margin-top: 2rem;
            }
            .values-coverflow-card {
              position: absolute;
              width: clamp(300px, 31vw, 410px);
              height: 400px;
              border-radius: 26px;
              padding: 1.75rem;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              overflow: hidden;
              cursor: pointer;
              border: 1px solid rgba(15, 23, 42, 0.14);
              box-shadow: 0 26px 56px -16px rgba(15, 23, 42, 0.18);
              transition: background 0.32s ease, border-color 0.32s ease, box-shadow 0.32s ease;
            }
            .values-cf-img {
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              object-fit: cover;
              opacity: 0.9;
              z-index: 0;
              pointer-events: none;
              transition: transform 0.55s ease;
            }
            .values-coverflow-card:hover .values-cf-img {
              transform: scale(1.06);
            }
            .values-cf-scrim {
              position: absolute;
              inset: 0;
              z-index: 1;
              pointer-events: none;
              background: linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, var(--v-light, rgba(239, 246, 255, 0.95)) 72%);
              transition: background 0.32s ease;
            }
            .values-coverflow-card:hover {
              background: var(--v-dark, #1e3a8a) !important;
              border-color: var(--v-accent, #2563eb);
              box-shadow: 0 32px 68px -14px var(--v-glow, rgba(37, 99, 235, 0.4));
            }
            .values-coverflow-card:hover .values-cf-scrim {
              background: linear-gradient(180deg, rgba(10, 18, 36, 0.22) 0%, var(--v-dark, #1e3a8a) 84%);
            }
            .values-cf-title {
              font-size: 1.4rem;
              font-weight: 800;
              color: #0f172a;
              margin: 0 0 0.55rem;
              line-height: 1.22;
              transition: color 0.28s ease;
            }
            .values-cf-desc {
              font-size: 0.92rem;
              color: #334155;
              line-height: 1.55;
              margin: 0;
              transition: color 0.28s ease;
            }
            .values-coverflow-card:hover .values-cf-title {
              color: #ffffff;
            }
            .values-coverflow-card:hover .values-cf-desc {
              color: rgba(255, 255, 255, 0.88);
            }
            .values-cf-pill {
              display: inline-flex;
              align-items: center;
              gap: 0.4rem;
              padding: 0.34rem 0.85rem;
              border-radius: 999px;
              background: rgba(255, 255, 255, 0.92);
              color: #0f172a;
              font-size: 0.74rem;
              font-weight: 800;
              letter-spacing: 0.08em;
              border: 1px solid rgba(15, 23, 42, 0.14);
              transition: background 0.28s ease, color 0.28s ease, border-color 0.28s ease;
            }
            .values-coverflow-card:hover .values-cf-pill {
              background: var(--v-accent, #2563eb);
              color: #ffffff;
              border-color: #ffffff;
            }
            @media (max-width: 760px) {
              .values-coverflow-stage {
                height: 400px;
              }
              .values-coverflow-card {
                width: 86vw;
                max-width: 340px;
                height: 360px;
              }
            }
          `}</style>

        <div className="container">
          <div className="values-title-box">
            <h2>Our Core Values</h2>
          </div>

          <div
            className="values-coverflow-stage"
            onMouseEnter={() => setValPaused(true)}
            onMouseLeave={() => setValPaused(false)}
          >
            {values.map((val, idx) => {
              const offset = getValOffset(idx)
              const absOffset = Math.abs(offset)
              const isVisible = absOffset <= 1
              const x = offset * 355
              const scale = offset === 0 ? 1 : 0.84
              const rotateY = offset === 0 ? 0 : offset > 0 ? -32 : 32
              const zIndex = 10 - absOffset * 2
              const opacity = !isVisible ? 0 : offset === 0 ? 1 : 0.9

              return (
                <motion.div
                  key={val.title}
                  className="values-coverflow-card"
                  onClick={() => setActiveValIdx(idx)}
                  animate={{ x, scale, rotateY, opacity }}
                  transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  style={{
                    zIndex,
                    background: val.cardBg,
                    pointerEvents: isVisible ? 'auto' : 'none',
                    '--v-light': val.cardBg,
                    '--v-dark': val.hoverBg,
                    '--v-accent': val.accent,
                    '--v-glow': val.glow,
                  }}
                >
                  <img src={val.image} alt={val.title} className="values-cf-img" loading="lazy" />
                  <div className="values-cf-scrim" aria-hidden="true" />

                  <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="values-cf-pill">
                      {val.icon} {val.pill}
                    </span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 800, color: val.accent }}>
                      {val.num}
                    </span>
                  </div>

                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <h3 className="values-cf-title">{val.title}</h3>
                    <p className="values-cf-desc">{val.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginTop: '1.25rem' }}>
            <button
              type="button"
              onClick={() => setActiveValIdx((prev) => (prev - 1 + values.length) % values.length)}
              aria-label="Previous value"
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: '1px solid rgba(15, 23, 42, 0.18)',
                background: 'rgba(255, 255, 255, 0.92)',
                color: '#0f172a',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <FiArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => setActiveValIdx((prev) => (prev + 1) % values.length)}
              aria-label="Next value"
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: '1px solid rgba(15, 23, 42, 0.18)',
                background: 'rgba(255, 255, 255, 0.92)',
                color: '#0f172a',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <FiArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </main >
  )
}
