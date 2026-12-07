import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import MobileSignInMock from '../components/devices/MobileSignInMock'
import SignInSteps from '../components/dashboards/SignInSteps'

export default function AndroidPage() {
  return (
    <PageShell
      eyebrow="Platforms"
      title="Android"
      accent="experience"
      description="Approve a Windows sign-in from Android with fingerprint or passkey."
      crumbs={[{ label: 'Platforms', to: '/all-platforms' }, { label: 'Android' }]}
      actions={
        <Link to="/identity-and-windows-sign-in" className="btn btn-primary">
          Identity overview <ArrowRight size={16} />
        </Link>
      }
    >
      <section className="subpage-split reveal">
        <div className="subpage-phone-wrap">
          <MobileSignInMock caption="Android · Mobile app" platformLabel="Android" />
        </div>
        <div>
          <h2>Same approval, on Android</h2>
          <p>
            Approve a Windows sign-in from Android, then sign in with Hello or a password as usual.
            Approvals are verified on the server with fingerprint or passkey.
          </p>
          <ul className="feature-bullets">
            <li>Fingerprint or passkey approval</li>
            <li>Requests, activity, and account in the mobile app</li>
            <li>Multiple authenticators per person</li>
          </ul>
        </div>
      </section>

      <section className="subpage-block reveal">
        <div className="subpage-block-head">
          <h2>Where Android fits</h2>
          <p>
            Windows sign-in screen creates a request. NetworkWise API routes it to the person. Mobile app
            approve with fingerprint or passkey.
          </p>
        </div>
        <SignInSteps compact />
      </section>

      <section className="subpage-callout reveal">
        <h2>Enrolling an Android phone</h2>
        <p>Install the app from your organization and open the enrollment link.</p>
        <p className="subpage-note">
          Distribution is organization-managed. This site does not provide a public Play Store link.
        </p>
        <Link to="/get-started" className="text-link">
          Get started <ArrowRight size={14} />
        </Link>
      </section>

      <PageCTA />
    </PageShell>
  )
}
