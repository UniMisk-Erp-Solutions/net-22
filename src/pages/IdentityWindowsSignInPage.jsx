import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import SignInSteps from '../components/dashboards/SignInSteps'
import MobileSignInMock from '../components/devices/MobileSignInMock'
import { trustPoints } from '../content/product'

const identityTrust = trustPoints.filter((point) =>
  ['Authenticator verification', 'Audit trail', 'No Windows password stored'].includes(point.title),
)

export default function IdentityWindowsSignInPage() {
  return (
    <PageShell
      eyebrow="Identity"
      title="Windows sign-in"
      accent="protection"
      description="Approve a Windows sign-in from iPhone or Android, then sign in with Hello or a password as usual."
      crumbs={[{ label: 'Product', to: '/features' }, { label: 'Identity and Windows sign-in' }]}
      actions={
        <>
          <Link to="/iphone" className="btn btn-primary">
            iPhone experience <ArrowRight size={16} />
          </Link>
          <Link to="/android" className="btn btn-secondary">
            Android experience
          </Link>
        </>
      }
    >
      <section className="subpage-block reveal">
        <div className="subpage-block-head">
          <h2>From the PC to the phone and back</h2>
          <p>Passkeys, push, QR and codes. Multiple authenticators per person. Full approval audit.</p>
        </div>
        <SignInSteps />
      </section>

      <section className="subpage-split reveal">
        <div>
          <h2>Approve on the mobile app</h2>
          <p>
            Windows sign-in creates a request. NetworkWise routes it to the person. They approve with
            Face ID, fingerprint, or passkey — checked on the server.
          </p>
          <ul className="feature-bullets">
            <li>Passkeys, push, QR and codes</li>
            <li>Multiple authenticators per person</li>
            <li>Full approval audit</li>
          </ul>
        </div>
        <div className="subpage-phone-wrap">
          <MobileSignInMock caption="Mobile app" />
        </div>
      </section>

      <section className="subpage-points reveal">
        {identityTrust.map((point) => (
          <article key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.text}</p>
          </article>
        ))}
      </section>

      <PageCTA
        title="See identity in the console"
        text="Open the Admin Console and start with what needs attention."
      />
    </PageShell>
  )
}
