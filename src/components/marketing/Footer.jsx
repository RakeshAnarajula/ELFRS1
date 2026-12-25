import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiArrowRight,
  FiArrowUp,
  FiFacebook,
  FiLinkedin,
  FiYoutube,
  FiLayers,
  FiCpu,
  FiUsers,
  FiPhone,
  FiMail,
  FiMapPin,
  FiBriefcase,
  FiShield,
  FiFileText,
  FiCode,
  FiCheckCircle,
  FiGlobe,
} from 'react-icons/fi'
import { Tilt3D } from './Marketing3DUtils'
import Footer3DBg from './Footer3DBg'
import entrolabs from '../../assets/images/entrolabs.png'
import '../../styles/marketing/Footer.css'

export default function Footer() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavClick = (sectionId) => {
    const targetPath = `/${sectionId}`
    if (location.pathname !== targetPath && location.pathname !== '/') {
      navigate(targetPath)
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        const navOffset = 78
        const top = element.getBoundingClientRect().top + window.scrollY - navOffset
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
      } else {
        navigate(targetPath)
      }
    }
  }

  const handleLogoClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      navigate('/')
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer footer-shell">
      {/* CTA Card */}
      <div className="container footer-cta-wrap">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Tilt3D
            className="footer-cta-banner footer-cta-modern"
            enableReveal={false}
          >
            <div className="cta-banner-text">
              <span className="footer-cta-pill">
                <span className="footer-cta-dot" /> 250+ PROJECTS DELIVERED SINCE 2015
              </span>
              <h2>Ready to build with Entro Labs IT Solutions?</h2>
              <p>Partner with our engineering team for enterprise apps, mobile platforms, healthcare &amp; e-governance.</p>
            </div>
            <div className="cta-banner-btns">
              <Link
                to="/contact"
                className="btn-cta-demo footer-cta-btn-modern"
                data-reveal-origin="true"
              >
                Contact Us <FiArrowRight />
              </Link>
            </div>
          </Tilt3D>
        </motion.div>
      </div>

      {/* Dark Rounded Footer Card */}
      <div className="footer-shell-inner">
        <motion.div
          className="footer-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <Footer3DBg />
          <div className="footer-3d-scrim" aria-hidden="true" />
          <div className="footer-card-topline" aria-hidden="true" />

          <div className="footer-card-inner">
            <div className="footer-grid">
              {/* Brand Column */}
              <div className="footer-info">
                <Link to="/" className="footer-logo-pill" onClick={handleLogoClick}>
                  <img src={entrolabs} alt="Entro Labs IT Solutions" className="footer-logo-img" />
                </Link>

                <p className="footer-desc">
                  Entro Labs IT Solutions Private Limited — Collaborative digital partner delivering enterprise applications, mobile &amp; web platforms, healthcare software, and e-governance solutions.
                </p>

                <div className="footer-trust-row" aria-label="Company highlights">
                  <span className="footer-trust-chip">
                    <FiCheckCircle /> 250+ Projects
                  </span>
                  <span className="footer-trust-chip">
                    <FiShield /> ABDM &amp; E-Gov Ready
                  </span>
                </div>

                <div className="footer-socials">
                  <a
                    href="https://www.facebook.com/entrolabs/"
                    className="social-link"
                    aria-label="Facebook"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FiFacebook />
                  </a>
                  <a
                    href="https://in.linkedin.com/company/entrolabs"
                    className="social-link"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FiLinkedin />
                  </a>
                  <a
                    href="https://www.youtube.com/@EntrolabsItSolutions"
                    className="social-link"
                    aria-label="YouTube"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FiYoutube />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div className="footer-col">
                <h4>QUICK LINKS</h4>
                <ul className="footer-links">
                  <li>
                    <Link to="/" onClick={handleLogoClick}>
                      <span className="footer-link-icon-box"><FiGlobe /></span>
                      <span>Home</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/about">
                      <span className="footer-link-icon-box"><FiUsers /></span>
                      <span>About Us</span>
                    </Link>
                  </li>
                  <li>
                    <button type="button" onClick={() => handleNavClick('services')} className="btn-link">
                      <span className="footer-link-icon-box"><FiLayers /></span>
                      <span>Services</span>
                    </button>
                  </li>
                  <li>
                    <Link to="/careers">
                      <span className="footer-link-icon-box"><FiBriefcase /></span>
                      <span>Careers</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact">
                      <span className="footer-link-icon-box"><FiPhone /></span>
                      <span>Contact Us</span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Solutions & Tech */}
              <div className="footer-col">
                <h4>SOLUTIONS</h4>
                <ul className="footer-links">
                  <li>
                    <button type="button" onClick={() => handleNavClick('solutions')} className="btn-link">
                      <span className="footer-link-icon-box"><FiCode /></span>
                      <span>Enterprise Software</span>
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => handleNavClick('technologies')} className="btn-link">
                      <span className="footer-link-icon-box"><FiCpu /></span>
                      <span>Technologies</span>
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => handleNavClick('projects')} className="btn-link">
                      <span className="footer-link-icon-box"><FiLayers /></span>
                      <span>Case Studies</span>
                    </button>
                  </li>
                </ul>
              </div>

              {/* Others / Legal */}
              <div className="footer-col">
                <h4>OTHERS</h4>
                <ul className="footer-links">
                  <li>
                    <Link to="/contact">
                      <span className="footer-link-icon-box"><FiArrowRight /></span>
                      <span>Contact Us</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy">
                      <span className="footer-link-icon-box"><FiShield /></span>
                      <span>Privacy Policy</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms">
                      <span className="footer-link-icon-box"><FiFileText /></span>
                      <span>Terms &amp; Conditions</span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div className="footer-col">
                <h4>CONTACT</h4>
                <ul className="footer-links">
                  <li>
                    <a href="tel:+914042016637">
                      <span className="footer-link-icon-box"><FiPhone /></span>
                      <span>+91-4042016637</span>
                    </a>
                  </li>
                  <li>
                    <a href="mailto:support@entrolabs.com">
                      <span className="footer-link-icon-box"><FiMail /></span>
                      <span>support@entrolabs.com</span>
                    </a>
                  </li>
                  <li>
                    <Link to="/contact">
                      <span className="footer-link-icon-box"><FiMapPin /></span>
                      <span>Madhapur, Hyderabad – 500081</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer-bottom">
              <div className="footer-bottom-left">
                <p>© 2026 Entro Labs IT Solutions Private Limited. All rights reserved.</p>
                <span className="footer-status-pill">
                  <span className="footer-status-dot" />
                  Hyderabad · Vijayawada · Bhimavaram
                </span>
              </div>
              <p className="footer-credit">
                Engineered by <strong>Entro Labs IT Solutions Pvt Ltd</strong>
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        className="footer-scroll-top-btn"
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <FiArrowUp />
      </button>
    </footer>
  )
}
