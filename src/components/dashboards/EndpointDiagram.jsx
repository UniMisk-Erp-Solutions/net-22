import { Activity, Cpu, MapPin, Monitor } from 'lucide-react'

const devices = [
  { id: 'reception', name: 'RECEPTION-DESK', site: 'Ahmedabad', status: 'online', x: 28, y: 20, side: 'left' },
  { id: 'accounts', name: 'ACCOUNTS-PC-01', site: 'Ahmedabad', status: 'online', x: 72, y: 18, side: 'right' },
  { id: 'warehouse', name: 'WAREHOUSE-KIOSK', site: 'Surat', status: 'attention', x: 78, y: 56, side: 'right' },
  { id: 'design', name: 'DESIGN-STUDIO-07', site: 'Ahmedabad', status: 'online', x: 66, y: 82, side: 'right' },
  { id: 'sales', name: 'SALES-LAPTOP-14', site: 'Remote', status: 'offline', x: 30, y: 80, side: 'left' },
  { id: 'hr', name: 'HR-LAPTOP-02', site: 'Ahmedabad', status: 'online', x: 24, y: 48, side: 'left' },
]

const signals = [
  { icon: Activity, label: 'Heartbeat', detail: 'Online / offline' },
  { icon: Cpu, label: 'Health', detail: 'Hardware, software, performance' },
  { icon: MapPin, label: 'Sites', detail: 'Groups across offices' },
]

export default function EndpointDiagram() {
  return (
    <div className="endpoint-diagram" aria-label="Endpoint monitoring diagram">
      <div className="endpoint-canvas">
        <div className="endpoint-glow" aria-hidden="true" />
        <div className="endpoint-rings" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <svg className="endpoint-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {devices.map((device) => (
            <line
              key={device.id}
              className={`endpoint-link endpoint-link-${device.status}`}
              x1="50"
              y1="50"
              x2={device.x}
              y2={device.y}
            />
          ))}
          {devices
            .filter((d) => d.status !== 'offline')
            .map((device, i) => (
              <circle
                key={`pkt-${device.id}`}
                className="nx-packet"
                r="1.15"
                data-packet-for={device.id}
                style={{ '--packet-delay': `${i * 0.45}s` }}
              />
            ))}
        </svg>

        <div className="endpoint-hub">
          <Monitor size={22} strokeWidth={1.6} />
          <strong>NetworkWise</strong>
          <span>124 managed devices</span>
        </div>

        {devices.map((device) => (
          <div
            key={device.id}
            className={`endpoint-node endpoint-node-${device.status} endpoint-node-${device.side}`}
            style={{ left: `${device.x}%`, top: `${device.y}%` }}
          >
            <span className="endpoint-node-dot" />
            <div className="endpoint-node-card">
              <strong>{device.name}</strong>
              <span>{device.site}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="endpoint-signals">
        {signals.map((signal) => (
          <div key={signal.label} className="endpoint-signal">
            <span className="endpoint-signal-icon">
              <signal.icon size={16} strokeWidth={1.75} />
            </span>
            <div>
              <strong>{signal.label}</strong>
              <p>{signal.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
