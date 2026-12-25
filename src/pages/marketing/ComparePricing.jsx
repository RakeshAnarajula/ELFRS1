import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiCheck, FiX, FiArrowRight } from 'react-icons/fi'
import { Tilt3D } from '../../components/marketing/Marketing3DUtils'
import '../../styles/marketing/ComparePricing.css'

gsap.registerPlugin(ScrollTrigger)

export default function ComparePricing() {
  const pageRef = useRef(null)

  const comparisonData = {
    attendance: [
      { feature: 'UI/UX Discovery & System Architecture', starter: 'Yes', grower: 'Yes', enterprise: 'Yes' },
      { feature: 'Custom Web & Portal Engineering', starter: 'MVP Scope', grower: 'Full-Stack', enterprise: 'Multi-Region Scale' },
      { feature: 'iOS & Android Mobile Apps', starter: 'Single Platform', grower: 'Cross-Platform / Native', enterprise: 'Full Suite + Kiosks' },
      { feature: 'Weekly Sprint Demos & Staging', starter: 'Yes', grower: 'Yes', enterprise: 'Yes' },
      { feature: '100% Source Code & IP Ownership', starter: 'Yes', grower: 'Yes', enterprise: 'Yes' },
    ],
    management: [
      { feature: 'Dedicated Engineering Pod', starter: 'No', grower: 'Yes', enterprise: 'Multi-Pod' },
      { feature: 'IoT & Biometric Hardware Integration', starter: 'No', grower: 'API Ready', enterprise: 'Custom Edge & MQTT' },
      { feature: 'E-Governance & Audit Workflows', starter: 'Basic', grower: 'Advanced', enterprise: 'State-Level Scale' },
      { feature: 'BI Dashboards & Custom Analytics', starter: 'Standard', grower: 'Interactive BI', enterprise: 'Custom Data Pipelines' },
      { feature: 'ERP / Payment / Third-Party APIs', starter: 'Standard', grower: 'Custom APIs', enterprise: 'Enterprise ESB' },
    ],
    security: [
      { feature: 'Automated CI/CD & Cloud DevOps', starter: 'Yes', grower: 'Yes', enterprise: 'Custom Pipelines' },
      { feature: 'SSO, RBAC & Encrypted Data', starter: 'Yes', grower: 'Yes', enterprise: 'Custom SAML / Gov' },
      { feature: 'Hosting Environment', starter: 'Managed Cloud', grower: 'Dedicated VPC', enterprise: 'On-Premise / Gov-Cloud' },
      { feature: 'Dedicated Delivery Director', starter: 'No', grower: 'Tech Lead + PM', enterprise: 'Yes' },
      { feature: 'Post-Launch Support & SLA', starter: '30-Day Warranty', grower: 'Ongoing Retainer', enterprise: '24/7 Phone + SLA' },
    ],
  }

  useEffect(() => {
    const el = pageRef.current
    if (!el) return undefined

    const ctx = gsap.context(() => {
      gsap.from('.compare-anim-in', {
        y: 34,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
      })
    }, el)

    return () => ctx.revert()
  }, [])

  const renderValue = (val) => {
    if (val === 'Yes') {
      return (
        <span className="compare-pill-yes">
          <FiCheck className="check-icon" />
        </span>
      )
    } else if (val === 'No') {
      return (
        <span className="compare-pill-no">
          <FiX className="cross-icon" />
        </span>
      )
    }
    return <span className="compare-val-text">{val}</span>
  }

  return (
    <main ref={pageRef} className="compare-page compare-modern-page">
      <div className="compare-three-hero">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <section className="compare-hero">
            <span className="compare-badge compare-anim-in">ENGAGEMENT MATRIX</span>
            <h1 className="compare-anim-in">Compare our delivery models</h1>
            <p className="compare-anim-in">
              Choose how you partner with Entro Labs IT Solutions—from rapid MVP sprints to dedicated engineering pods and turnkey enterprise systems.
            </p>
          </section>
        </div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <Tilt3D className="table-wrapper compare-anim-in" accentGlow="rgba(37, 99, 235, 0.2)" maxTilt={2.5} liftY={2}>
          <table className="compare-table">
            <thead>
              <tr>
                <th style={{ width: '40%' }}>Capabilities</th>
                <th style={{ width: '20%' }}>
                  <div className="plan-header">
                    <h3>MVP Sprint</h3>
                    <span className="price">Fixed Scope</span>
                  </div>
                </th>
                <th style={{ width: '20%' }} className="compare-col-popular">
                  <div className="plan-header">
                    <h3>Dedicated Pod</h3>
                    <span className="price">Monthly Retainer</span>
                  </div>
                </th>
                <th style={{ width: '20%' }}>
                  <div className="plan-header">
                    <h3>Enterprise &amp; E-Gov</h3>
                    <span className="price">Turnkey SLA</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="4" className="category-row">Engineering &amp; Architecture</td>
              </tr>
              {comparisonData.attendance.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.feature}</td>
                  <td>{renderValue(row.starter)}</td>
                  <td className="compare-cell-popular">{renderValue(row.grower)}</td>
                  <td>{renderValue(row.enterprise)}</td>
                </tr>
              ))}

              <tr>
                <td colSpan="4" className="category-row">Integrations, IoT &amp; Analytics</td>
              </tr>
              {comparisonData.management.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.feature}</td>
                  <td>{renderValue(row.starter)}</td>
                  <td className="compare-cell-popular">{renderValue(row.grower)}</td>
                  <td>{renderValue(row.enterprise)}</td>
                </tr>
              ))}

              <tr>
                <td colSpan="4" className="category-row">Security & Support</td>
              </tr>
              {comparisonData.security.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.feature}</td>
                  <td>{renderValue(row.starter)}</td>
                  <td className="compare-cell-popular">{renderValue(row.grower)}</td>
                  <td>{renderValue(row.enterprise)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Tilt3D>

        <Tilt3D className="compare-cta-card compare-anim-in" enableReveal={false}>
          <div>
            <h2>Need help choosing the right engagement?</h2>
            <p>Talk to our solution architects for a custom project scope, timeline, and SLA.</p>
          </div>
          <Link to="/contact" className="compare-cta-btn">
            Start a Project <FiArrowRight />
          </Link>
        </Tilt3D>
      </div>
    </main>
  )
}
