import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import GatewayDiagram from '../components/dashboards/GatewayDiagram'
import NetworkTopology from '../components/NetworkTopology'
import UpdatesPanel from '../components/dashboards/UpdatesPanel'

export default function NetworkAndGatewaysPage() {
  return (
    <PageShell
      eyebrow="Network and gateways"
      title="Site Gateways that"
      accent="serve the office"
      description="A managed PC at each office enrolls nearby devices and serves trusted installers locally."
      crumbs={[{ label: 'Product', to: '/features' }, { label: 'Network and gateways' }]}
      actions={
        <Link to="/how-it-works" className="btn btn-primary">
          See how pieces connect <ArrowRight size={16} />
        </Link>
      }
    >
      <section className="subpage-split reveal">
        <div>
          <h2>Nearby enrollment and local installers</h2>
          <p>
            A new PC on the office network finds the gateway, shows a short code and waits. An
            administrator approves it in NetworkWise, and it becomes a managed device.
          </p>
          <ul className="feature-bullets">
            <li>Nearby enrollment</li>
            <li>Pairing-code fallback</li>
            <li>Local installer relay</li>
          </ul>
        </div>
        <div className="subpage-panel">
          <GatewayDiagram />
        </div>
      </section>

      <section className="subpage-block reveal">
        <div className="subpage-block-head">
          <h2>Installers through the network</h2>
          <p>
            NetworkWise API publishes verified releases. Site Gateway caches and serves them locally.
            Nearby devices install from the local network.
          </p>
        </div>
        <div className="subpage-topo">
          <NetworkTopology />
        </div>
      </section>

      <section className="subpage-split reveal">
        <div className="subpage-panel">
          <UpdatesPanel />
        </div>
        <div>
          <h2>Verified releases, clear rings</h2>
          <p>
            Roll releases through Test, Pilot and Stable. Installers are checked by size and SHA-256
            before an update counts as done.
          </p>
          <ul className="feature-bullets">
            <li>Hash-verified installers</li>
            <li>On-demand update checks</li>
            <li>Auto-rollback on failed health</li>
          </ul>
        </div>
      </section>

      <PageCTA />
    </PageShell>
  )
}
