import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PageCTA({
  title = 'See your environment in one place',
  text = 'Open the Admin Console and start with what needs attention.',
  primary = { label: 'Explore Admin Console', to: '/admin-console' },
  secondary = { label: 'Get started', to: '/get-started' },
}) {
  return (
    <section className="subpage-cta reveal">
      <div className="subpage-cta-inner">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="subpage-actions">
          <Link to={primary.to} className="btn btn-primary">
            {primary.label} <ArrowRight size={16} />
          </Link>
          <Link to={secondary.to} className="btn btn-secondary">
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  )
}
