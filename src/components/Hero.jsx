import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <div className="hero-center reveal">
        <p className="hero-brand">NetworkWise</p>
        <h1 className="hero-title">
          <span className="hero-title-line">Every workplace device.</span>
          <span className="hero-title-accent">One connected command center.</span>
        </h1>
        <p className="hero-desc">
          Monitor fleet health, ship updates, enforce security policy, and approve Windows sign-ins from a
          phone.
        </p>
        <div className="hero-actions">
          <Link to="/features" className="btn btn-primary">
            Explore NetworkWise <ArrowRight size={16} />
          </Link>
          <Link to="/admin-console" className="btn btn-secondary">
            Open Admin Console
          </Link>
        </div>
      </div>
    </section>
  )
}
