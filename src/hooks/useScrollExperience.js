import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './scrollExperience.css'

gsap.registerPlugin(ScrollTrigger)

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function revealAll() {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'))
  document.documentElement.classList.add('nx-reduced')
}

function dashLines(selector) {
  document.querySelectorAll(selector).forEach((line) => {
    if (typeof line.getTotalLength !== 'function') return
    const len = line.getTotalLength() || 1
    line.style.strokeDasharray = String(len)
    line.style.strokeDashoffset = String(len)
  })
}

/** Scrubbed tween — plays forward on scroll down, reverses on scroll up */
function scrub(targets, fromVars, toVars, trigger, start = 'top 88%', end = 'top 42%', scrubAmt = 0.75) {
  const triggerEl = typeof trigger === 'string' ? document.querySelector(trigger) : trigger
  if (!triggerEl) return

  gsap.fromTo(targets, fromVars, {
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

function aliveWhileInView(el, className, start = 'top 85%', end = 'bottom 15%') {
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

/** Traveling packets along SVG lines — hero-style data flow */
function animateLinePackets(lineSelector, packetSelector) {
  const lines = [...document.querySelectorAll(lineSelector)]
  const packets = [...document.querySelectorAll(packetSelector)]
  if (!lines.length || !packets.length) return

  packets.forEach((packet, i) => {
    const line = lines[i % lines.length]
    if (typeof line.getTotalLength !== 'function') return
    const len = line.getTotalLength() || 1
    const obj = { t: 0 }
    gsap.to(obj, {
      t: 1,
      duration: 2.6 + (i % 4) * 0.55,
      repeat: -1,
      ease: 'none',
      delay: i * 0.4,
      onUpdate: () => {
        const p = line.getPointAtLength(obj.t * len)
        packet.setAttribute('cx', String(p.x))
        packet.setAttribute('cy', String(p.y))
        packet.style.opacity = String(0.35 + Math.sin(obj.t * Math.PI) * 0.65)
      },
    })
  })
}

/** Pointer tilt on diagram stages (same language as hero mesh) */
function bindStageParallax(selector, strength = 14) {
  const el = document.querySelector(selector)
  if (!el) return () => {}
  const moveX = gsap.quickTo(el, 'rotateY', { duration: 0.7, ease: 'power3.out' })
  const moveY = gsap.quickTo(el, 'rotateX', { duration: 0.7, ease: 'power3.out' })
  gsap.set(el, { transformPerspective: 900 })

  const onPointer = (e) => {
    const r = el.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * strength
    const y = ((e.clientY - r.top) / r.height - 0.5) * -strength * 0.65
    moveX(x)
    moveY(y)
  }
  const onLeave = () => {
    moveX(0)
    moveY(0)
  }
  el.addEventListener('pointermove', onPointer)
  el.addEventListener('pointerleave', onLeave)
  return () => {
    el.removeEventListener('pointermove', onPointer)
    el.removeEventListener('pointerleave', onLeave)
  }
}

function initScrollExperience() {
  document.querySelector('.hero-center')?.classList.add('visible')

  /* Reveals reverse when scrolling back above the trigger */
  document.querySelectorAll('.reveal').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      onEnter: () => el.classList.add('visible'),
      onEnterBack: () => el.classList.add('visible'),
      onLeaveBack: () => el.classList.remove('visible'),
    })
  })

  /* —— Hero —— */
  const hero = document.querySelector('.hero')
  if (hero) {
    dashLines('.hero-net-line')

    const heroTl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: hero,
        start: 'top 100%',
        end: 'top 12%',
        scrub: 0.85,
        invalidateOnRefresh: true,
      },
    })

    heroTl
      .fromTo('.hero-brand', { opacity: 0, y: 22, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.55 }, 0)
      .fromTo('.hero-title-line', { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.65 }, 0.1)
      .fromTo(
        '.hero-title-accent',
        { opacity: 0, y: 28, filter: 'blur(8px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7 },
        0.18,
      )
      .fromTo('.hero-desc', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5 }, 0.32)
      .fromTo('.hero-actions .btn', { opacity: 0, y: 16, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, stagger: 0.1, duration: 0.45 }, 0.4)
      .fromTo(
        '.hero-net-line',
        { strokeDashoffset: (i, el) => el.getTotalLength?.() || 200 },
        { strokeDashoffset: 0, stagger: 0.055, duration: 0.95 },
        0.08,
      )
      .fromTo('.hero-net-node', { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, stagger: 0.04, duration: 0.4 }, 0.4)
      .fromTo('.hero-net-glow', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.7 }, 0.25)
      .fromTo('.hero-net-ring', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, stagger: 0.08, duration: 0.6 }, 0.3)

    /* Scroll parallax layers */
    scrub('.hero-net', { yPercent: 0 }, { yPercent: 14 }, hero, 'top top', 'bottom top', 0.55)
    scrub('.hero-orbit', { yPercent: 0, rotate: 0 }, { yPercent: 10, rotate: 8 }, hero, 'top top', 'bottom top', 0.6)
    scrub('.hero-spotlight', { scale: 1, opacity: 0.85 }, { scale: 1.18, opacity: 0.45 }, hero, 'top top', 'bottom top', 0.7)
    scrub('.hero-center', { y: 0 }, { y: -40 }, hero, 'top top', 'bottom top', 0.55)

    hero.classList.add('hero-alive')
  }

  /* —— Marquee —— */
  const marquee = document.querySelector('.marquee-section')
  if (marquee) {
    aliveWhileInView(marquee, 'nx-marquee-alive')
    scrub('.marquee-row-a .marquee-track', { xPercent: 0 }, { xPercent: -18 }, marquee, 'top bottom', 'bottom top', 0.55)
    scrub('.marquee-row-b .marquee-track', { xPercent: 0 }, { xPercent: 18 }, marquee, 'top bottom', 'bottom top', 0.55)
    scrub('.marquee-row-c .marquee-track', { xPercent: 0 }, { xPercent: -12 }, marquee, 'top bottom', 'bottom top', 0.5)
    scrub('.marquee-row', { opacity: 0.2, y: 18 }, { opacity: 1, y: 0, stagger: 0.06 }, marquee, 'top 95%', 'top 45%', 0.55)
  }

  /* —— Ribbon / Admin Console —— */
  const ribbon = document.querySelector('#ribbon')
  if (ribbon) {
    aliveWhileInView(ribbon, 'nx-ribbon-alive', 'top 80%', 'bottom 10%')
    dashLines('#ribbon .ribbon-path-core, #ribbon .ribbon-path-trail')
    scrub(
      '#ribbon .ribbon-path-core, #ribbon .ribbon-path-trail',
      { strokeDashoffset: (i, el) => el.getTotalLength?.() || 1600 },
      { strokeDashoffset: 0 },
      ribbon,
      'top 88%',
      'top 22%',
      0.9,
    )
    scrub('.ribbon-float-main', { y: 64, opacity: 0, rotateX: 8 }, { y: 0, opacity: 1, rotateX: 0 }, '.ribbon-stage', 'top 92%', 'top 40%', 0.85)
    scrub('#ribbon .stat-card', { y: 24, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, stagger: 0.07 }, '#ribbon .stat-grid', 'top 92%', 'top 50%', 0.7)
    scrub('#ribbon .action-row', { x: 22, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.08 }, '#ribbon .action-list', 'top 95%', 'top 55%', 0.7)
    scrub(
      '#ribbon .mock-window',
      { boxShadow: '0 0 0 rgba(131,245,208,0)', y: 20 },
      { boxShadow: '0 0 56px rgba(131,245,208,0.14)', y: 0 },
      '#ribbon .mock-window',
      'top 90%',
      'top 45%',
      0.8,
    )
    scrub('.ribbon-intro', { y: 30, opacity: 0 }, { y: 0, opacity: 1 }, ribbon, 'top 90%', 'top 60%', 0.65)
  }

  /* —— Capabilities —— */
  const caps = document.querySelector('#capabilities')
  if (caps) {
    const diagram = document.querySelector('.endpoint-diagram')
    aliveWhileInView(diagram, 'nx-diagram-alive', 'top 75%', 'bottom 20%')
    dashLines('.endpoint-link')

    const endpointTl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.endpoint-diagram',
        start: 'top 85%',
        end: 'top 32%',
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    })
    endpointTl
      .fromTo('.endpoint-hub', { opacity: 0, scale: 0.78 }, { opacity: 1, scale: 1.06, duration: 0.55 }, 0)
      .to('.endpoint-hub', { scale: 1, duration: 0.25 }, 0.55)
      .fromTo(
        '.endpoint-link',
        { strokeDashoffset: (i, el) => el.getTotalLength?.() || 80 },
        { strokeDashoffset: 0, stagger: 0.06, duration: 0.7 },
        0.15,
      )
      .fromTo('.endpoint-node', { opacity: 0, scale: 0.45 }, { opacity: 1, scale: 1, stagger: 0.055, duration: 0.45 }, 0.35)

    scrub('.endpoint-signal', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, '.endpoint-signals', 'top 95%', 'top 55%', 0.65)
    scrub('.step-card', { y: 36, opacity: 0, rotateX: 6 }, { y: 0, opacity: 1, rotateX: 0, stagger: 0.12 }, '.signin-steps', 'top 88%', 'top 35%', 0.8)
    scrub('.cap-ambient-pulse path', { strokeDashoffset: 240 }, { strokeDashoffset: 0 }, '.cap-ambient', 'top 92%', 'top 50%', 0.7)
    scrub('.capabilities-intro', { y: 28, opacity: 0 }, { y: 0, opacity: 1 }, caps, 'top 90%', 'top 58%', 0.65)
  }

  /* —— How it works —— */
  const how = document.querySelector('#how')
  if (how) {
    const topo = document.querySelector('.nw-topo')
    aliveWhileInView(topo, 'nx-diagram-alive', 'top 75%', 'bottom 18%')
    dashLines('.nw-topo-link')

    const topoTl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.nw-topo',
        start: 'top 82%',
        end: 'top 30%',
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    })
    topoTl
      .fromTo('.nw-topo-hub', { opacity: 0, scale: 0.68 }, { opacity: 1, scale: 1.08, duration: 0.55 }, 0)
      .to('.nw-topo-hub', { scale: 1, duration: 0.25 }, 0.55)
      .fromTo(
        '.nw-topo-link',
        { strokeDashoffset: (i, el) => el.getTotalLength?.() || 40 },
        { strokeDashoffset: 0, stagger: 0.07, duration: 0.75 },
        0.12,
      )
      .fromTo(
        '.nw-topo-panel',
        { opacity: 0, y: 22, scale: 0.96, xPercent: -50, yPercent: -50 },
        { opacity: 1, y: 0, scale: 1, xPercent: -50, yPercent: -50, stagger: 0.08, duration: 0.5 },
        0.35,
      )

    scrub('.how-flow', { y: 28, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1 }, '.how-flows', 'top 92%', 'top 50%', 0.7)
    scrub('.how-intro', { y: 26, opacity: 0 }, { y: 0, opacity: 1 }, how, 'top 90%', 'top 58%', 0.65)
  }

  /* —— Experience —— */
  const experience = document.querySelector('#experience')
  if (experience) {
    const stage = document.querySelector('.exp-endpoint-stage')
    aliveWhileInView(stage, 'nx-float-alive', 'top 70%', 'bottom 15%')
    scrub('.exp-desktop', { x: -40, opacity: 0, rotateY: 6 }, { x: 0, opacity: 1, rotateY: 0 }, '.experience-collage', 'top 90%', 'top 40%', 0.8)
    scrub('.exp-security', { x: 40, opacity: 0, rotateY: -6 }, { x: 0, opacity: 1, rotateY: 0 }, '.experience-collage', 'top 88%', 'top 38%', 0.8)
    scrub('.exp-floater', { y: 22, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, stagger: 0.09 }, '.exp-endpoint-stage', 'top 84%', 'top 40%', 0.75)
    scrub('.exp-lead-card', { scale: 0.92, opacity: 0, y: 16 }, { scale: 1, opacity: 1, y: 0, stagger: 0.08 }, '.exp-security', 'top 88%', 'top 45%', 0.75)
  }

  /* —— Numbers: play once, then stick —— */
  const numbers = document.querySelector('#numbers')
  if (numbers) {
    scrub('.numbers-beam-a', { x: -40, opacity: 0.2 }, { x: 0, opacity: 0.5 }, numbers, 'top bottom', 'bottom top', 0.5)
    scrub('.numbers-beam-b', { x: 40, opacity: 0.15 }, { x: 0, opacity: 0.35 }, numbers, 'top bottom', 'bottom top', 0.5)
    scrub('.numbers-beam-c', { y: 30, opacity: 0.1 }, { y: 0, opacity: 0.3 }, numbers, 'top bottom', 'bottom top', 0.45)

    gsap.fromTo(
      '#numbers .numbers-row',
      { x: -24, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.numbers-editorial',
          start: 'top 88%',
          once: true,
        },
      },
    )
    gsap.fromTo(
      '#numbers .numbers-rule',
      { scaleX: 0 },
      {
        scaleX: 1,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power2.out',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: '.numbers-editorial',
          start: 'top 88%',
          once: true,
        },
      },
    )

    document.querySelectorAll('#numbers [data-count]').forEach((el) => {
      const target = Number(el.getAttribute('data-count')) || 0
      const obj = { val: 0 }
      el.textContent = '0'
      gsap.to(obj, {
        val: target,
        duration: 1.25,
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
  }

  /* —— Final CTA —— */
  const cta = document.querySelector('#cta')
  if (cta) {
    aliveWhileInView(cta, 'nx-cta-alive', 'top 85%', 'bottom 10%')
    scrub('.final-cta-spotlight', { opacity: 0.12, scale: 0.82 }, { opacity: 1, scale: 1 }, cta, 'top 92%', 'top 38%', 0.85)
    scrub('.final-cta-rings span', { scale: 0.88, opacity: 0.1 }, { scale: 1, opacity: 0.45, stagger: 0.08 }, cta, 'top 90%', 'top 42%', 0.8)
    scrub('.final-cta-inner > *', { y: 28, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.09 }, cta, 'top 88%', 'top 42%', 0.8)
  }

  /* —— Site-wide living-network language —— */
  ;['#ribbon', '#capabilities', '#how', '#experience', '#cta'].forEach((sel) => {
    aliveWhileInView(document.querySelector(sel), 'nx-section-alive', 'top 88%', 'bottom 12%')
  })
  animateLinePackets('.endpoint-link:not(.endpoint-link-offline)', '.endpoint-links .nx-packet')
}

function bindHeroPointerParallax() {
  const hero = document.querySelector('.hero')
  if (!hero) return () => {}

  const net = hero.querySelector('.hero-net')
  const orbit = hero.querySelector('.hero-orbit')
  // Horizontal only — vertical is owned by scroll parallax (yPercent)
  const moveNet = net ? gsap.quickTo(net, 'x', { duration: 0.75, ease: 'power3.out' }) : null
  const moveOrbit = orbit ? gsap.quickTo(orbit, 'x', { duration: 0.95, ease: 'power3.out' }) : null

  const onPointer = (e) => {
    const r = hero.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 32
    moveNet?.(x)
    moveOrbit?.(x * 0.4)
  }
  const onLeave = () => {
    moveNet?.(0)
    moveOrbit?.(0)
  }

  hero.addEventListener('pointermove', onPointer)
  hero.addEventListener('pointerleave', onLeave)
  return () => {
    hero.removeEventListener('pointermove', onPointer)
    hero.removeEventListener('pointerleave', onLeave)
  }
}

export function useScrollExperience() {
  useEffect(() => {
    if (prefersReducedMotion()) {
      revealAll()
      return undefined
    }

    const cleanups = []
    const ctx = gsap.context(() => {
      initScrollExperience()
    })
    cleanups.push(bindHeroPointerParallax())
    cleanups.push(bindStageParallax('.endpoint-canvas', 12))
    cleanups.push(bindStageParallax('.nw-topo', 10))
    cleanups.push(bindStageParallax('.ribbon-float-main', 8))
    cleanups.push(bindStageParallax('.experience-collage', 9))

    const refresh = () => ScrollTrigger.refresh()
    const t1 = window.setTimeout(refresh, 350)
    const t2 = window.setTimeout(refresh, 1100)
    window.addEventListener('load', refresh)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.removeEventListener('load', refresh)
      cleanups.forEach((fn) => fn?.())
      ctx.revert()
    }
  }, [])
}
