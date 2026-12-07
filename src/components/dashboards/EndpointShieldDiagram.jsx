import { ChevronRight, Fingerprint, Monitor, Network, RefreshCw, Shield } from 'lucide-react'

const layers = [
  {
    id: 'protection',
    label: 'Protection',
    value: 'Healthy',
    detail: 'Policy applied · no open alerts',
    icon: Shield,
  },
  {
    id: 'updates',
    label: 'Updates',
    value: 'Current',
    detail: 'Version 1.10.15 · cache ready',
    icon: RefreshCw,
  },
  {
    id: 'network',
    label: 'Network',
    value: 'Connected',
    detail: 'Heartbeat online · site linked',
    icon: Network,
  },
  {
    id: 'identity',
    label: 'Identity',
    value: 'Ready',
    detail: 'Authenticator linked · Face ID',
    icon: Fingerprint,
  },
]

const telemetry = [
  { label: 'Heartbeat', value: 'Online' },
  { label: 'Last check-in', value: '2m ago' },
  { label: 'Needs attention', value: '0' },
]

export default function EndpointShieldDiagram() {
  return (
    <div className="exp-diagram exp-endpoint-diagram" aria-label="Windows endpoint protection diagram">
      <div className="exp-endpoint-stage">
        <div className="exp-endpoint-beam" aria-hidden="true" />
        <div className="exp-endpoint-haze" aria-hidden="true" />
        <div className="exp-endpoint-grid" aria-hidden="true" />

        <header className="exp-endpoint-head">
          <span className="exp-endpoint-badge" aria-hidden="true">
            <Monitor size={14} strokeWidth={1.8} />
          </span>
          <strong>Windows endpoint</strong>
          <span className="exp-endpoint-head-meta">EXAMPLE-PC</span>
        </header>

        <div className="exp-endpoint-body">
          <div className="exp-endpoint-device">
            <div className="exp-device-bezel" aria-hidden="true">
              <div className="exp-device-screen">
                <div className="exp-device-ui">
                  <div className="exp-device-ui-top">
                    <div className="exp-device-shield">
                      <span />
                      <span />
                      <span />
                      <Shield size={28} strokeWidth={1.35} />
                    </div>
                    <div className="exp-device-ui-copy">
                      <em>Protected</em>
                      <strong>EXAMPLE-PC</strong>
                    </div>
                  </div>

                  <ul className="exp-device-ui-rows">
                    <li>
                      <span>Protection</span>
                      <b>Healthy</b>
                    </li>
                    <li>
                      <span>Updates</span>
                      <b>Current</b>
                    </li>
                    <li>
                      <span>Identity</span>
                      <b>Ready</b>
                    </li>
                  </ul>

                  <div className="exp-device-ui-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
              <div className="exp-device-chin" />
            </div>
            <div className="exp-device-stand" aria-hidden="true" />
            <div className="exp-device-base" aria-hidden="true" />
            <div className="exp-device-pedestal" aria-hidden="true" />

            <div className="exp-device-id">
              <strong>EXAMPLE-PC</strong>
              <span className="exp-device-status">
                <i />
                Protected
              </span>
            </div>
          </div>

          <div className="exp-endpoint-side">
            <ul className="exp-endpoint-floaters">
              {layers.map((layer, i) => {
                const Icon = layer.icon
                return (
                  <li
                    key={layer.id}
                    className="exp-floater"
                    style={{ '--delay': `${i * 0.45}s` }}
                  >
                    <span className="exp-layer-icon">
                      <Icon size={14} strokeWidth={1.8} />
                    </span>
                    <div>
                      <strong>{layer.label}</strong>
                      <span>{layer.value}</span>
                      <em>{layer.detail}</em>
                    </div>
                    <ChevronRight size={14} strokeWidth={1.8} className="exp-floater-chevron" aria-hidden="true" />
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <footer className="exp-endpoint-telemetry">
          {telemetry.map((item) => (
            <div key={item.label} className="exp-endpoint-telem">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </footer>
      </div>
    </div>
  )
}
