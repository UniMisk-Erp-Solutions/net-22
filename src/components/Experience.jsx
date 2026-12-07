import EndpointShieldDiagram from './dashboards/EndpointShieldDiagram'
import SecurityRadarDiagram from './dashboards/SecurityRadarDiagram'

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-aura" aria-hidden="true" />

      <div className="experience-collage reveal">
        <div className="experience-intro">
          <span className="label">Experience</span>
          <h2 className="experience-heading">
            Interfaces that live
            <em>in the same system</em>
          </h2>
        </div>

        <div className="exp-layer exp-desktop">
          <EndpointShieldDiagram />
          <span className="exp-caption">Windows endpoint</span>
        </div>

        <div className="exp-layer exp-security">
          <SecurityRadarDiagram />
          <span className="exp-caption">Security activity</span>
        </div>
      </div>
    </section>
  )
}
