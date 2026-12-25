import React, { useEffect, useRef, useState } from 'react'
import {
  FiMapPin,
  FiClock,
  FiSend,
  FiCheckCircle,
  FiExternalLink,
  FiChevronDown,
} from 'react-icons/fi'
import gsap from 'gsap'
import { motion } from 'framer-motion'
import toast, { Toaster } from 'react-hot-toast'
import { demoRequestApi } from '../../api/api'
import { Tilt3D } from '../../components/marketing/Marketing3DUtils'
import '../../styles/marketing/Contact.css'

export default function Contact() {
  const pageRef = useRef(null)
  const initialFormState = {
    fullName: '',
    phone: '',
    requestType: 'General Question',
    message: '',
  }

  const [formData, setFormData] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const el = pageRef.current
    if (!el) return undefined

    const ctx = gsap.context(() => {
      gsap.from('.contact-anim-in', {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
      })
    }, el)

    return () => ctx.revert()
  }, [])

  const validate = () => {
    const newErrors = {}
    const trimmedName = formData.fullName.trim()
    const trimmedPhone = formData.phone.trim()
    const trimmedMessage = formData.message.trim()

    if (!trimmedName) {
      newErrors.fullName = 'Full Name is required'
    } else if (!/^[a-zA-Z\s]{2,50}$/.test(trimmedName)) {
      newErrors.fullName = 'Name must contain only letters (at least 2 characters)'
    }

    if (!trimmedPhone) {
      newErrors.phone = 'Mobile number is required'
    } else if (!/^[6-9]\d{9}$/.test(trimmedPhone)) {
      newErrors.phone = 'Enter a valid 10-digit mobile number'
    }

    if (!trimmedMessage) {
      newErrors.message = 'Message is required'
    } else if (trimmedMessage.length < 5) {
      newErrors.message = 'Message must be at least 5 characters long'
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

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) return

    setLoading(true)
    try {
      const payload = {
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        requestType: formData.requestType,
        size: 'N/A (Direct Contact)',
        message: formData.message.trim(),
        status: 'Pending',
      }

      await demoRequestApi.createDemoRequest(payload)
      toast.success('Your message has been sent successfully! Our team will contact you soon.')
      setSubmitted(true)
    } catch (err) {
      console.error('Contact submit error:', err)
      const errMsg = err.response?.data?.message || err.message || 'Failed to submit. Please try again or reach us by phone.'
      toast.error(errMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Toaster position="top-right" />
      <main ref={pageRef} className="contact-page contact-modern-page">
        <div className="contact-hero-stage">
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <section className="contact-hero">
              <span className="contact-badge contact-anim-in">GET IN TOUCH</span>
              <h1 className="contact-anim-in">We're here to assist you.</h1>
              <p className="contact-anim-in">
                Have a custom software project, mobile app, e-governance initiative, or IoT integration in mind?
                Connect with our engineering team or visit our Hyderabad headquarters.
              </p>
            </section>
          </div>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Contact Details Cards */}
          <section className="contact-cards-grid">
            <Tilt3D
              className="contact-card contact-anim-in"
              accentGlow="rgba(37, 99, 235, 0.34)"
              hoverBg="#1e3a8a"
              style={{
                '--card-accent': '#2563EB',
                '--card-icon-bg': 'rgba(37, 99, 235, 0.12)',
                background: 'rgba(239, 246, 255, 0.95)',
                borderColor: 'rgba(37, 99, 235, 0.24)',
              }}
            >
              <img
                src="/images/marketing/whyus-corporate.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.14,
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              />
              <div className="contact-card-icon" style={{ position: 'relative', zIndex: 1 }}>
                <FiMapPin />
              </div>
              <h3 style={{ position: 'relative', zIndex: 1 }}>Our Headquarters</h3>
              <div className="contact-card-body" style={{ position: 'relative', zIndex: 1 }}>
                <strong>Entro Labs IT Solutions Pvt Ltd</strong><br />
                First Floor, Plot No: 479, Road No: 10,<br />
                Kakatiya Hills, Kavuri Hills, Madhapur,<br />
                Hyderabad, Telangana – 500081
              </div>
              <a
                href="https://maps.google.com/?q=Entro+Labs+IT+Solutions+Madhapur+Hyderabad"
                target="_blank"
                rel="noreferrer"
                className="contact-card-link"
                style={{ position: 'relative', zIndex: 1 }}
              >
                Get Directions <FiExternalLink />
              </a>
            </Tilt3D>

            <Tilt3D
              className="contact-card contact-anim-in"
              accentGlow="rgba(5, 150, 105, 0.34)"
              hoverBg="#14532d"
              style={{
                '--card-accent': '#059669',
                '--card-icon-bg': 'rgba(5, 150, 105, 0.12)',
                background: 'rgba(240, 253, 244, 0.95)',
                borderColor: 'rgba(5, 150, 105, 0.24)',
              }}
            >
              <img
                src="/images/marketing/about-team.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.14,
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              />
              <div className="contact-card-icon" style={{ position: 'relative', zIndex: 1 }}>
                <FiClock />
              </div>
              <h3 style={{ position: 'relative', zIndex: 1 }}>Working Hours</h3>
              <div className="contact-card-body" style={{ position: 'relative', zIndex: 1 }}>
                <strong>Phone:</strong> +91-4042016637<br />
                <strong>Email:</strong> support@entrolabs.com<br /><br />
                <strong>Monday – Friday:</strong> 9:30 AM – 6:30 PM IST<br />
                <strong>Saturday &amp; Sunday:</strong> Support tickets monitored
              </div>
              <span style={{ fontSize: '0.85rem', color: '#059669', fontWeight: 700, position: 'relative', zIndex: 1 }}>
                • Active Business Days
              </span>
            </Tilt3D>
          </section>

          {/* Two Column Section: Interactive Map + Contact Form */}
          <section className="contact-interactive-grid">
            {/* Left: HD HQ Visual Strip + Google Map */}
            <Tilt3D className="contact-map-card contact-anim-in" enableReveal={false}>
              <div className="contact-hq-banner">
                <img src="/images/marketing/whyus-corporate.jpg" alt="Entro Labs Corporate Headquarters Environment" loading="lazy" />
                <div className="contact-hq-overlay">
                  <h2>Visit Our Madhapur Office</h2>
                  <p>Located in the IT corridor of Hyderabad, easily accessible from HITEC City &amp; Jubilee Hills.</p>
                </div>
              </div>

              <div className="contact-map-frame-wrapper">
                <iframe
                  title="Entro Labs Office Location"
                  src="https://maps.google.com/maps?q=Entro+Labs+IT+Solutions+Private+Limited+Kakatiya+Hills+Madhapur+Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  allowFullScreen
                />
              </div>

              <div className="contact-location-footer">
                <div className="contact-location-text">
                  Kakatiya Hills, Kavuri Hills, Madhapur, Hyderabad – 500081
                </div>
                <a
                  href="https://maps.google.com/?q=Entro+Labs+IT+Solutions+Madhapur+Hyderabad"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-directions"
                >
                  Open in Google Maps <FiExternalLink />
                </a>
              </div>
            </Tilt3D>

            {/* Right: Send Message Form */}
            <motion.div
              className="contact-form-card contact-anim-in"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
            >
              {!submitted ? (
                <>
                  <div className="contact-form-header">
                    <h2>Send Us a Message</h2>
                    <p>Have an inquiry or partnership proposal? Leave your message below.</p>
                  </div>

                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="contact-field-group">
                      <label>
                        Full Name <span className="required-star">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`contact-field-input ${errors.fullName ? 'has-error' : ''}`}
                      />
                      {errors.fullName && <span className="contact-error-text">{errors.fullName}</span>}
                    </div>

                    <div className="contact-row-two">
                      <div className="contact-field-group">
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
                          className={`contact-field-input ${errors.phone ? 'has-error' : ''}`}
                        />
                        {errors.phone && <span className="contact-error-text">{errors.phone}</span>}
                      </div>

                      <div className="contact-field-group">
                        <label>Inquiry Type</label>
                        <div className="contact-select-wrapper">
                          <select
                            name="requestType"
                            value={formData.requestType}
                            onChange={handleChange}
                            className="contact-field-select"
                          >
                            <option value="General Question">General Question</option>
                            <option value="Custom Software / Web">Custom Software / Web</option>
                            <option value="Mobile App Development">Mobile App Development</option>
                            <option value="E-Governance / Healthcare">E-Governance / Healthcare</option>
                          </select>
                          <FiChevronDown className="contact-select-icon" />
                        </div>
                      </div>
                    </div>

                    <div className="contact-field-group">
                      <label>
                        Your Message <span className="required-star">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell us about your project or inquiry..."
                        className={`contact-field-input ${errors.message ? 'has-error' : ''}`}
                        style={{ resize: 'vertical' }}
                      />
                      {errors.message && <span className="contact-error-text">{errors.message}</span>}
                    </div>

                    <button type="submit" className="contact-btn-submit" disabled={loading}>
                      <FiSend /> {loading ? 'Sending Message...' : 'Send Message'}
                    </button>
                  </form>
                </>
              ) : (
                <div className="contact-success-box">
                  <div className="contact-success-icon">
                    <FiCheckCircle />
                  </div>
                  <h3>Message Received!</h3>
                  <p>
                    Thank you for reaching out to us. A member of our team will review your inquiry and get back to you shortly.
                  </p>
                  <button
                    type="button"
                    className="btn-reset-form"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData(initialFormState)
                      setErrors({})
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </motion.div>
          </section>
        </div>
      </main>
    </>
  )
}
