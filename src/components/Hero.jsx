import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-orbit" aria-hidden="true">
        <span className="hero-ring hero-ring-a" />
        <span className="hero-ring hero-ring-b" />
        <span className="hero-spark hero-spark-1" />
        <span className="hero-spark hero-spark-2" />
        <span className="hero-spark hero-spark-3" />
      </div>

      <div className="hero-center reveal">
        <p className="hero-brand">NetworkWise</p>
        <h1 className="hero-title">
          <span className="hero-title-line">Every workplace device.</span>
          <span className="hero-title-accent">One connected command center.</span>
        </h1>
        <p className="hero-desc">
          Monitor fleet health, ship updates, enforce security policy, and approve Windows
          sign-ins from a phone.
        </p>
        <div className="hero-actions">
          <a href="#ribbon" className="btn btn-primary">
            Explore the product <ArrowRight size={16} />
          </a>
          <a href="#cta" className="btn btn-secondary">
            Open Admin Console
          </a>
        </div>
      </div>
    </section>
  )
}
