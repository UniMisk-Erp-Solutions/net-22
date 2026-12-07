import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import FleetTable from './dashboards/FleetTable'
import SignInSteps from './dashboards/SignInSteps'
import SecurityFeed from './dashboards/SecurityFeed'
import UpdatesPanel from './dashboards/UpdatesPanel'
import GatewayDiagram from './dashboards/GatewayDiagram'
import { featureCards } from '../content/product'

const features = featureCards.map((feature) => ({
  ...feature,
  visual:
    feature.id === 'endpoint'
      ? 'fleet'
      : feature.id === 'signin'
        ? 'steps'
        : feature.id === 'threat'
          ? 'security'
          : feature.id === 'updates'
            ? 'updates'
            : 'gateway',
  layout:
    feature.id === 'endpoint'
      ? 'feature-wide'
      : feature.id === 'signin'
        ? 'feature-flow'
        : feature.id === 'threat'
          ? 'feature-split'
          : 'feature-half',
}))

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
              <Link to={feature.to} className="text-link">
                {feature.link} <ArrowRight size={14} />
              </Link>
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
