import { ArrowRight } from 'lucide-react'
import EndpointDiagram from './dashboards/EndpointDiagram'
import SignInSteps from './dashboards/SignInSteps'
import UpdatesPanel from './dashboards/UpdatesPanel'
import GatewayDiagram from './dashboards/GatewayDiagram'

const capabilities = [
  {
    id: 'endpoint',
    title: 'Endpoint monitoring',
    text: 'Every managed PC — health, version, last check-in — with the ones that need you first.',
    points: ['Heartbeat online / offline', 'Hardware, software, performance', 'Sites and groups'],
    visual: 'endpoint',
    layout: 'cap-wide',
  },
  {
    id: 'signin',
    visual: 'steps',
    layout: 'cap-visual-only',
  },
  {
    id: 'updates',
    visual: 'updates',
    layout: 'cap-half',
  },
  {
    id: 'gateway',
    visual: 'gateway',
    layout: 'cap-half',
  },
]

function Visual({ type }) {
  if (type === 'endpoint') return <EndpointDiagram />
  if (type === 'steps') return <SignInSteps />
  if (type === 'updates') return <UpdatesPanel />
  if (type === 'gateway') return <GatewayDiagram />
  return null
}

export default function Capabilities() {
  return (
    <section className="capabilities-section" id="capabilities">
      <div className="capabilities-intro reveal">
        <span className="label">Capabilities</span>
        <h2>
          What NetworkWise
          <em> actually does</em>
        </h2>
      </div>

      <div className="capabilities-stack">
        {capabilities.map((cap) => (
          <article key={cap.id} className={`cap-block ${cap.layout} reveal`}>
            {cap.title ? (
              <div className="cap-copy">
                <div className="cap-copy-main">
                  <h3>{cap.title}</h3>
                  <p>{cap.text}</p>
                  <ul>
                    {cap.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <a href="#cta" className="text-link">
                    {cap.link || 'Learn more'} <ArrowRight size={14} />
                  </a>
                </div>
                {cap.id === 'endpoint' ? (
                  <div className="cap-ambient" aria-hidden="true">
                    <div className="cap-ambient-radar">
                      <span />
                      <span />
                      <span />
                      <i />
                    </div>
                    <div className="cap-ambient-pulse">
                      <svg viewBox="0 0 240 48" preserveAspectRatio="none">
                        <path d="M0 24 H48 L58 24 L68 8 L78 40 L88 24 H140 L150 24 L160 14 L170 34 L180 24 H240" />
                      </svg>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
            {cap.visual ? (
              <div className="cap-visual">
                <Visual type={cap.visual} />
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}