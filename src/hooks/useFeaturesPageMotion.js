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

export default function useFeaturesPageMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      scrub(
        '.features-matrix-group',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1 },
        '.features-matrix-grid',
        'top 90%',
        'top 48%',
        0.7,
      )

      scrub(
        '.features-matrix-group li',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.04 },
        '.features-matrix',
        'top 85%',
        'top 35%',
        0.85,
      )

      scrub(
        '.status-badge',
        { scale: 0.86, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.03 },
        '.features-matrix',
        'top 88%',
        'top 40%',
        0.7,
      )

      const overview = document.querySelector('.features-overview-visual')
      aliveWhileInView(overview, 'nx-float-alive')
      scrub('.stat-card', { y: 22, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, overview, 'top 92%', 'top 48%', 0.75)
      scrub('.action-row', { x: -18, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.08 }, overview, 'top 88%', 'top 42%', 0.75)

      const fleet = document.querySelector('.features-job-wide .features-job-visual')
      aliveWhileInView(fleet, 'nx-float-alive')
      scrub('.fleet-table tbody tr', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07 }, fleet, 'top 90%', 'top 40%', 0.8)
      scrub('.filter-pills .pill', { y: 10, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05 }, fleet, 'top 95%', 'top 55%', 0.6)

      scrub(
        '.step-card',
        { y: 36, opacity: 0, rotateX: 6 },
        { y: 0, opacity: 1, rotateX: 0, stagger: 0.12 },
        '.features-job-flow .signin-steps',
        'top 88%',
        'top 35%',
        0.8,
      )

      const security = document.querySelector('.features-job-split .features-job-visual')
      aliveWhileInView(security, 'nx-float-alive')
      scrub('.feed-item', { x: -20, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.1 }, security, 'top 90%', 'top 42%', 0.8)
      scrub('.investigate-panel', { x: 24, opacity: 0 }, { x: 0, opacity: 1 }, security, 'top 88%', 'top 45%', 0.75)

      const gateway = document.querySelector('.features-job-network .features-job-visual')
      aliveWhileInView(gateway, 'nx-diagram-alive')
      scrub('.gw-node', { y: 20, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, stagger: 0.08 }, gateway, 'top 90%', 'top 40%', 0.8)
      scrub('.gw-line', { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1 }, gateway, 'top 88%', 'top 48%', 0.7)

      const updates = document.querySelector('.features-job-updates .features-job-visual')
      aliveWhileInView(updates, 'nx-float-alive')
      scrub('.ring-row', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1 }, updates, 'top 90%', 'top 42%', 0.8)
      scrub('.progress-fill', { scaleX: 0 }, { scaleX: 1, stagger: 0.1 }, updates, 'top 88%', 'top 40%', 0.85)
      gsap.set('.features-job-updates .progress-fill', { transformOrigin: 'left center' })

      scrub(
        '.features-visibility-panel article',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1 },
        '.features-visibility-panel',
        'top 92%',
        'top 48%',
        0.75,
      )
    })

    const refresh = () => ScrollTrigger.refresh()
    requestAnimationFrame(refresh)
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [])
}
