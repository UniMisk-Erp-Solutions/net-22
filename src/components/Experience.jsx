import EndpointShieldDiagram from './dashboards/EndpointShieldDiagram'
import SecurityRadarDiagram from './dashboards/SecurityRadarDiagram'

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-aura" aria-hidden="true" />

      <div className="experience-collage reveal">
        <header className="experience-intro">
          <div className="experience-intro-copy">
            <span className="label">Experience</span>
            <h2 className="experience-heading">
              Interfaces that live
              <em>in the same system</em>
            </h2>
          </div>
          <p className="experience-aside">
            Endpoint stays protected while the rest of the stack stays in view.
          </p>
        </header>

        <div className="experience-board">
          <div className="exp-layer exp-desktop">
            <EndpointShieldDiagram />
          </div>
          <div className="exp-layer exp-security">
            <SecurityRadarDiagram />
          </div>
        </div>

        <div className="exp-diagram-meta">
          <span>Version 1.10.15</span>
          <span>Last check-in: just now</span>
          <span>Site Gateway: off</span>
        </div>
      </div>
    </section>
  )
}
