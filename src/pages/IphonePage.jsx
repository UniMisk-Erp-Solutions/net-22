import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import MobileSignInMock from '../components/devices/MobileSignInMock'
import SignInSteps from '../components/dashboards/SignInSteps'

export default function IphonePage() {
  return (
    <PageShell
      eyebrow="Platforms"
      title="iPhone"
      accent="experience"
      description="Approve a Windows sign-in from iPhone with Face ID, fingerprint, or passkey."
      crumbs={[{ label: 'Platforms', to: '/all-platforms' }, { label: 'iPhone' }]}
      actions={
        <Link to="/identity-and-windows-sign-in" className="btn btn-primary">
          Identity overview <ArrowRight size={16} />
        </Link>
      }
    >
      <section className="subpage-split reveal">
        <div>
          <h2>Approve from the phone</h2>
          <p>
            Windows sign-in creates a request for the person. NetworkWise routes it to their
            authenticators. On iPhone, approve with Face ID, fingerprint, or passkey — checked on the
            server.
          </p>
          <ul className="feature-bullets">
            <li>Face ID, fingerprint, or passkey</li>
            <li>Requests, activity, and account in the mobile app</li>
            <li>Full approval audit in NetworkWise</li>
          </ul>
        </div>
        <div className="subpage-phone-wrap">
          <MobileSignInMock caption="iPhone · Mobile app" platformLabel="iPhone" />
        </div>
      </section>

      <section className="subpage-block reveal">
        <div className="subpage-block-head">
          <h2>How approval connects</h2>
          <p>The PC asks. NetworkWise routes it. The person approves. Windows signs in.</p>
        </div>
        <SignInSteps compact />
      </section>

      <section className="subpage-callout reveal">
        <h2>Enrolling an iPhone</h2>
        <p>Open the link in Safari, add to Home Screen, register a passkey.</p>
        <p className="subpage-note">
          Enrollment links are provided by your organization. This site does not host a public App Store
          listing.
        </p>
        <Link to="/get-started" className="text-link">
          Get started <ArrowRight size={14} />
        </Link>
      </section>

      <PageCTA />
    </PageShell>
  )
}
