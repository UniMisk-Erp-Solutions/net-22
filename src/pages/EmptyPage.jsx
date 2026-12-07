import { Link } from 'react-router-dom'

export default function EmptyPage({ title }) {
  return (
    <section className="empty-page">
      <div className="empty-page-inner">
        <h1>{title}</h1>
        <p>page under development</p>
        <Link to="/" className="btn btn-secondary">
          Back
        </Link>
      </div>
    </section>
  )
}
