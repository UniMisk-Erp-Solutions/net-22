import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function PageShell({
  eyebrow,
  title,
  accent,
  description,
  crumbs = [],
  children,
  actions,
  documentTitle,
}) {
  useEffect(() => {
    const base = 'NetworkWise'
    const label = documentTitle || [title, accent].filter(Boolean).join(' ')
    document.title = label ? `${label} — ${base}` : base
  }, [documentTitle, title, accent])

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.subpage .reveal'))
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' },
    )

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.95) el.classList.add('visible')
      else observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="subpage">
      <header className="subpage-hero reveal">
        {crumbs.length ? (
          <nav className="subpage-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((crumb) => (
              <span key={crumb.label}>
                <span className="subpage-crumb-sep" aria-hidden="true">
                  /
                </span>
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </span>
            ))}
          </nav>
        ) : null}

        {eyebrow ? <span className="label">{eyebrow}</span> : null}
        <h1>
          {title}
          {accent ? <em> {accent}</em> : null}
        </h1>
        {description ? <p className="subpage-lead">{description}</p> : null}
        {actions ? <div className="subpage-actions">{actions}</div> : null}
      </header>
      {children}
    </div>
  )
}
