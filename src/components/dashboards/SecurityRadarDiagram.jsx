import { Activity, AlertTriangle, KeyRound, Layers, Usb } from 'lucide-react'

const activities = [
  {
    id: 'web',
    icon: Activity,
    title: 'Web Access',
    text: '14 requests monitored',
    time: '10:21',
  },
  {
    id: 'usb',
    icon: Usb,
    title: 'USB Control',
    text: 'Removable drive blocked',
    time: '09:58',
  },
  {
    id: 'identity',
    icon: KeyRound,
    title: 'Identity',
    text: 'Master Access recorded',
    time: '09:12',
  },
]

export default function SecurityRadarDiagram() {
  return (
    <div className="exp-diagram exp-security-diagram" aria-label="Security activity diagram">
      <article className="exp-threat-card exp-lead-card">
        <header className="exp-card-head">
          <span className="exp-card-icon exp-card-icon-warn">
            <AlertTriangle size={15} strokeWidth={1.8} />
          </span>
          <div>
            <strong>Threat Watch</strong>
            <p>Real-time threat monitoring.</p>
          </div>
        </header>

        <div className="exp-threat-body">
          <div className="exp-threat-stats">
            <div>
              <strong>3</strong>
              <span>Active alerts</span>
            </div>
            <div>
              <strong>12</strong>
              <span>Events today</span>
            </div>
          </div>

          <div className="exp-radar-mini" aria-hidden="true">
            <div className="exp-radar-rings">
              <span />
              <span />
              <span />
              <i className="exp-radar-sweep" />
            </div>
            <b className="exp-radar-dot exp-radar-dot-a" />
            <b className="exp-radar-dot exp-radar-dot-b" />
            <b className="exp-radar-dot exp-radar-dot-c" />
          </div>
        </div>
      </article>

      <article className="exp-activity-card exp-lead-card">
        <header className="exp-card-head">
          <span className="exp-card-icon">
            <Layers size={15} strokeWidth={1.8} />
          </span>
          <div>
            <strong>Security activity</strong>
            <p>Key actions across the endpoint.</p>
          </div>
        </header>

        <ul className="exp-activity-list">
          {activities.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                <span className="exp-activity-icon">
                  <Icon size={13} strokeWidth={1.8} />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
                <time>{item.time}</time>
              </li>
            )
          })}
        </ul>
      </article>
    </div>
  )
}
