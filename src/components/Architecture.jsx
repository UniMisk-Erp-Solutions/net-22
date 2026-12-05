import { Monitor, Globe2, Activity, Fingerprint, Server, Smartphone } from 'lucide-react'

const columns = [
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
      { icon: Fingerprint, title: 'iPhone or Android', text: 'approve with Face ID, fingerprint or passkey' },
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

const nodes = [
  { id: 'endpoint', label: 'Windows endpoint', sub: 'Health · policy', icon: Monitor, x: 14, y: 28 },
  { id: 'api', label: 'NetworkWise API', sub: 'Control plane', icon: Globe2, x: 50, y: 50, hub: true },
  { id: 'console', label: 'Admin Console', sub: 'Operators', icon: Activity, x: 86, y: 28 },
  { id: 'phone', label: 'iPhone / Android', sub: 'Approvals', icon: Smartphone, x: 22, y: 78 },
  { id: 'gateway', label: 'Site Gateway', sub: 'Local installers', icon: Server, x: 78, y: 78 },
]

const links = [
  ['endpoint', 'api'],
  ['console', 'api'],
  ['phone', 'api'],
  ['gateway', 'api'],
]

export default function Architecture() {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

  return (
    <section className="architecture-section" id="architecture">
      <div className="arch-top reveal">
        <span className="label label-on-dark">Architecture</span>
        <h2>How the pieces connect</h2>
      </div>

      <div className="arch-stage reveal reveal-delay-1">
        <div className="arch-particles" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <svg className="arch-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {links.map(([from, to]) => {
            const a = byId[from]
            const b = byId[to]
            return (
              <line
                key={`${from}-${to}`}
                className={`arch-line arch-link-${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
              />
            )
          })}
        </svg>

        {nodes.map((node) => (
          <div
            key={node.id}
            className={`arch-orbit-node ${node.hub ? 'is-hub' : ''}`}
            data-node={node.id}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <span className="arch-orbit-icon">
              <node.icon size={16} />
            </span>
            <div>
              <strong>{node.label}</strong>
              <span>{node.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="arch-detail reveal reveal-delay-2">
        {columns.map((col) => (
          <div key={col.title} className="arch-detail-col">
            <h3>{col.title}</h3>
            <ol>
              {col.items.map((item) => (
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
