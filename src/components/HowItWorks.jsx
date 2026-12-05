import { Monitor, Globe2, Activity, Fingerprint, Server } from 'lucide-react'
import NetworkTopology from './NetworkTopology'

const flows = [
  {
    title: 'Devices to console',
    items: [
      { icon: Monitor, title: 'Windows endpoint', text: 'reports health, receives policy' },
      { icon: Globe2, title: 'NetworkWise API', text: 'stores state, applies permissions' },
      { icon: Activity, title: 'Admin Console', text: 'what you see and change' },
    ],
  },
  {
    title: 'Identity',
    items: [
      { icon: Monitor, title: 'Windows sign-in screen', text: 'creates a request' },
      { icon: Globe2, title: 'NetworkWise API', text: 'routes it to the person' },
      { icon: Fingerprint, title: 'Mobile app', text: 'approve with Face ID, fingerprint or passkey' },
    ],
  },
  {
    title: 'Installers',
    items: [
      { icon: Globe2, title: 'NetworkWise API', text: 'publishes verified releases' },
      { icon: Server, title: 'Site Gateway', text: 'caches and serves them locally' },
      { icon: Monitor, title: 'Nearby devices', text: 'install from the local network' },
    ],
  },
]

export default function HowItWorks() {
  return (
    <section className="how-section" id="how">
      <div className="how-intro reveal">
        <span className="label">How it works</span>
        <h2>How the pieces connect</h2>
        <p>
          Endpoints, identity, gateways and the Admin Console orbit one control plane — telemetry in,
          policy out, approvals when someone needs to decide.
        </p>
      </div>

      <div className="how-topo-wrap reveal reveal-delay-1">
        <NetworkTopology />
      </div>

      <div className="how-flows reveal reveal-delay-2">
        {flows.map((flow) => (
          <div key={flow.title} className="how-flow">
            <h3>{flow.title}</h3>
            <ol>
              {flow.items.map((item) => (
                <li key={item.title}>
                  <item.icon size={14} />
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}
