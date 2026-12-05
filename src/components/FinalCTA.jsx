import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="final-cta" id="cta">
      <div className="final-cta-spotlight" aria-hidden="true" />
      <div className="final-cta-rings" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="final-cta-inner reveal">
        <p className="hero-kicker">Get started</p>
        <h2>
          See your environment
          <br />
          <span className="hero-title-accent">in one place</span>
        </h2>
        <p>Open the Admin Console and start with what needs attention.</p>
        <div className="final-cta-actions">
          <a href="#ribbon" className="btn btn-primary">
            Explore NetworkWise <ArrowRight size={16} />
          </a>
          <a href="#ribbon" className="btn btn-secondary">
            Open Admin Console
          </a>
        </div>
      </div>
    </section>
  )
}
