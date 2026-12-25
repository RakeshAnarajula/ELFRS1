import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export function Tilt3D({
  children,
  className = '',
  style = {},
  accentGlow = 'rgba(37, 99, 235, 0.28)',
  hoverBg = null,
  enableReveal = true,
  revealZIndex = 0,
  onHoverStart,
  onHoverEnd,
}) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [origin, setOrigin] = useState({ x: 56, y: 56, r: 640 })

  const updateOrigin = () => {
    const el = ref.current
    if (!el) return
    const cardRect = el.getBoundingClientRect()
    const iconEl = el.querySelector(
      '.contact-card-icon, .author-avatar, .whyus-pillar-icon-wrap, [data-reveal-origin="true"]'
    )
    let x = 56
    let y = 56
    if (iconEl) {
      const iconRect = iconEl.getBoundingClientRect()
      x = iconRect.left - cardRect.left + iconRect.width / 2
      y = iconRect.top - cardRect.top + iconRect.height / 2
    }
    const maxDx = Math.max(x, cardRect.width - x)
    const maxDy = Math.max(y, cardRect.height - y)
    const r = Math.hypot(maxDx, maxDy) + 16
    setOrigin({ x, y, r })
  }

  const handleEnter = () => {
    updateOrigin()
    setHovered(true)
    if (onHoverStart) onHoverStart()
  }

  const handleLeave = () => {
    updateOrigin()
    setHovered(false)
    if (onHoverEnd) onHoverEnd()
  }

  const fillBackground = hoverBg || accentGlow

  return (
    <div
      ref={ref}
      className={`${className}${hovered ? ' is-hovered' : ''}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        ...style,
        position: style.position || 'relative',
        overflow: style.overflow || 'hidden',
        isolation: 'isolate',
        transform: 'none',
        transition: 'border-color 0.32s ease, box-shadow 0.32s ease',
      }}
    >
      {enableReveal && (
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            pointerEvents: 'none',
            zIndex: -1,
            background: fillBackground,
            willChange: 'clip-path',
          }}
          initial={false}
          animate={{
            clipPath: hovered
              ? `circle(${origin.r}px at ${origin.x}px ${origin.y}px)`
              : `circle(0px at ${origin.x}px ${origin.y}px)`,
            opacity: hovered ? 1 : 0.92,
          }}
          transition={{
            clipPath: hovered
              ? { duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }
              : { duration: 0.18, ease: [0.4, 0, 1, 1] },
            opacity: { duration: 0.1 },
          }}
        />
      )}
      {children}
    </div>
  )
}
