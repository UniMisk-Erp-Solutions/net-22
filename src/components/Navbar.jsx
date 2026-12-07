import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = [
  { label: 'Overview', to: { pathname: '/', hash: 'top' }, section: 'top' },
  { label: 'Product', to: { pathname: '/', hash: 'product' }, section: 'product' },
  { label: 'Capabilities', to: { pathname: '/', hash: 'capabilities' }, section: 'capabilities' },
  { label: 'How it works', to: { pathname: '/', hash: 'how' }, section: 'how' },
  { label: 'Platforms', to: { pathname: '/', hash: 'experience' }, section: 'experience' },
]

const routeSection = {
  '/features': 'product',
  '/endpoint-management': 'product',
  '/endpoint-security': 'product',
  '/network-and-gateways': 'product',
  '/identity-and-windows-sign-in': 'product',
  '/admin-console': 'product',
  '/how-it-works': 'how',
  '/windows': 'experience',
  '/iphone': 'experience',
  '/android': 'experience',
  '/all-platforms': 'experience',
  '/get-started': 'experience',
  '/help-center': 'how',
}

export default function Navbar() {
  const { pathname } = useLocation()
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
    if (pathname !== '/') {
      setActive(routeSection[pathname] || '')
      return undefined
    }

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
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.08, 0.2, 0.4] },
    )

    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [pathname])

  const close = () => setOpen(false)

  return (
    <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav" aria-label="Primary">
        <Logo />
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                to={link.to}
                className={active === link.section ? 'is-active' : undefined}
                aria-current={active === link.section ? 'page' : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/admin-console" className="nav-cta">
          Open Console
        </Link>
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
              <Link
                to={link.to}
                className={active === link.section ? 'is-active' : undefined}
                onClick={close}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/admin-console" className="btn btn-primary" onClick={close}>
          Open Console
        </Link>
      </div>
    </header>
  )
}
