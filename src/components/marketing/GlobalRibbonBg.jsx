import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying float vHeight;
  varying float vMixX;

  void main() {
    vec3 pos = position;
    float t = uTime * 0.55;

    // Multi-layered organic 3D wave hills
    float w1 = sin(pos.x * 0.34 + t) * cos(pos.z * 0.38 + t * 0.8) * 1.45;
    float w2 = sin(pos.x * 0.62 - t * 0.7 + pos.z * 0.25) * 0.75;
    float w3 = cos(pos.z * 0.72 + t * 0.55 - pos.x * 0.18) * 0.55;
    float mouseWave = exp(-length(pos.xz - uMouse * 8.0) * 0.22) * 0.9;

    pos.y += w1 + w2 + w3 + mouseWave;

    vHeight = clamp((pos.y + 2.2) / 4.4, 0.0, 1.0);
    vMixX = clamp((pos.x + 18.0) / 36.0, 0.0, 1.0);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = (2.6 + vHeight * 3.8) * (16.0 / max(-mvPosition.z, 1.0));
    gl_Position = projectionMatrix * mvPosition;
  }
`

const FRAGMENT_SHADER = `
  precision highp float;
  varying float vHeight;
  varying float vMixX;

  void main() {
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
    if (r > 1.0) discard;

    float softDot = pow(1.0 - r, 1.6);

    // Magenta / Orchid Purple -> Royal Blue -> Electric Cyan gradient matching reference
    vec3 magenta = vec3(0.85, 0.25, 0.88);
    vec3 purple = vec3(0.45, 0.22, 0.86);
    vec3 royalBlue = vec3(0.16, 0.38, 0.96);
    vec3 cyan = vec3(0.28, 0.72, 1.0);

    vec3 leftTone = mix(purple, magenta, smoothstep(0.35, 0.95, vHeight));
    vec3 rightTone = mix(royalBlue, cyan, smoothstep(0.35, 0.95, vHeight));
    vec3 color = mix(leftTone, rightTone, smoothstep(0.15, 0.85, vMixX));

    // Brighten wave ridges
    color += vec3(0.18, 0.14, 0.28) * pow(vHeight, 2.2);

    float alpha = softDot * (0.35 + vHeight * 0.65);
    gl_FragColor = vec4(color, alpha);
  }
`

export default function GlobalRibbonBg() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let renderer
    let rafId
    const targetMouse = { x: 0, y: 0 }
    const currentMouse = { x: 0, y: 0 }

    try {
      const width = container.clientWidth || window.innerWidth
      const height = container.clientHeight || window.innerHeight

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
      camera.position.set(0, 4.6, 12.5)
      camera.lookAt(0, -0.4, 0)

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
      container.innerHTML = ''
      container.appendChild(renderer.domElement)

      // Dense 3D Particle Terrain Grid (136 x 88 = 11,968 glowing dots)
      const cols = 136
      const rows = 88
      const count = cols * rows
      const positions = new Float32Array(count * 3)

      let ptr = 0
      for (let z = 0; z < rows; z++) {
        for (let x = 0; x < cols; x++) {
          positions[ptr++] = (x / (cols - 1) - 0.5) * 36
          positions[ptr++] = -0.8
          positions[ptr++] = (z / (rows - 1) - 0.5) * 22
        }
      }

      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

      const uniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
      }

      const mat = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      })

      const points = new THREE.Points(geo, mat)
      scene.add(points)

      const onMouseMove = (e) => {
        targetMouse.x = (e.clientX / (window.innerWidth || 1) - 0.5) * 2
        targetMouse.y = (e.clientY / (window.innerHeight || 1) - 0.5) * 2
      }

      const onResize = () => {
        if (!container) return
        const w = container.clientWidth || window.innerWidth
        const h = container.clientHeight || window.innerHeight
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }

      window.addEventListener('mousemove', onMouseMove, { passive: true })
      window.addEventListener('resize', onResize)

      const clock = new THREE.Clock()
      const animate = () => {
        rafId = requestAnimationFrame(animate)
        uniforms.uTime.value = clock.getElapsedTime()

        currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05
        currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05
        uniforms.uMouse.value.set(currentMouse.x, currentMouse.y)

        camera.position.x = currentMouse.x * 0.9
        camera.position.y = 4.6 - currentMouse.y * 0.5
        camera.lookAt(0, -0.4, 0)

        renderer.render(scene, camera)
      }
      animate()

      return () => {
        cancelAnimationFrame(rafId)
        window.removeEventListener('mousemove', onMouseMove)
        window.removeEventListener('resize', onResize)
        geo.dispose()
        mat.dispose()
        renderer.dispose()
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement)
        }
      }
    } catch {
      return undefined
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        background: '#ffffff',
      }}
    />
  )
}
