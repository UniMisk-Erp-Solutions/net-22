import { useEffect, useRef } from 'react'

/**
 * Site-wide living constellation — same motion language as the hero mesh:
 * drifting nodes, faint links, soft pulse, pointer + scroll parallax.
 * Stays behind content and never captures clicks.
 */
export default function NetworkAtmosphere() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const nodes = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.35 + Math.random() * 0.65,
      r: 0.8 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.15 + Math.random() * 0.35,
    }))

    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let pointerX = 0.5
    let pointerY = 0.5
    let scrollP = 0
    let running = true

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onPointer = (e) => {
      pointerX = e.clientX / w
      pointerY = e.clientY / h
    }

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollP = window.scrollY / max
    }

    const onVisibility = () => {
      running = document.visibilityState === 'visible'
    }

    const draw = (time) => {
      raf = requestAnimationFrame(draw)
      if (!running) return

      const t = time * 0.001
      ctx.clearRect(0, 0, w, h)

      const parallaxX = (pointerX - 0.5) * 36
      const parallaxY = (pointerY - 0.5) * 22
      const scrollLift = scrollP * 80
      const rot = scrollP * 0.35

      const pts = nodes.map((n) => {
        const driftX = Math.sin(t * n.speed + n.phase) * 10 * n.z
        const driftY = Math.cos(t * n.speed * 0.85 + n.phase) * 8 * n.z
        const cx = n.x * w + driftX + parallaxX * n.z - Math.sin(rot) * 40 * n.z
        const cy = n.y * h + driftY + parallaxY * n.z - scrollLift * n.z * 0.35
        const pulse = 0.55 + 0.45 * Math.sin(t * 1.6 + n.phase)
        return { x: cx, y: cy, z: n.z, r: n.r, pulse, phase: n.phase }
      })

      // links
      for (let i = 0; i < pts.length; i += 1) {
        for (let j = i + 1; j < pts.length; j += 1) {
          const a = pts[i]
          const b = pts[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          const maxDist = 140 + (a.z + b.z) * 40
          if (dist > maxDist) continue
          const alpha = (1 - dist / maxDist) * 0.16 * Math.min(a.pulse, b.pulse)
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(131, 245, 208, ${alpha})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }

      // nodes
      for (const p of pts) {
        const alpha = 0.22 + p.pulse * 0.35 * p.z
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * (0.85 + p.pulse * 0.25), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(131, 245, 208, ${alpha})`
        ctx.fill()
        if (p.z > 0.75 && p.pulse > 0.85) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(131, 245, 208, ${0.06 * p.pulse})`
          ctx.fill()
        }
      }

      // soft center wash tied to scroll
      const gx = w * 0.5 + parallaxX * 0.4
      const gy = h * (0.42 - scrollP * 0.08) + parallaxY * 0.3
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.42)
      grad.addColorStop(0, 'rgba(131, 245, 208, 0.045)')
      grad.addColorStop(0.45, 'rgba(47, 159, 124, 0.02)')
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)
    }

    resize()
    onScroll()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="nx-atmosphere" aria-hidden="true" />
}
