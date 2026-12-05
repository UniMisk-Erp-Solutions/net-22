import { ArrowRight } from 'lucide-react'
import FleetTable from './dashboards/FleetTable'
import SignInSteps from './dashboards/SignInSteps'
import SecurityFeed from './dashboards/SecurityFeed'
import UpdatesPanel from './dashboards/UpdatesPanel'
import GatewayDiagram from './dashboards/GatewayDiagram'

const features = [
  {
    id: 'endpoint',
    title: 'Endpoint monitoring',
    description: 'Every managed PC — health, version, last check-in — with the ones that need you first.',
    bullets: ['Heartbeat online / offline', 'Hardware, software, performance', 'Sites and groups'],
    link: 'Endpoint management',
    visual: 'fleet',
    layout: 'feature-wide',
  },
  {
    id: 'signin',
    title: 'Windows sign-in protection',
    description: 'Approve a Windows sign-in from iPhone or Android, then sign in with Hello or a password as usual.',
    bullets: ['Passkeys, push, QR and codes', 'Multiple authenticators per person', 'Full approval audit'],
    link: 'Identity and Windows sign-in',
    visual: 'steps',
    layout: 'feature-flow',
  },
  {
    id: 'threat',
    title: 'Threat Watch and Web Access',
    description: 'Review suspicious destinations and write allow, block or monitor rules — start in monitor mode.',
    bullets: ['A match is a lead, not a verdict', 'Monitor first, then enforce', 'USB and isolation controls'],
    link: 'Endpoint security',
    visual: 'security',
    layout: 'feature-split',
  },
  {
    id: 'updates',
    title: 'Software and updates',
    description: 'Roll releases through Test, Pilot and Stable. See who is current and what failed.',
    bullets: ['Hash-verified installers', 'On-demand update checks', 'Auto-rollback on failed health'],
    link: 'Updates and deployment',
    visual: 'updates',
    layout: 'feature-half',
  },
  {
    id: 'gateway',
    title: 'Site Gateways',
    description: 'A managed PC at each office enrolls nearby devices and serves trusted installers locally.',
    bullets: ['Nearby enrollment', 'Pairing-code fallback', 'Local installer relay'],
    link: 'Network and gateways',
    visual: 'gateway',
    layout: 'feature-half',
  },
]

function FeatureVisual({ type }) {
  if (type === 'fleet') return <FleetTable />
  if (type === 'steps') return <SignInSteps compact />
  if (type === 'security') return <SecurityFeed />
  if (type === 'updates') return <UpdatesPanel />
  if (type === 'gateway') return <GatewayDiagram />
  return null
}

export default function Features() {
  return (
    <section className="features-section" id="product">
      <div className="features-intro reveal">
        <span className="label">Product</span>
        <h2>
          Done in
          <em> one place</em>
        </h2>
      </div>

      <div className="features-editorial">
        {features.map((feature, index) => (
          <article key={feature.id} className={`feature-block ${feature.layout} reveal`}>
            <div className="feature-block-index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </div>
            <div className="feature-block-copy">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <ul className="feature-bullets">
                {feature.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <a href="#cta" className="text-link">
                {feature.link} <ArrowRight size={14} />
              </a>
            </div>
            <div className="feature-block-visual">
              <FeatureVisual type={feature.visual} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
