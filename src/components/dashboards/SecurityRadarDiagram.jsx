import { Activity, AlertTriangle, KeyRound, Shield, Usb } from 'lucide-react'

const leads = [
  {
    id: 'threat',
    tone: 'warn',
    icon: AlertTriangle,
    title: 'Threat Watch',
    text: 'EXAMPLE-PC matched a threat source',
    meta: '10:43 · lead to review',
    x: 18,
    y: 22,
  },
  {
    id: 'web',
    tone: 'mint',
    icon: Activity,
    title: 'Web Access',
    text: 'Rule "Streaming" monitored 14 requests',
    meta: '10:21 · monitor mode',
    x: 78,
    y: 28,
  },
  {
    id: 'usb',
    tone: 'danger',
    icon: Usb,
    title: 'USB control',
    text: 'Removable drive blocked on WAREHOUSE-KIOSK',
    meta: '09:58 · enforced',
    x: 22,
    y: 72,
  },
  {
    id: 'identity',
    tone: 'mint',
    icon: KeyRound,
    title: 'Identity',
    text: 'Master Access used for DESIGN-STUDIO-07',
    meta: '09:12 · recorded',
    x: 76,
    y: 70,
  },
]

export default function SecurityRadarDiagram() {
  return (
    <div className="exp-diagram exp-security-diagram" aria-label="Security activity diagram">
      <div className="exp-diagram-canvas">
        <div className="exp-diagram-glow exp-security-glow" aria-hidden="true" />
        <div className="exp-radar-rings" aria-hidden="true">
          <span />
          <span />
          <span />
          <i className="exp-radar-sweep" />
        </div>

        <svg className="exp-diagram-links" viewBox="0 0 100 100" aria-hidden="true">
          {leads.map((lead) => (
            <line
              key={lead.id}
              className={`exp-diagram-link exp-diagram-link-${lead.tone}`}
              x1="50"
              y1="50"
              x2={lead.x}
              y2={lead.y}
            />
          ))}
        </svg>

        <div className="exp-security-core">
          <Shield size={20} strokeWidth={1.6} />
          <strong>Security activity</strong>
          <span>Matches are leads — review, then act</span>
        </div>

        {leads.map((lead) => {
          const Icon = lead.icon
          return (
            <article
              key={lead.id}
              className={`exp-lead-card exp-lead-${lead.tone}`}
              style={{ left: `${lead.x}%`, top: `${lead.y}%` }}
            >
              <span className="exp-lead-icon">
                <Icon size={13} strokeWidth={1.8} />
              </span>
              <div>
                <strong>{lead.title}</strong>
                <p>{lead.text}</p>
                <span>{lead.meta}</span>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
