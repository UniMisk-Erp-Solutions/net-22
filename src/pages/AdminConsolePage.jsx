import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import AttentionDashboard from '../components/dashboards/AttentionDashboard'

export default function AdminConsolePage() {
  return (
    <PageShell
      eyebrow="Admin Console"
      title="The console that"
      accent="holds it together"
      description="Fleet, identity, security, network and updates — one Admin Console operators can trust."
      crumbs={[{ label: 'Platforms', to: '/all-platforms' }, { label: 'Admin Console' }]}
      actions={
        <Link to={{ pathname: '/', hash: 'ribbon' }} className="btn btn-primary">
          See it on the homepage <ArrowRight size={16} />
        </Link>
      }
    >
      <section className="subpage-block reveal">
        <div className="subpage-block-head">
          <h2>Start with what needs attention</h2>
          <p>
            The NetworkWise Admin Console surfaces fleet health, identity, security, network and updates
            in one place — so operators act on the right signal first.
          </p>
        </div>
        <div className="subpage-console">
          <AttentionDashboard />
        </div>
        <p className="subpage-disclaimer">
          Example data for illustration, not a real organization. This page shows the in-site console
          experience — there is no separate live console URL on this marketing site.
        </p>
      </section>

      <section className="subpage-points reveal">
        <article>
          <h3>Fleet</h3>
          <p>Every managed PC — health, version, last check-in — with the ones that need you first.</p>
        </article>
        <article>
          <h3>Identity</h3>
          <p>Approve Windows sign-ins and review authenticator coverage across people.</p>
        </article>
        <article>
          <h3>Security</h3>
          <p>Threat Watch, Web Access, and related controls start in monitor mode.</p>
        </article>
        <article>
          <h3>Network</h3>
          <p>Site Gateways enroll nearby devices and serve trusted installers locally.</p>
        </article>
        <article>
          <h3>Updates</h3>
          <p>Roll releases through Test, Pilot and Stable. See who is current and what failed.</p>
        </article>
      </section>

      <PageCTA
        primary={{ label: 'Get started', to: '/get-started' }}
        secondary={{ label: 'All features', to: '/features' }}
      />
    </PageShell>
  )
}
