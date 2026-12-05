import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'))

    const reveal = (el) => el.classList.add('visible')

    if (!('IntersectionObserver' in window)) {
      elements.forEach(reveal)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -6% 0px' }
    )

    // Reveal anything already in (or near) the first viewport immediately
    requestAnimationFrame(() => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const inView = rect.top < window.innerHeight * 0.98 && rect.bottom > -40
        if (inView) {
          reveal(el)
        } else {
          observer.observe(el)
        }
      })
    })

    return () => observer.disconnect()
  }, [])
}
