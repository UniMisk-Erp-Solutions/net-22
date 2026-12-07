import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import SecurityFeed from '../components/dashboards/SecurityFeed'
import SecurityRadarDiagram from '../components/dashboards/SecurityRadarDiagram'

export default function EndpointSecurityPage() {
  return (
    <PageShell
      eyebrow="Endpoint security"
      title="Threat Watch and"
      accent="Web Access"
      description="Review suspicious destinations and write allow, block or monitor rules — start in monitor mode."
      crumbs={[{ label: 'Product', to: '/features' }, { label: 'Endpoint security' }]}
      actions={
        <Link to="/admin-console" className="btn btn-primary">
          Open security view <ArrowRight size={16} />
        </Link>
      }
    >
      <section className="subpage-points reveal">
        <article>
          <h3>A match is a lead, not a verdict</h3>
          <p>
            A match means a destination was observed that appears on a threat source. It is a lead to
            review, not proof the PC is infected.
          </p>
        </article>
        <article>
          <h3>Monitor first, then enforce</h3>
          <p>Start in monitor mode. Write allow, block, or monitor rules when you are ready.</p>
        </article>
        <article>
          <h3>USB and isolation controls</h3>
          <p>Review USB activity and isolation controls alongside web destinations.</p>
        </article>
      </section>

      <section className="subpage-split reveal">
        <div className="subpage-panel">
          <SecurityFeed />
        </div>
        <div>
          <h2>Security activity stays in view</h2>
          <p>
            Threat Watch, Web Access, USB Control, and identity events surface together so operators can
            investigate without leaving the console.
          </p>
          <ul className="feature-bullets">
            <li>A match is a lead, not a verdict</li>
            <li>Monitor first, then enforce</li>
            <li>USB and isolation controls</li>
          </ul>
        </div>
      </section>

      <section className="subpage-block reveal">
        <div className="subpage-block-head">
          <h2>Endpoint stays protected</h2>
          <p>Endpoint stays protected while the rest of the stack stays in view.</p>
        </div>
        <div className="subpage-visual-center">
          <SecurityRadarDiagram />
        </div>
      </section>

      <PageCTA />
    </PageShell>
  )
}
