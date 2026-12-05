import AttentionDashboard from './dashboards/AttentionDashboard'

export default function Showcase() {
  return (
    <section className="showcase-section" id="showcase">
      <div className="showcase-intro reveal">
        <span className="label">Product</span>
        <h2>
          Start with what
          <em> needs attention</em>
        </h2>
        <p>
          The NetworkWise Admin Console surfaces fleet health, identity, security, network and
          updates in one place — so operators act on the right signal first.
        </p>
      </div>

      <div className="showcase-stage reveal reveal-delay-1">
        <div className="showcase-glow" aria-hidden="true" />
        <div className="showcase-frame">
          <AttentionDashboard />
        </div>
        <p className="mock-caption showcase-caption">
          Example data for illustration, not a real organization.
        </p>
      </div>
    </section>
  )
}
