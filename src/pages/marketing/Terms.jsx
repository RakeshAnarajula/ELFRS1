import React from 'react'
import { motion } from 'framer-motion'
import '../../styles/marketing/Legal.css'

export default function Terms() {
  const clientResponsibilities = [
    'Obtain all necessary consents from your employees prior to utilizing features such as Facial Recognition check-ins or GPS Live Tracking.',
    'Ensure that all data inputted into the system is accurate and up-to-date.',
    'Maintain the confidentiality of administrative credentials and strictly assign Role-Based Access permissions to authorized personnel only.',
    'Use the platform in compliance with all applicable local, state, and national labor laws and data protection regulations.',
  ]

  return (
    <main className="legal-page">
      <div className="container">
        <motion.article
          className="legal-card"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="legal-badge">AGREEMENT</span>
          <h1>Terms & Conditions</h1>
          <p className="updated">Last Updated: May 2026</p>
          <div className="legal-content">
            <section>
              <h2>1. Acceptance of Terms</h2>
              <p>These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity, and Entro Labs, concerning your access to and use of the Entro Labs platform. By accessing the platform, you agree that you have read, understood, and agree to be bound by all of these Terms and Conditions.</p>
            </section>

            <section>
              <h2>2. Description of Service</h2>
              <p>Entro Labs IT Solutions Private Limited provides custom software engineering, mobile application development, e-governance platforms, IoT integrations, and enterprise technology consulting. We deliver software and engineering services tailored to client specifications.</p>
            </section>

            <section>
              <h2>3. Client Responsibilities</h2>
              <p>As an Employer using our platform, you agree to:</p>
              <ul>
                {clientResponsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2>4. Personal, Sensitive & Tracking Data Consent</h2>
              <p>When engaging Entro Labs for custom platforms, mobile apps, or enterprise deployments, your organization may process operational, user, or telemetry data. You are responsible for obtaining any required user consents and complying with applicable data protection regulations.</p>
              <div style={{ background: 'rgba(37, 99, 235, 0.08)', borderLeft: '4px solid #2563eb', padding: '1.35rem 1.5rem', borderRadius: '0.75rem', margin: '0.5rem 0' }}>
                <p style={{ fontStyle: 'italic', margin: 0, color: '#0f172a' }}>
                  "I hereby confirm that the collection, processing, and tracking of the employee's data have been conducted with informed, explicit, and voluntary consent in accordance with applicable data protection laws."
                </p>
              </div>
              <p>Entro Labs acts strictly as a Data Processor providing the secure software infrastructure. We assume no liability for the Employer's failure to capture, document, or maintain mandatory legal consent.</p>
            </section>

            <section>
              <h2>5. Subscriptions and Payments</h2>
              <p>Access to premium features requires a paid subscription. Pricing is based on the selected tier and the number of active employees. Fees are billed in advance on a monthly or annual basis.</p>
            </section>

            <section>
              <h2>6. Limitation of Liability</h2>
              <p>In no event shall Entro Labs, its directors, employees, or agents be liable for direct, indirect, consequential, exemplary, incidental, special, or punitive damages arising from your use of the platform.</p>
            </section>
          </div>
        </motion.article>
      </div>
    </main>
  )
}
