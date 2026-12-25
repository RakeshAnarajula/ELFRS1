import React, { useEffect, useRef, useState } from 'react'
import './FullPageLoader.css'

const COUNT_DURATION_MS = 1350
const MARK_HOLD_MS = 1520
const EXPAND_DELAY_MS = 1780
const COMPLETE_MS = 2350

const FullPageLoader = ({ onReveal, onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('counting') // 'counting' | 'mark' | 'expanding'
  const onRevealRef = useRef(onReveal)
  const onCompleteRef = useRef(onComplete)
  onRevealRef.current = onReveal
  onCompleteRef.current = onComplete

  useEffect(() => {
    let rafId = null
    const start = performance.now()

    const tick = (now) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / COUNT_DURATION_MS)
      const eased = 1 - Math.pow(1 - t, 2.4)
      const val = Math.round(eased * 100)
      setProgress(val)
      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }
    rafId = requestAnimationFrame(tick)

    const markTimer = setTimeout(() => {
      setProgress(100)
      setPhase('mark')
    }, MARK_HOLD_MS)

    const expandTimer = setTimeout(() => {
      setPhase('expanding')
      onRevealRef.current?.()
    }, EXPAND_DELAY_MS)

    const completeTimer = setTimeout(() => {
      onCompleteRef.current?.()
    }, COMPLETE_MS)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      clearTimeout(markTimer)
      clearTimeout(expandTimer)
      clearTimeout(completeTimer)
    }
  }, [])

  const digits = String(progress).padStart(3, '0')

  return (
    <div
      aria-hidden="true"
      className={`lusion-exact-overlay${phase === 'expanding' ? ' is-expanding' : ''}`}
    >
      {/* Center Stage: Phase 1 Horizontal Bar -> Phase 2 Geometric Mark -> Phase 3 Zoom Expand */}
      <div className={`lusion-exact-center${phase !== 'counting' ? ' is-mark' : ''}${phase === 'expanding' ? ' is-zooming' : ''}`}>
        {phase === 'counting' ? (
          <div className="lusion-exact-bar-track">
            <div
              className="lusion-exact-bar-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        ) : (
          <div className="lusion-exact-mark" aria-label="Entro Labs">
            <span className="lusion-exact-block lusion-exact-block--spine" />
            <span className="lusion-exact-block lusion-exact-block--top" />
            <span className="lusion-exact-block lusion-exact-block--mid" />
            <span className="lusion-exact-block lusion-exact-block--bot" />
          </div>
        )}
      </div>

      {/* Bottom-Left 3-Digit Counter (000 -> 100) */}
      <div className={`lusion-exact-counter${phase === 'expanding' ? ' is-hidden' : ''}`}>
        {digits}
      </div>
    </div>
  )
}

export default FullPageLoader
