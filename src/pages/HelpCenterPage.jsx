import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/page/PageShell'
import PageCTA from '../components/page/PageCTA'
import { helpTopics } from '../content/product'

export default function HelpCenterPage() {
  return (
    <PageShell
      eyebrow="Help Center"
      title="Find the right"
      accent="topic"
      description="Product guides on this site point to NetworkWise capabilities already shown in the product experience."
      crumbs={[{ label: 'Learn' }, { label: 'Help Center' }]}
    >
      <section className="subpage-callout reveal">
        <h2>Documentation status</h2>
        <p>
          A dedicated documentation library is not published on this site yet. Use the topics below for
          accurate product explanations drawn from the NetworkWise experience. Support contact details and
          external docs are not listed here because they are not available in this project.
        </p>
      </section>

      <section className="subpage-topics reveal">
        {helpTopics.map((topic) => (
          <Link key={topic.title} to={topic.to} className="subpage-topic">
            <h2>{topic.title}</h2>
            <p>{topic.text}</p>
            <span className="text-link">
              Open <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </section>

      <PageCTA
        title="Still mapping your path?"
        text="Pick your path — administrator, Windows PC, iPhone, or Android."
        primary={{ label: 'Get started', to: '/get-started' }}
        secondary={{ label: 'How it works', to: '/how-it-works' }}
      />
    </PageShell>
  )
}
