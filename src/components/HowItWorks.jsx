import { Monitor, Globe2, Activity, Fingerprint, Server, Smartphone } from 'lucide-react'

const nodes = [
  { id: 'endpoint', label: 'Windows endpoint', sub: 'Health · policy', icon: Monitor, x: 14, y: 28 },
  { id: 'api', label: 'NetworkWise API', sub: 'Control plane', icon: Globe2, x: 50, y: 50, hub: true },
  { id: 'console', label: 'Admin Console', sub: 'Operators', icon: Activity, x: 86, y: 28 },
  { id: 'phone', label: 'Mobile app', sub: 'Approvals', icon: Smartphone, x: 22, y: 78 },
  { id: 'gateway', label: 'Site Gateway', sub: 'Local installers', icon: Server, x: 78, y: 78 },
]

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
      <div className="how-stage reveal">
        <div className="how-particles" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
        </div>
        {nodes.map((node) => (
          <div
            key={node.id}
            className={`how-node ${node.hub ? 'is-hub' : ''}`}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <span className="how-node-icon">
              <node.icon size={16} />
            </span>
            <div>
              <strong>{node.label}</strong>
              <span>{node.sub}</span>
            </div>
          </div>
        ))}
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
