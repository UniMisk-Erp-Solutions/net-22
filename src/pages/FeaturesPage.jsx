import { useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import AttentionDashboard from '../components/dashboards/AttentionDashboard'
import FleetTable from '../components/dashboards/FleetTable'
import SignInSteps from '../components/dashboards/SignInSteps'
import SecurityFeed from '../components/dashboards/SecurityFeed'
import UpdatesPanel from '../components/dashboards/UpdatesPanel'
import GatewayDiagram from '../components/dashboards/GatewayDiagram'
import useFeaturesPageMotion from '../hooks/useFeaturesPageMotion'
import {
  featuresHero,
  capabilityIntro,
  capabilityGroups,
  managedJobs,
  deviceManagement,
  identityProtection,
  endpointSecurity,
  networkOperations,
  softwareUpdates,
  visibilityReporting,
  releaseLegend,
} from '../content/featuresPage'

function StatusBadge({ status }) {
  if (!status) return null
  const testing = status === 'IN TESTING'
  return (
    <span className={`status-badge ${testing ? 'is-testing' : 'is-available'}`}>{status}</span>
  )
}

function JobCopy({ job, index }) {
  return (
    <div className="features-job-copy">
      <div className="features-job-meta">
        {job.eyebrow && job.eyebrow !== job.title ? <span className="label">{job.eyebrow}</span> : null}
        <StatusBadge status={job.status} />
      </div>
      {typeof index === 'number' ? (
        <div className="features-job-index" aria-hidden="true">
          {String(index).padStart(2, '0')}
        </div>
      ) : null}
      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <ul className="feature-bullets">
        {job.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {job.note ? <p className="subpage-note">{job.note}</p> : null}
      <Link to={job.to} className="text-link">
        {job.link} <ArrowRight size={14} />
      </Link>
    </div>
  )
}

export default function FeaturesPage() {
  useFeaturesPageMotion()

  useEffect(() => {
    document.documentElement.classList.add('features-page-active')
    return () => document.documentElement.classList.remove('features-page-active')
  }, [])

  return (
    <PageShell
      eyebrow={featuresHero.eyebrow}
      title={featuresHero.title}
      accent={featuresHero.accent}
      description={featuresHero.description}
      crumbs={[{ label: 'Features' }]}
      documentTitle="Features"
      actions={
        <>
          <a href="#capabilities-matrix" className="btn btn-primary">
            Explore NetworkWise <ArrowRight size={16} />
          </a>
          <Link to="/admin-console" className="btn btn-secondary">
            Open Admin Console
          </Link>
        </>
      }
    >
      <section className="features-overview reveal">
        <div className="features-overview-copy">
          <span className="label">Product overview</span>
          <h2>Start with what needs attention</h2>
          <p>
            Home opens on one sentence: whether everything is healthy, or what needs you. Every row has
            one action.
          </p>
        </div>
        <div className="features-overview-visual subpage-console">
          <AttentionDashboard />
        </div>
        <p className="subpage-disclaimer">
          Sample data for illustration, not a real organization. Switch areas in the console preview.
        </p>
      </section>

      <section className="features-matrix reveal" id="capabilities-matrix">
        <div className="features-matrix-head">
          <span className="label">{capabilityIntro.eyebrow}</span>
          <h2>{capabilityIntro.title}</h2>
          <p>{capabilityIntro.text}</p>
          <div className="features-legend">
            <span className="status-badge is-available">AVAILABLE</span>
            <span>{releaseLegend.available.replace('AVAILABLE — ', '')}</span>
            <span className="status-badge is-testing">IN TESTING</span>
            <span>{releaseLegend.testing.replace('IN TESTING — ', '')}</span>
          </div>
        </div>

        <div className="features-matrix-grid">
          {capabilityGroups.map((group) => (
            <article key={group.id} className="features-matrix-group">
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.title}>
                    <div className="features-matrix-row">
                      <strong>{item.title}</strong>
                      <StatusBadge status={item.status} />
                    </div>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="features-jobs-intro reveal">
        <span className="label">{managedJobs.eyebrow}</span>
        <h2>{managedJobs.title}</h2>
      </section>

      <section className="features-job features-job-wide reveal">
        <JobCopy job={deviceManagement} index={1} />
        <div className="features-job-visual">
          <FleetTable />
        </div>
      </section>

      <section className="features-job features-job-flow reveal">
        <JobCopy job={identityProtection} index={2} />
        <div className="features-job-visual">
          <SignInSteps compact />
        </div>
      </section>

      <section className="features-job features-job-split reveal">
        <div className="features-job-visual">
          <SecurityFeed />
        </div>
        <JobCopy job={endpointSecurity} index={3} />
      </section>

      <section className="features-job features-job-network reveal">
        <JobCopy job={networkOperations} index={4} />
        <div className="features-job-visual">
          <GatewayDiagram />
        </div>
      </section>

      <section className="features-job features-job-updates reveal">
        <div className="features-job-visual">
          <UpdatesPanel />
        </div>
        <JobCopy job={softwareUpdates} index={5} />
      </section>

      <section className="features-job features-job-visibility reveal">
        <JobCopy job={visibilityReporting} index={6} />
        <div className="features-visibility-panel">
          {visibilityReporting.items.map((item) => (
            <article key={item.title}>
              <StatusBadge status={item.status} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <PageCTA
        title="See your environment in one place"
        text="Sign in to the Admin Console, or follow the setup path for your role."
        primary={{ label: 'Get started', to: '/get-started' }}
        secondary={{ label: 'Open Admin Console', to: '/admin-console' }}
      />
    </PageShell>
  )
}
