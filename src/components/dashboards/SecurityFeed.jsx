import { AlertTriangle, Activity, Usb, KeyRound } from 'lucide-react'

const events = [
  {
    icon: AlertTriangle,
    tone: 'warn',
    text: 'EXAMPLE-PC contacted a destination on a threat source',
    meta: 'Threat Watch · 10:43',
  },
  {
    icon: Activity,
    tone: 'info',
    text: 'Rule "Streaming" monitored 14 requests',
    meta: 'Web Access · 10:21',
  },
  {
    icon: Usb,
    tone: 'danger',
    text: 'Removable drive blocked on WAREHOUSE-KIOSK',
    meta: 'USB · 09:58',
  },
  {
    icon: KeyRound,
    tone: 'info',
    text: 'Master Access used for DESIGN-STUDIO-07',
    meta: 'Identity · 09:12',
  },
]

export default function SecurityFeed() {
  return (
    <div>
      <div className="mock-window security-mock">
        <div className="mock-chrome">
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-title">Security activity</span>
        </div>
        <div className="security-layout">
          <div className="security-feed">
            {events.map((e) => (
              <div key={e.text} className={`feed-item ${e.tone}`}>
                <div className="feed-icon">
                  <e.icon size={16} />
                </div>
                <div>
                  <p>{e.text}</p>
                  <span>{e.meta}</span>
                </div>
              </div>
            ))}
          </div>
          <aside className="investigate-panel">
            <p className="org-label">INVESTIGATE</p>
            <h4>EXAMPLE-PC contacted a destination on a threat source</h4>
            <p>
              A match means a destination was observed that appears on a threat source. It is a lead to review, not
              proof the PC is infected. Review the process and timeline then block or dismiss.
            </p>
            <div className="investigate-actions">
              <button className="btn btn-primary" type="button">
                Acknowledge
              </button>
              <button className="btn btn-secondary" type="button">
                Open device
              </button>
            </div>
          </aside>
        </div>
      </div>
      <p className="mock-caption">Example data for illustration, not a real organization.</p>
    </div>
  )
}
