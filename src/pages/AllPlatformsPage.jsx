import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import WindowsEndpointMock from '../components/devices/WindowsEndpointMock'
import MobileSignInMock from '../components/devices/MobileSignInMock'
import { platformOverview } from '../content/product'

export default function AllPlatformsPage() {
  return (
    <PageShell
      eyebrow="Platforms"
      title="Same product,"
      accent="every screen"
      description="Windows endpoints, Admin Console, iPhone, and Android — interfaces that live in the same system."
      crumbs={[{ label: 'Platforms' }, { label: 'All platforms' }]}
    >
      <section className="subpage-platforms-stage reveal">
        <div className="platforms-desktop">
          <WindowsEndpointMock />
        </div>
        <div className="platforms-phone">
          <MobileSignInMock />
        </div>
      </section>

      <section className="subpage-topics reveal">
        {platformOverview.map((platform) => (
          <Link key={platform.title} to={platform.to} className="subpage-topic">
            <h2>{platform.title}</h2>
            <p>{platform.text}</p>
            <span className="text-link">
              Open <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </section>

      <PageCTA
        title="Interfaces that live in the same system"
        text="Endpoint stays protected while the rest of the stack stays in view."
        primary={{ label: 'Admin Console', to: '/admin-console' }}
        secondary={{ label: 'Features', to: '/features' }}
      />
    </PageShell>
  )
}
