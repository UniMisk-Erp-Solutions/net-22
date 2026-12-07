import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import WindowsEndpointMock from '../components/devices/WindowsEndpointMock'
import EndpointShieldDiagram from '../components/dashboards/EndpointShieldDiagram'

export default function WindowsPage() {
  return (
    <PageShell
      eyebrow="Platforms"
      title="Windows"
      accent="endpoint"
      description="This PC is protected — health, updates, network, and identity readiness on each managed Windows device."
      crumbs={[{ label: 'Platforms', to: '/all-platforms' }, { label: 'Windows' }]}
      actions={
        <Link to="/get-started" className="btn btn-primary">
          Setting up a PC <ArrowRight size={16} />
        </Link>
      }
    >
      <section className="subpage-split reveal">
        <div className="subpage-device-stage">
          <WindowsEndpointMock />
        </div>
        <div>
          <h2>Protected on the desktop</h2>
          <p>
            EXAMPLE-PC · Windows 11 · Ahmedabad office. Protection, updates, network, and identity stay
            visible on the endpoint while the console holds the wider fleet.
          </p>
          <ul className="feature-bullets">
            <li>Protection Healthy</li>
            <li>Updates Current</li>
            <li>Network Connected</li>
            <li>Identity Ready</li>
          </ul>
          <p className="subpage-note">Version 1.10.15 · Last check-in just now · Site Gateway: off</p>
        </div>
      </section>

      <section className="subpage-block reveal">
        <div className="subpage-block-head">
          <h2>Endpoint stays in the same system</h2>
          <p>Endpoint stays protected while the rest of the stack stays in view.</p>
        </div>
        <div className="subpage-visual-center">
          <EndpointShieldDiagram />
        </div>
      </section>

      <section className="subpage-callout reveal">
        <h2>Setting up this Windows PC</h2>
        <p>Run the installer your administrator gave you.</p>
        <Link to="/get-started" className="text-link">
          Get started <ArrowRight size={14} />
        </Link>
      </section>

      <PageCTA />
    </PageShell>
  )
}
