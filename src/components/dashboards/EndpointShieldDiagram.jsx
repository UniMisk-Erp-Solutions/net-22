import { ChevronRight, Fingerprint, Monitor, Network, RefreshCw, Shield } from 'lucide-react'

const layers = [
  { id: 'protection', label: 'Protection', value: 'Healthy', icon: Shield },
  { id: 'updates', label: 'Updates', value: 'Current', icon: RefreshCw },
  { id: 'network', label: 'Network', value: 'Connected', icon: Network },
  { id: 'identity', label: 'Identity', value: 'Ready', icon: Fingerprint },
]

export default function EndpointShieldDiagram() {
  return (
    <div className="exp-diagram exp-endpoint-diagram" aria-label="Windows endpoint protection diagram">
      <div className="exp-endpoint-stage">
        <div className="exp-endpoint-beam" aria-hidden="true" />
        <div className="exp-endpoint-haze" aria-hidden="true" />

        <header className="exp-endpoint-head">
          <span className="exp-endpoint-badge" aria-hidden="true">
            <Monitor size={14} strokeWidth={1.8} />
          </span>
          <strong>Windows endpoint</strong>
        </header>

        <div className="exp-endpoint-body">
          <div className="exp-endpoint-device">
            <div className="exp-device-bezel" aria-hidden="true">
              <div className="exp-device-screen">
                <div className="exp-device-shield">
                  <span />
                  <span />
                  <span />
                  <Shield size={36} strokeWidth={1.35} />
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
                  </div>
                  <ChevronRight size={14} strokeWidth={1.8} className="exp-floater-chevron" aria-hidden="true" />
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}
