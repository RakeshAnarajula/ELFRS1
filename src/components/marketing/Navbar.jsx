import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi'
import '../../styles/marketing/Navbar.css'
import entrolabs from '../../assets/images/entrolabs.png'

const SECTION_IDS = ['services', 'solutions', 'technologies', 'projects', 'faq']

function getSectionFromPath(pathname) {
  const match = pathname.replace(/^\//, '')
  return SECTION_IDS.includes(match) ? match : ''
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const [activeSection, setActiveSection] = useState(() => getSectionFromPath(location.pathname))

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })

  const isHomeOrSection =
    location.pathname === '/' ||
    SECTION_IDS.includes(getSectionFromPath(location.pathname))

  useEffect(() => {
    const pathSection = getSectionFromPath(location.pathname)
    if (pathSection) {
      setActiveSection(pathSection)
    } else if (!isHomeOrSection) {
      setActiveSection('')
    }
  }, [location.pathname, isHomeOrSection])

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)

      if (!isHomeOrSection) return

      if (y < 220) {
        setActiveSection('')
        return
      }

      const probe = y + 160
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + y
        const bottom = top + el.offsetHeight
        if (probe >= top && probe < bottom) {
          setActiveSection(id)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHomeOrSection])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const scrollToSectionById = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (!element) return false
    const navOffset = 78
    const top = element.getBoundingClientRect().top + window.scrollY - navOffset
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    return true
  }

  const handleNavClick = (sectionId) => {
    setIsOpen(false)
    setActiveSection(sectionId)
    const targetPath = `/${sectionId}`
    if (!scrollToSectionById(sectionId) && location.pathname !== targetPath) {
      navigate(targetPath)
    }
  }

  const handleLogoClick = (e) => {
    setIsOpen(false)
    setActiveSection('')
    if (location.pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      navigate('/')
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${isOpen ? 'menu-open' : ''}`}>
      {/* Live Framer Motion Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '2.5px',
          background: 'linear-gradient(90deg, #2563eb 0%, #2563eb 60%, #2563eb 100%)',
          transformOrigin: '0%',
          scaleX,
          zIndex: 20,
        }}
      />

      <div className="nav-container container">
        <Link to="/" className="nav-logo" onClick={handleLogoClick}>
          <img src={entrolabs} height={50} alt="Entro Labs IT Solutions" />
        </Link>

        <ul className={`nav-menu ${isOpen ? 'open' : ''}`}>
          <li className="nav-item">
            <Link
              to="/"
              onClick={handleLogoClick}
              className={`nav-link ${location.pathname === '/' && !activeSection ? 'active-page' : ''}`}
            >
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className={`nav-link ${location.pathname.endsWith('/about') ? 'active-page' : ''}`}>
              About Us
            </Link>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link btn-link ${activeSection === 'services' ? 'active-page' : ''}`}
              onClick={() => handleNavClick('services')}
            >
              Services
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link btn-link ${activeSection === 'solutions' ? 'active-page' : ''}`}
              onClick={() => handleNavClick('solutions')}
            >
              Solutions
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link btn-link ${activeSection === 'technologies' ? 'active-page' : ''}`}
              onClick={() => handleNavClick('technologies')}
            >
              Technologies
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link btn-link ${activeSection === 'projects' ? 'active-page' : ''}`}
              onClick={() => handleNavClick('projects')}
            >
              Projects
            </button>
          </li>
          <li className="nav-item">
            <Link to="/careers" className={`nav-link ${location.pathname.endsWith('/careers') ? 'active-page' : ''}`}>
              Careers
            </Link>
          </li>
          <li className="nav-item mobile-only-actions">
            <Link to="/contact" className="btn nav-book-demo" onClick={() => setIsOpen(false)}>
              Contact Us
            </Link>
          </li>
        </ul>

        <div className="nav-actions desktop-only-actions">
          <Link to="/contact" className="btn nav-book-demo" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            Contact Us <FiArrowUpRight />
          </Link>
        </div>

        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation">
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  )
}
