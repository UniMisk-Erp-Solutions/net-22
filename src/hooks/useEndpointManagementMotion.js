import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './scrollExperience.css'

gsap.registerPlugin(ScrollTrigger)

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function scrub(targets, fromVars, toVars, trigger, start = 'top 88%', end = 'top 42%', scrubAmt = 0.75) {
  const triggerEl = typeof trigger === 'string' ? document.querySelector(trigger) : trigger
  if (!triggerEl) return

  const els = typeof targets === 'string' ? triggerEl.querySelectorAll(targets) : targets
  if (!els || (els.length !== undefined && !els.length)) return

  gsap.fromTo(els, fromVars, {
    ...toVars,
    ease: 'none',
    scrollTrigger: {
      trigger: triggerEl,
      start,
      end,
      scrub: scrubAmt,
      invalidateOnRefresh: true,
    },
  })
}

function dashLines(selector, root = document) {
  root.querySelectorAll(selector).forEach((line) => {
    if (typeof line.getTotalLength !== 'function') return
    const len = line.getTotalLength() || 1
    line.style.strokeDasharray = String(len)
    line.style.strokeDashoffset = String(len)
  })
}

function aliveWhileInView(el, className, start = 'top 82%', end = 'bottom 18%') {
  if (!el) return
  ScrollTrigger.create({
    trigger: el,
    start,
    end,
    onEnter: () => el.classList.add(className),
    onEnterBack: () => el.classList.add(className),
    onLeave: () => el.classList.remove(className),
    onLeaveBack: () => el.classList.remove(className),
  })
}

export default function useEndpointManagementMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) {
      document.querySelectorAll('.em-page .reveal').forEach((el) => el.classList.add('visible'))
      return undefined
    }

    const ctx = gsap.context(() => {
      const heroFleet = document.querySelector('.em-hero-fleet')
      aliveWhileInView(heroFleet, 'nx-float-alive', 'top 90%', 'bottom 10%')
      scrub('.em-hero-fleet .fleet-table tbody tr', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, heroFleet, 'top 95%', 'top 45%', 0.8)
      scrub('.em-hero-fleet .dot', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.06 }, heroFleet, 'top 92%', 'top 50%', 0.7)

      const fleet = document.querySelector('.em-fleet-visual')
      aliveWhileInView(fleet, 'nx-float-alive')
      scrub('.em-fleet-visual .fleet-table tbody tr', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.09 }, fleet, 'top 90%', 'top 38%', 0.85)
      scrub('.em-fleet-visual .filter-pills .pill', { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06 }, fleet, 'top 95%', 'top 55%', 0.65)
      scrub('.em-fleet-visual .dot', { scale: 0.35, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.07 }, fleet, 'top 88%', 'top 42%', 0.75)

      const diagram = document.querySelector('.em-heartbeat-visual .endpoint-diagram')
      if (diagram) {
        aliveWhileInView(diagram, 'nx-diagram-alive', 'top 78%', 'bottom 16%')
        dashLines('.endpoint-link', diagram)

        const endpointTl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: diagram,
            start: 'top 85%',
            end: 'top 32%',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
        endpointTl
          .fromTo('.em-heartbeat-visual .endpoint-hub', { opacity: 0, scale: 0.78 }, { opacity: 1, scale: 1.06, duration: 0.55 }, 0)
          .to('.em-heartbeat-visual .endpoint-hub', { scale: 1, duration: 0.25 }, 0.55)
          .fromTo(
            '.em-heartbeat-visual .endpoint-link',
            { strokeDashoffset: (i, el) => el.getTotalLength?.() || 80 },
            { strokeDashoffset: 0, stagger: 0.06, duration: 0.7 },
            0.15,
          )
          .fromTo(
            '.em-heartbeat-visual .endpoint-node',
            { opacity: 0, scale: 0.45 },
            { opacity: 1, scale: 1, stagger: 0.055, duration: 0.45 },
            0.35,
          )

        scrub(
          '.em-heartbeat-visual .endpoint-signal',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08 },
          '.em-heartbeat-visual .endpoint-signals',
          'top 95%',
          'top 55%',
          0.65,
        )
      }

      const device = document.querySelector('.em-device-visual')
      aliveWhileInView(device, 'nx-float-alive')
      scrub('.em-device-visual .desktop-status', { y: 24, opacity: 0 }, { y: 0, opacity: 1 }, device, 'top 90%', 'top 48%', 0.75)
      scrub('.em-device-visual .mini-stat', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, device, 'top 88%', 'top 42%', 0.8)
      scrub('.em-device-panels li', { x: 24, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.08 }, '.em-device-panels', 'top 92%', 'top 45%', 0.75)

      const updates = document.querySelector('.em-updates-visual')
      aliveWhileInView(updates, 'nx-float-alive')
      scrub('.em-updates-visual .ring-row', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1 }, updates, 'top 90%', 'top 42%', 0.8)
      gsap.set('.em-updates-visual .progress-fill', { transformOrigin: 'left center' })
      scrub('.em-updates-visual .progress-fill', { scaleX: 0 }, { scaleX: 1, stagger: 0.1 }, updates, 'top 88%', 'top 40%', 0.85)

      document.querySelectorAll('.em-updates-visual [data-count]').forEach((el) => {
        const target = Number(el.getAttribute('data-count')) || 0
        const obj = { val: 0 }
        el.textContent = '0'
        gsap.to(obj, {
          val: target,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val))
          },
          onComplete: () => {
            el.textContent = String(target)
          },
        })
      })

      scrub(
        '.em-behavior-item',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08 },
        '.em-behavior-list',
        'top 92%',
        'top 48%',
        0.75,
      )
    }, '.em-page')

    const refresh = () => ScrollTrigger.refresh()
    requestAnimationFrame(refresh)
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [])
}
