import { Fingerprint, Monitor, Network, RefreshCw, Shield } from 'lucide-react'

const layers = [
  { id: 'protection', label: 'Protection', value: 'Healthy', icon: Shield, spot: 'tl' },
  { id: 'updates', label: 'Updates', value: 'Current', icon: RefreshCw, spot: 'tr' },
  { id: 'network', label: 'Network', value: 'Connected', icon: Network, spot: 'bl' },
  { id: 'identity', label: 'Identity', value: 'Ready', icon: Fingerprint, spot: 'br' },
]

export default function EndpointShieldDiagram() {
  return (
    <div className="exp-diagram exp-endpoint-diagram" aria-label="Windows endpoint protection diagram">
      <div className="exp-endpoint-stage">
        <div className="exp-endpoint-beam" aria-hidden="true" />
        <div className="exp-endpoint-haze" aria-hidden="true" />

        <div className="exp-endpoint-copy">
          <p>Endpoint stays protected while the rest of the stack stays in view.</p>
        </div>

        <div className="exp-endpoint-device">
          <div className="exp-device-bezel" aria-hidden="true">
            <div className="exp-device-screen">
              <div className="exp-device-shield">
                <span />
                <span />
                <span />
                <Shield size={40} strokeWidth={1.35} />
              </div>
              <p className="exp-device-pulse-label">Protected</p>
            </div>
            <div className="exp-device-chin">
              <Monitor size={12} strokeWidth={1.8} />
            </div>
          </div>
          <div className="exp-device-stand" aria-hidden="true" />
          <div className="exp-device-base" aria-hidden="true" />

          <div className="exp-device-id">
            <strong>EXAMPLE-PC</strong>
            <span>Windows 11 · Ahmedabad office</span>
          </div>
        </div>

        <ul className="exp-endpoint-floaters">
          {layers.map((layer, i) => {
            const Icon = layer.icon
            return (
              <li
                key={layer.id}
                className={`exp-floater exp-floater-${layer.spot}`}
                style={{ '--delay': `${i * 0.45}s` }}
              >
                <span className="exp-layer-icon">
                  <Icon size={14} strokeWidth={1.8} />
                </span>
                <div>
                  <strong>{layer.label}</strong>
                  <span>{layer.value}</span>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="exp-endpoint-pill" aria-hidden="true">
          <Shield size={12} strokeWidth={2} />
        </div>
      </div>

      <div className="exp-diagram-meta">
        <span>Version 1.10.15</span>
        <span>Last check-in just now</span>
        <span>Site Gateway: off</span>
      </div>
    </div>
  )
}
