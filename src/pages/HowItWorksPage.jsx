import { ArrowRight, Monitor, Globe2, Activity, Fingerprint, Server } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import NetworkTopology from '../components/NetworkTopology'
import { howFlows } from '../content/product'

const icons = {
  'Windows endpoint': Monitor,
  'NetworkWise API': Globe2,
  'Admin Console': Activity,
  'Windows sign-in screen': Monitor,
  'Mobile app': Fingerprint,
  'Site Gateway': Server,
  'Nearby devices': Monitor,
}

export default function HowItWorksPage() {
  return (
    <PageShell
      eyebrow="Learn"
      title="How the pieces"
      accent="connect"
      description="Windows endpoints, the NetworkWise API, Admin Console, mobile app, and Site Gateways work as one system."
      crumbs={[{ label: 'Learn', to: '/help-center' }, { label: 'How it works' }]}
      actions={
        <Link to="/features" className="btn btn-primary">
          Explore features <ArrowRight size={16} />
        </Link>
      }
    >
      <section className="subpage-block reveal">
        <div className="subpage-topo">
          <NetworkTopology />
        </div>
      </section>

      <section className="subpage-flows reveal">
        {howFlows.map((flow) => (
          <article key={flow.title} className="subpage-flow">
            <h2>{flow.title}</h2>
            <ol>
              {flow.items.map((item) => {
                const Icon = icons[item.title] || Activity
                return (
                  <li key={item.title}>
                    <Icon size={16} />
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.text}</span>
                    </div>
                  </li>
                )
              })}
            </ol>
          </article>
        ))}
      </section>

      <PageCTA
        title="See it in the product"
        text="Open the Admin Console and start with what needs attention."
      />
    </PageShell>
  )
}
