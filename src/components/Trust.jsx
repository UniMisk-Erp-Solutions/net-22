import { Lock, Fingerprint, Cpu, Activity, RefreshCw, ShieldCheck } from 'lucide-react'

const cards = [
  {
    icon: Lock,
    title: 'Role-based permissions',
    text: 'Owners and administrators see only what their role allows. Organizations stay isolated.',
  },
  {
    icon: Fingerprint,
    title: 'Authenticator verification',
    text: 'Approvals are verified on the server with Face ID, fingerprint or passkey.',
  },
  {
    icon: Cpu,
    title: 'Device identity',
    text: 'Each device and Site Gateway has its own credential.',
  },
  {
    icon: Activity,
    title: 'Audit trail',
    text: 'Approvals, policy changes and administrator overrides are recorded.',
  },
  {
    icon: RefreshCw,
    title: 'Release integrity',
    text: 'Installers are checked by size and SHA-256 before an update counts as done.',
  },
  {
    icon: ShieldCheck,
    title: 'No Windows password stored',
    text: 'NetworkWise never collects, stores or replays a Windows password, PIN or biometric.',
  },
]

export default function Trust() {
  const primary = cards[0]
  const emphasis = cards[5]
  const supporting = cards.slice(1, 5)

  return (
    <section className="trust-section" id="trust">
      <div className="trust-intro reveal">
        <span className="label">Trust</span>
        <h2>Built on what it actually does</h2>
      </div>

      <div className="trust-bento reveal reveal-delay-1">
        <article className="trust-tile trust-primary">
          <div className="trust-icon">
            <primary.icon size={22} />
          </div>
          <h3>{primary.title}</h3>
          <p>{primary.text}</p>
        </article>

        {supporting.map((card, i) => (
          <article key={card.title} className={`trust-tile trust-support trust-s${i + 1}`}>
            <div className="trust-icon sm">
              <card.icon size={16} />
            </div>
            <div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          </article>
        ))}

        <article className="trust-tile trust-emphasis">
          <div className="trust-icon">
            <emphasis.icon size={20} />
          </div>
          <h3>{emphasis.title}</h3>
          <p>{emphasis.text}</p>
        </article>
      </div>
    </section>
  )
}
