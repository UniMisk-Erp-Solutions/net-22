import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = [
  { label: 'Overview', href: '/#top', section: 'top' },
  { label: 'Product', href: '/#product', section: 'product' },
  { label: 'Capabilities', href: '/#capabilities', section: 'capabilities' },
  { label: 'How it works', href: '/#how', section: 'how' },
  { label: 'Platforms', href: '/#experience', section: 'experience' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia('(min-width: 901px)').matches) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const ids = ['top', 'ribbon', 'product', 'numbers', 'capabilities', 'how', 'experience', 'cta']
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!nodes.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          const id = visible[0].target.id
          if (id === 'ribbon') setActive('product')
          else if (id === 'numbers' || id === 'cta') setActive('experience')
          else setActive(id)
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.08, 0.2, 0.4] }
    )

    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav" aria-label="Primary">
        <Logo />
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={active === link.section ? 'is-active' : undefined}
                aria-current={active === link.section ? 'page' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="/#cta" className="nav-cta">
          Open Console
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open ? (
        <button type="button" className="mobile-nav-scrim" aria-label="Close menu" onClick={close} />
      ) : null}

      <div
        className={`mobile-nav ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal={open}
        aria-label="Menu"
        hidden={!open}
      >
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={active === link.section ? 'is-active' : undefined}
                onClick={close}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="/#cta" className="btn btn-primary" onClick={close}>
          Open Console
        </a>
      </div>
    </header>
  )
}
