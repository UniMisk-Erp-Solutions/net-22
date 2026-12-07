import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import FleetTable from '../components/dashboards/FleetTable'
import EndpointDiagram from '../components/dashboards/EndpointDiagram'
import WindowsEndpointMock from '../components/devices/WindowsEndpointMock'
import UpdatesPanel from '../components/dashboards/UpdatesPanel'
import useEndpointManagementMotion from '../hooks/useEndpointManagementMotion'
import {
  endpointHero,
  fleetSection,
  deviceDetail,
  heartbeatSection,
  updatesSection,
  behaviorSection,
  endpointCta,
} from '../content/endpointManagement'

export default function EndpointManagementPage() {
  useEndpointManagementMotion()
  const [openBehavior, setOpenBehavior] = useState(behaviorSection.items[0].id)

  return (
    <PageShell
      eyebrow={endpointHero.eyebrow}
      title={endpointHero.title}
      accent={endpointHero.accent}
      description={endpointHero.description}
      crumbs={[{ label: 'Product', to: '/features' }, { label: 'Endpoint management' }]}
      documentTitle="Endpoint management"
      actions={
        <>
          <Link to={endpointHero.primary.to} className="btn btn-primary">
            {endpointHero.primary.label} <ArrowRight size={16} />
          </Link>
          <Link to={endpointHero.secondary.to} className="btn btn-secondary">
            {endpointHero.secondary.label}
          </Link>
        </>
      }
    >
      <div className="em-page">
        <section className="em-hero-fleet reveal">
          <FleetTable />
        </section>

        <section className="em-section em-fleet reveal">
          <div className="em-section-copy">
            <span className="label">{fleetSection.eyebrow}</span>
            <h2>{fleetSection.title}</h2>
            <p>{fleetSection.description}</p>
          </div>
          <div className="em-fleet-visual">
            <FleetTable interactive caption={fleetSection.note} />
          </div>
        </section>

        <section className="em-section em-heartbeat reveal">
          <div className="em-section-copy em-section-copy-narrow">
            <span className="label">{heartbeatSection.eyebrow}</span>
            <h2>{heartbeatSection.title}</h2>
            <p>{heartbeatSection.description}</p>
          </div>
          <div className="em-heartbeat-visual">
            <EndpointDiagram />
          </div>
        </section>

        <section className="em-section em-device reveal">
          <div className="em-device-visual">
            <WindowsEndpointMock caption={deviceDetail.caption} />
          </div>
          <div className="em-section-copy">
            <span className="label">{deviceDetail.eyebrow}</span>
            <h2>{deviceDetail.title}</h2>
            <ul className="em-device-panels">
              {deviceDetail.panels.map((panel) => (
                <li key={panel.title}>
                  <strong>{panel.title}</strong>
                  <p>{panel.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="em-section em-updates reveal">
          <div className="em-section-copy">
            <span className="label">{updatesSection.eyebrow}</span>
            <h2>{updatesSection.title}</h2>
            <p>{updatesSection.description}</p>
          </div>
          <div className="em-updates-visual">
            <UpdatesPanel />
          </div>
        </section>

        <section className="em-section em-behavior reveal">
          <div className="em-section-copy em-section-copy-narrow">
            <span className="label">{behaviorSection.eyebrow}</span>
            <h2>{behaviorSection.title}</h2>
          </div>
          <div className="em-behavior-list">
            {behaviorSection.items.map((item) => {
              const open = openBehavior === item.id
              return (
                <article key={item.id} className={`em-behavior-item ${open ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="em-behavior-trigger"
                    aria-expanded={open}
                    onClick={() => setOpenBehavior(open ? null : item.id)}
                  >
                    <span>{item.title}</span>
                    <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  {open ? (
                    <div className="em-behavior-panel">
                      <p>{item.text}</p>
                    </div>
                  ) : null}
                </article>
              )
            })}
          </div>
        </section>

        <PageCTA
          title={endpointCta.title}
          text={endpointCta.text}
          primary={endpointCta.primary}
          secondary={endpointCta.secondary}
        />
      </div>
    </PageShell>
  )
}
