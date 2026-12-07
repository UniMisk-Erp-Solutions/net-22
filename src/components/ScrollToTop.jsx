import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return undefined
    }

    const id = hash.replace(/^#/, '')
    let tries = 0
    let frame = 0
    let timer = 0

    const scrollToId = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      if (tries < 20) {
        tries += 1
        timer = window.setTimeout(() => {
          frame = requestAnimationFrame(scrollToId)
        }, 50)
      }
    }

    frame = requestAnimationFrame(scrollToId)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [pathname, hash])

  return null
}
