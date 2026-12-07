import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import { startPaths } from '../content/product'

export default function GetStartedPage() {
  return (
    <PageShell
      eyebrow="Get started"
      title="Pick your"
      accent="path"
      description="Open the Admin Console and start with what needs attention — or follow the path that matches your role."
      crumbs={[{ label: 'Learn', to: '/help-center' }, { label: 'Get started' }]}
      actions={
        <Link to="/admin-console" className="btn btn-primary">
          Explore Admin Console <ArrowRight size={16} />
        </Link>
      }
    >
      <section className="subpage-paths reveal">
        {startPaths.map((path, index) => (
          <article key={path.title} className="subpage-path">
            <span className="subpage-index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h2>{path.title}</h2>
              <p>{path.text}</p>
              <Link to={path.to} className="text-link">
                Continue <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="subpage-callout reveal">
        <h2>What this site can show</h2>
        <p>
          This marketing site demonstrates NetworkWise with example data. It does not provide a live
          sign-in, installer download, or public store listing. Use the Admin Console preview and product
          pages to understand the experience, then follow the setup your organization provides.
        </p>
      </section>

      <PageCTA
        title="See your environment in one place"
        text="Explore the Admin Console preview on this site."
        primary={{ label: 'Admin Console', to: '/admin-console' }}
        secondary={{ label: 'Help Center', to: '/help-center' }}
      />
    </PageShell>
  )
}
