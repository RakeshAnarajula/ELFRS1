import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiArrowRight,
  FiCheck,
  FiCheckCircle,
  FiCpu,
  FiGlobe,
  FiLayers,
  FiMail,
  FiPhone,
  FiShield,
  FiSmartphone,
} from 'react-icons/fi'
import toast, { Toaster } from 'react-hot-toast'
import { demoRequestApi } from '../../api/api'
import '../../styles/marketing/Demo.css'

const SERVICE_SCOPES = [
  { id: 'Custom Software / Web', label: 'Web & Enterprise', icon: <FiGlobe /> },
  { id: 'Mobile App (iOS / Android)', label: 'Mobile App', icon: <FiSmartphone /> },
  { id: 'E-Governance / IoT', label: 'E-Gov & IoT', icon: <FiCpu /> },
  { id: 'Healthcare (ABDM)', label: 'Healthcare ABDM', icon: <FiShield /> },
  { id: 'Dedicated Engineering Pod', label: 'Dedicated Pod', icon: <FiLayers /> },
]

const ORG_SIZES = [
  'Startup / Growth',
  'Mid-Market Enterprise',
  'Large Enterprise',
  'Government / Public Sector',
]

const DELIVERABLES = [
  'Tailored solution architecture & tech stack blueprint',
  'Clear milestone timeline & transparent cost estimate',
  '48-hour discovery kickoff with a senior solution architect',
  '100% source code & intellectual property ownership',
]

export default function Demo() {
  const initialFormState = {
    fullName: '',
    phone: '',
    requestType: 'Custom Software / Web',
    size: 'Startup / Growth',
    message: '',
  }

  const [formData, setFormData] = useState(initialFormState)
  const [submittedDetails, setSubmittedDetails] = useState(null)
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}
    const trimmedName = formData.fullName.trim()
    const trimmedPhone = formData.phone.trim()

    if (!trimmedName) {
      newErrors.fullName = 'Full Name is required'
    } else if (!/^[a-zA-Z\s]{2,50}$/.test(trimmedName)) {
      newErrors.fullName = 'Full Name must contain only letters (at least 2 characters)'
    }

    if (!trimmedPhone) {
      newErrors.phone = 'Mobile Number is required'
    } else if (!/^[6-9]\d{9}$/.test(trimmedPhone)) {
      newErrors.phone = 'Mobile number must be 10 digits starting with 6, 7, 8, or 9'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    let updatedValue = value
    if (name === 'phone') {
      updatedValue = value.replace(/\D/g, '').slice(0, 10)
    }
    setFormData((prev) => ({ ...prev, [name]: updatedValue }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const RATE_LIMIT_COUNT = 5
  const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000

  const checkRateLimit = () => {
    try {
      const stored = localStorage.getItem('demo_submissions_timestamps')
      const timestamps = stored ? JSON.parse(stored) : []
      const now = Date.now()
      const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS)
      localStorage.setItem('demo_submissions_timestamps', JSON.stringify(recent))
      return recent.length >= RATE_LIMIT_COUNT
    } catch {
      return false
    }
  }

  const recordSubmission = () => {
    try {
      const stored = localStorage.getItem('demo_submissions_timestamps')
      const timestamps = stored ? JSON.parse(stored) : []
      const now = Date.now()
      const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS)
      recent.push(now)
      localStorage.setItem('demo_submissions_timestamps', JSON.stringify(recent))
    } catch {
      // ignore
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError('')

    if (checkRateLimit()) {
      const rateLimitMsg =
        'Too many requests. You have reached the maximum limit of submissions. Please try after some time.'
      setApiError(rateLimitMsg)
      toast.error(rateLimitMsg)
      return
    }

    if (!validate()) return

    setLoading(true)
    try {
      const payload = {
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        requestType: formData.requestType,
        size: formData.size,
        message: formData.message.trim(),
        status: 'Pending',
      }

      await demoRequestApi.createDemoRequest(payload)
      recordSubmission()
      setSubmittedDetails(formData)
      setFormData(initialFormState)
      setErrors({})
      setSubmitted(true)
      toast.success('Project quote request submitted successfully!')
    } catch (err) {
      const errMsg = err.response?.data?.message || err.message || 'Failed to submit request. Please try again.'
      setApiError(errMsg)
      toast.error(errMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Toaster position="top-right" />
      <main
        className="quote-modern-page"
        style={{
          minHeight: '100vh',
          padding: '7.5rem 0 5rem',
          position: 'relative',
          background: 'transparent',
        }}
      >
        <style>{`
          .quote-hero-header {
            text-align: center;
            max-width: 760px;
            margin: 0 auto 2.75rem;
          }
          .quote-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.42rem 1rem;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.92);
            border: 1px solid rgba(37, 99, 235, 0.25);
            color: #2563eb;
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            margin-bottom: 1rem;
          }
          .quote-split-shell {
            display: grid;
            grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
            border-radius: 26px;
            overflow: hidden;
            background: rgba(255, 255, 255, 0.92);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(15, 23, 42, 0.28);
            box-shadow: 0 28px 64px -18px rgba(15, 23, 42, 0.16);
          }
          .quote-left-panel {
            position: relative;
            padding: 2.75rem;
            background: linear-gradient(155deg, #0f172a 0%, #111d37 60%, #0f172a 100%);
            color: #ffffff;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 2rem;
          }
          .quote-scope-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            margin-top: 0.75rem;
          }
          .quote-scope-chip {
            position: relative;
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            padding: 0.52rem 0.85rem;
            border-radius: 10px;
            border: 1px solid rgba(15, 23, 42, 0.28);
            background: rgba(255, 255, 255, 0.06);
            color: #1e293b;
            font-size: 0.78rem;
            font-weight: 600;
            cursor: pointer;
            overflow: hidden;
          }
          .quote-scope-chip.is-active {
            color: #ffffff;
            border-color: #2563eb;
          }
          .quote-right-panel {
            padding: 2.75rem;
            background: rgba(255, 255, 255, 0.92);
          }
          .quote-org-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.6rem;
          }
          .quote-org-pill {
            padding: 0.62rem 0.85rem;
            border-radius: 10px;
            border: 1px solid rgba(15, 23, 42, 0.3);
            background: #f8fafc;
            color: #475569;
            font-size: 0.8rem;
            font-weight: 600;
            cursor: pointer;
            text-align: center;
            transition: all 0.22s ease;
          }
          .quote-org-pill.is-active {
            background: #0f172a;
            border-color: #0f172a;
            color: #ffffff;
            box-shadow: 0 8px 20px rgba(30, 58, 138, 0.22);
          }
          @media (max-width: 920px) {
            .quote-split-shell {
              grid-template-columns: 1fr;
            }
            .quote-left-panel,
            .quote-right-panel {
              padding: 1.85rem;
            }
          }
          @media (max-width: 540px) {
            .quote-org-grid {
              grid-template-columns: 1fr;
            }
          }
        `}</style>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            className="quote-hero-header"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="quote-pill">GET A QUOTE · FREE TECHNICAL DISCOVERY</span>
            <h1 style={{ color: '#0f172a', marginBottom: '0.75rem' }}>
              Start your project with{' '}
              <span
                style={{
                  background: 'linear-gradient(125deg, #2563eb 0%, #2563eb 55%, #2563eb 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Entro Labs.
              </span>
            </h1>
            <p style={{ color: '#475569', fontSize: '1.02rem', margin: 0 }}>
              Share your requirements for custom software, mobile apps, healthcare, or e-governance—our solution architects will respond with a tailored proposal.
            </p>
          </motion.div>

          <motion.div
            className="quote-split-shell"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Left Dark Engineering Panel */}
            <div className="quote-left-panel">
              <div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: '#2563eb',
                  }}
                >
                  SELECT PROJECT SCOPE
                </span>
                <h2 style={{ fontSize: '1.55rem', color: '#ffffff', marginTop: '0.45rem', marginBottom: '0.5rem' }}>
                  What are we building together?
                </h2>
                <p style={{ fontSize: '0.88rem', color: '#0f172a', margin: 0 }}>
                  Tap a domain below to pre-select your inquiry type.
                </p>

                <div className="quote-scope-grid">
                  {SERVICE_SCOPES.map((scope) => {
                    const active = formData.requestType === scope.id
                    return (
                      <motion.button
                        key={scope.id}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setFormData((prev) => ({ ...prev, requestType: scope.id }))}
                        className={`quote-scope-chip ${active ? 'is-active' : ''}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="quote-active-scope"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              background: 'linear-gradient(135deg, #2563eb 0%, #2563eb 100%)',
                              zIndex: 0,
                            }}
                          />
                        )}
                        <span style={{ position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                          {scope.icon} {scope.label}
                        </span>
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {DELIVERABLES.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.22 + idx * 0.08 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}
                  >
                    <FiCheckCircle style={{ color: '#2563eb', flexShrink: 0, marginTop: 3 }} />
                    <span style={{ fontSize: '0.88rem', color: '#1e293b', lineHeight: 1.5 }}>{item}</span>
                  </motion.div>
                ))}
              </div>

              <div
                style={{
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(15, 23, 42, 0.22)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem 1.5rem',
                  fontSize: '0.84rem',
                  color: '#0f172a',
                }}
              >
                <a href="tel:+914042016637" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#ffffff', fontWeight: 600 }}>
                  <FiPhone style={{ color: '#2563eb' }} /> +91-4042016637
                </a>
                <a href="mailto:support@entrolabs.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#ffffff', fontWeight: 600 }}>
                  <FiMail style={{ color: '#2563eb' }} /> support@entrolabs.com
                </a>
              </div>
            </div>

            {/* Right Interactive Quote Form */}
            <div className="quote-right-panel">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="quote-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h2 style={{ fontSize: '1.45rem', color: '#0f172a', marginBottom: '0.35rem' }}>
                      Project Details
                    </h2>
                    <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '1.5rem' }}>
                      Fill in your contact info and we&apos;ll get back within 24 hours.
                    </p>

                    <div className="demo-inputs-grid">
                      <div className="demo-row-two">
                        <div className="demo-field-group">
                          <label>
                            Full Name <span className="required-star">*</span>
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className={`demo-field-input ${errors.fullName ? 'has-error' : ''}`}
                          />
                          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                        </div>

                        <div className="demo-field-group">
                          <label>
                            Mobile Number <span className="required-star">*</span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="9876543210"
                            maxLength={10}
                            className={`demo-field-input ${errors.phone ? 'has-error' : ''}`}
                          />
                          {errors.phone && <span className="error-text">{errors.phone}</span>}
                        </div>
                      </div>

                      <div className="demo-field-group">
                        <label>Organization Type</label>
                        <div className="quote-org-grid">
                          {ORG_SIZES.map((org) => {
                            const active = formData.size === org
                            return (
                              <motion.button
                                key={org}
                                type="button"
                                whileTap={{ scale: 0.97 }}
                                onClick={() => setFormData((prev) => ({ ...prev, size: org }))}
                                className={`quote-org-pill ${active ? 'is-active' : ''}`}
                              >
                                {org}
                              </motion.button>
                            )
                          })}
                        </div>
                      </div>

                      <div className="demo-field-group">
                        <label>Project Brief / Requirements (Optional)</label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your platform goals, timeline, or integrations..."
                          className="demo-field-input"
                          rows="3"
                          style={{ resize: 'vertical', minHeight: '86px' }}
                        />
                      </div>

                      {apiError && (
                        <div
                          style={{
                            background: '#fef2f2',
                            border: '1px solid #fecaca',
                            color: '#dc2626',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                          }}
                        >
                          {apiError}
                        </div>
                      )}

                      <motion.button
                        type="submit"
                        className="demo-btn-submit"
                        disabled={loading}
                        whileHover={{ scale: 1.015, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                      >
                        {loading ? 'Submitting Request...' : 'Request Custom Quote'} <FiArrowRight />
                      </motion.button>

                      <p className="demo-disclaimer">
                        By submitting, you agree to our{' '}
                        <Link to="/terms" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>
                          Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link to="/privacy" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>
                          Privacy Policy
                        </Link>
                        .
                      </p>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="quote-success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{ textAlign: 'center', padding: '2.5rem 1rem' }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.1 }}
                      style={{
                        width: '4.5rem',
                        height: '4.5rem',
                        borderRadius: '50%',
                        background: 'rgba(99, 184, 72, 0.14)',
                        color: '#2563eb',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2.1rem',
                        margin: '0 auto 1.5rem',
                      }}
                    >
                      <FiCheck />
                    </motion.div>
                    <h3 style={{ fontSize: '1.55rem', marginBottom: '0.75rem', color: '#0f172a' }}>
                      Quote Request Received!
                    </h3>
                    <p style={{ color: '#475569', fontSize: '0.96rem', lineHeight: '1.65', marginBottom: '1.75rem' }}>
                      Thank you, <strong>{submittedDetails?.fullName}</strong>. Our solution architects will reach out to{' '}
                      <strong>{submittedDetails?.phone}</strong> within 24 hours regarding your{' '}
                      <strong>{submittedDetails?.requestType}</strong> project.
                    </p>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn"
                      onClick={() => {
                        setSubmitted(false)
                        setFormData(initialFormState)
                        setErrors({})
                      }}
                      style={{
                        background: '#0f172a',
                        color: '#ffffff',
                        padding: '0.8rem 1.65rem',
                        borderRadius: '0.65rem',
                        fontWeight: 700,
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      Submit Another Inquiry
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </main>
    </>
  )
}
