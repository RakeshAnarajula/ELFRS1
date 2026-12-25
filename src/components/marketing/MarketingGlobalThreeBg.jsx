import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function MarketingGlobalThreeBg() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let cleanupBg = null
    let fallbackTimer = null

    const bootBg = () => {
      if (cleanupBg || !container) return
      cleanupBg = initGlobalThreeBg()
    }

    if (typeof window !== 'undefined' && window.__entrolabsPreloaderDone) {
      bootBg()
    } else if (typeof window !== 'undefined') {
      window.addEventListener('entrolabs-loader-reveal', bootBg, { once: true })
      fallbackTimer = setTimeout(bootBg, 1400)
    }

    function initGlobalThreeBg() {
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

      const w = window.innerWidth || 1280
      const h = window.innerHeight || 720
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
      renderer.setSize(w, h)
      container.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 100)
      camera.position.set(0, 0, 14)

      const world = new THREE.Group()
      scene.add(world)

      // 1. Floating 3D Geometric Tech Polyhedrons (Octahedrons, Icosahedrons, Torus Knots)
      const palette = ['#2563eb', '#2563eb', '#2563eb', '#2563eb', '#2563eb']
      const shapes = []
      const geometries = [
        new THREE.OctahedronGeometry(0.65, 0),
        new THREE.IcosahedronGeometry(0.58, 0),
        new THREE.TetrahedronGeometry(0.62, 0),
        new THREE.TorusGeometry(0.52, 0.14, 10, 28),
      ]

      const shapeCount = 18
      for (let i = 0; i < shapeCount; i++) {
        const geo = geometries[i % geometries.length]
        const color = palette[i % palette.length]
        const mat = new THREE.MeshBasicMaterial({
          color,
          wireframe: true,
          transparent: true,
          opacity: 0.16 + (i % 3) * 0.04,
        })
        const mesh = new THREE.Mesh(geo, mat)
        const baseX = (Math.random() - 0.5) * 22
        const baseY = (Math.random() - 0.5) * 14
        const baseZ = (Math.random() - 0.5) * 8 - 2
        const scale = 0.65 + Math.random() * 1.15
        mesh.position.set(baseX, baseY, baseZ)
        mesh.scale.setScalar(scale)

        world.add(mesh)
        shapes.push({
          mesh,
          mat,
          baseX,
          baseY,
          baseZ,
          speedX: (Math.random() - 0.5) * 0.35,
          speedY: (Math.random() - 0.5) * 0.35,
          floatAmp: 0.35 + Math.random() * 0.55,
          floatSpeed: 0.4 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
        })
      }

      // 2. Rising Ambient Bokeh / Data Motes
      const moteCount = 120
      const motePositions = new Float32Array(moteCount * 3)
      const moteColors = new Float32Array(moteCount * 3)
      const moteSpeeds = new Float32Array(moteCount)
      const cBlue = new THREE.Color('#2563eb')
      const cSky = new THREE.Color('#2563eb')
      const cGreen = new THREE.Color('#2563eb')

      for (let i = 0; i < moteCount; i++) {
        motePositions[i * 3] = (Math.random() - 0.5) * 24
        motePositions[i * 3 + 1] = (Math.random() - 0.5) * 16
        motePositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1
        moteSpeeds[i] = 0.18 + Math.random() * 0.35

        const col = i % 3 === 0 ? cGreen : i % 2 === 0 ? cSky : cBlue
        moteColors[i * 3] = col.r
        moteColors[i * 3 + 1] = col.g
        moteColors[i * 3 + 2] = col.b
      }

      const moteGeo = new THREE.BufferGeometry()
      moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3))
      moteGeo.setAttribute('color', new THREE.BufferAttribute(moteColors, 3))
      const moteMat = new THREE.PointsMaterial({
        size: 0.13,
        vertexColors: true,
        transparent: true,
        opacity: 0.48,
        sizeAttenuation: true,
      })
      const motes = new THREE.Points(moteGeo, moteMat)
      world.add(motes)

      const pointer = { x: 0, y: 0 }
      const smoothPointer = { x: 0, y: 0 }
      let scrollYVal = 0
      let smoothScroll = 0

      const onPointerMove = (e) => {
        pointer.x = (e.clientX / (window.innerWidth || 1) - 0.5) * 2
        pointer.y = (e.clientY / (window.innerHeight || 1) - 0.5) * 2
      }

      const onScroll = () => {
        scrollYVal = window.scrollY || 0
      }

      const onResize = () => {
        const nw = window.innerWidth || 1280
        const nh = window.innerHeight || 720
        camera.aspect = nw / nh
        camera.updateProjectionMatrix()
        renderer.setSize(nw, nh)
      }

      window.addEventListener('pointermove', onPointerMove, { passive: true })
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onResize)
      onScroll()

      let rafId = null
      let lastTime = performance.now()

      const animate = (now) => {
        rafId = requestAnimationFrame(animate)
        const dt = Math.min(0.05, (now - lastTime) * 0.001)
        lastTime = now
        const t = now * 0.001

        smoothPointer.x += (pointer.x - smoothPointer.x) * 0.05
        smoothPointer.y += (pointer.y - smoothPointer.y) * 0.05
        smoothScroll += (scrollYVal - smoothScroll) * 0.05
        const scrollShift = smoothScroll * 0.0018

        // Drift and rotate geometric shapes
        for (let i = 0; i < shapes.length; i++) {
          const s = shapes[i]
          s.mesh.rotation.x += s.speedX * dt
          s.mesh.rotation.y += s.speedY * dt
          s.mesh.position.y =
            s.baseY + Math.sin(t * s.floatSpeed + s.phase + scrollShift) * s.floatAmp
          s.mesh.position.x =
            s.baseX + Math.cos(t * s.floatSpeed * 0.7 + s.phase) * (s.floatAmp * 0.5)
        }

        // Slowly rise motes and wrap around
        const mAttr = moteGeo.attributes.position
        for (let i = 0; i < moteCount; i++) {
          let y = mAttr.getY(i) + moteSpeeds[i] * dt
          if (y > 8.5) y = -8.5
          mAttr.setY(i, y)
        }
        mAttr.needsUpdate = true

        world.rotation.y += (smoothPointer.x * 0.16 - world.rotation.y) * 0.035
        world.rotation.x += (-smoothPointer.y * 0.09 - world.rotation.x) * 0.035

        renderer.render(scene, camera)
      }

      const startBgLoop = () => {
        if (!rafId) {
          lastTime = performance.now()
          rafId = requestAnimationFrame(animate)
        }
      }
      if (typeof window !== 'undefined' && window.__entrolabsPreloaderDone) {
        startBgLoop()
      } else if (typeof window !== 'undefined') {
        window.addEventListener('entrolabs-loader-reveal', startBgLoop, { once: true })
      }

      return () => {
        if (typeof window !== 'undefined') {
          window.removeEventListener('entrolabs-loader-reveal', startBgLoop)
        }
        if (rafId) cancelAnimationFrame(rafId)
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onResize)
        geometries.forEach((g) => g.dispose())
        shapes.forEach((s) => s.mat.dispose())
        moteGeo.dispose()
        moteMat.dispose()
        renderer.dispose()
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement)
        }
      }
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('entrolabs-loader-reveal', bootBg)
      }
      if (fallbackTimer) clearTimeout(fallbackTimer)
      if (cleanupBg) cleanupBg()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  )
}
