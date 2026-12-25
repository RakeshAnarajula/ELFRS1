import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Footer3DBg() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let cleanupFooterBg = null
    let fallbackTimer = null

    const bootFooterBg = () => {
      if (cleanupFooterBg || !container) return
      cleanupFooterBg = initFooterWaveLines()
    }

    if (typeof window !== 'undefined' && window.__entrolabsPreloaderDone) {
      bootFooterBg()
    } else if (typeof window !== 'undefined') {
      window.addEventListener('entrolabs-loader-reveal', bootFooterBg, { once: true })
      fallbackTimer = setTimeout(bootFooterBg, 1500)
    }

    function initFooterWaveLines() {
      let frameId = null
      const width = container.clientWidth || 1200
      const height = container.clientHeight || 380

      let renderer
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        })
      } catch {
        return undefined
      }

      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
      renderer.setClearColor(0x000000, 0)
      container.innerHTML = ''
      container.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100)
      camera.position.set(0, 2.6, 10.5)
      camera.lookAt(0, -0.4, 0)

      const root = new THREE.Group()
      root.position.set(0, -0.85, 0)
      scene.add(root)

      // 38 parallel glowing 3D wave ribbon lines (blue -> violet -> hot pink/magenta)
      const lineCount = 38
      const segs = 120
      const spanX = 24
      const spanZ = 7.5
      const lines = []
      const disposables = []

      const cBlue = new THREE.Color('#3b82f6')
      const cPurple = new THREE.Color('#a855f7')
      const cPink = new THREE.Color('#ec4899')

      for (let l = 0; l < lineCount; l++) {
        const zNorm = l / (lineCount - 1)
        const zBase = (zNorm - 0.5) * spanZ
        const positions = new Float32Array((segs + 1) * 3)
        const colors = new Float32Array((segs + 1) * 3)

        for (let i = 0; i <= segs; i++) {
          const xNorm = i / segs
          const x = (xNorm - 0.5) * spanX
          positions[i * 3] = x
          positions[i * 3 + 1] = 0
          positions[i * 3 + 2] = zBase

          const col = new THREE.Color()
          if (xNorm < 0.45) {
            col.lerpColors(cBlue, cPurple, xNorm / 0.45)
          } else {
            col.lerpColors(cPurple, cPink, (xNorm - 0.45) / 0.55)
          }
          colors[i * 3] = col.r
          colors[i * 3 + 1] = col.g
          colors[i * 3 + 2] = col.b
        }

        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

        const mat = new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.32 + Math.sin(zNorm * Math.PI) * 0.52,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })

        const line = new THREE.Line(geo, mat)
        root.add(line)
        disposables.push(geo, mat)
        lines.push({ geo, zBase, zNorm })
      }

      const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
      const handlePointerMove = (e) => {
        const rect = container.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      }
      window.addEventListener('pointermove', handlePointerMove, { passive: true })

      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = Math.max(1, entry.contentRect.width)
          const h = Math.max(1, entry.contentRect.height)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
      })
      resizeObserver.observe(container)

      const clock = new THREE.Clock()
      let isFooterVisible = false

      const animate = () => {
        if (!isFooterVisible) {
          frameId = null
          return
        }
        const t = clock.getElapsedTime()
        mouse.x += (mouse.tx - mouse.x) * 0.05
        mouse.y += (mouse.ty - mouse.y) * 0.05

        for (const { geo, zBase, zNorm } of lines) {
          const pos = geo.attributes.position
          for (let i = 0; i <= segs; i++) {
            const x = pos.getX(i)
            const wave1 = Math.sin(x * 0.34 + t * 0.85 + zNorm * 2.8) * 1.15
            const wave2 = Math.cos(x * 0.58 - t * 0.65 + zBase * 0.45) * 0.48
            const wave3 = Math.sin(x * 0.18 + t * 0.45) * 0.55
            pos.setY(i, wave1 + wave2 + wave3)
          }
          pos.needsUpdate = true
        }

        root.rotation.y += (mouse.x * 0.12 - root.rotation.y) * 0.04
        root.rotation.x += (-mouse.y * 0.06 - root.rotation.x) * 0.04

        renderer.render(scene, camera)
        frameId = requestAnimationFrame(animate)
      }

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting)
          isFooterVisible = visible
          if (visible && !frameId) {
            frameId = requestAnimationFrame(animate)
          }
        },
        { threshold: 0.01 }
      )
      intersectionObserver.observe(container)

      return () => {
        if (frameId) cancelAnimationFrame(frameId)
        window.removeEventListener('pointermove', handlePointerMove)
        resizeObserver.disconnect()
        intersectionObserver.disconnect()
        disposables.forEach((d) => d.dispose && d.dispose())
        renderer.dispose()
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement)
        }
      }
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('entrolabs-loader-reveal', bootFooterBg)
      }
      if (fallbackTimer) clearTimeout(fallbackTimer)
      if (cleanupFooterBg) cleanupFooterBg()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="footer-3d-canvas"
      aria-hidden="true"
      style={{
        background: 'linear-gradient(180deg, #120d2e 0%, #1a1038 55%, #09061a 100%)',
      }}
    />
  )
}
