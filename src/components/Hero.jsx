import { ArrowRight } from 'lucide-react'

function HeroNetwork() {
  return (
    <svg className="hero-net" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="heroNetGlow" cx="50%" cy="45%" r="45%">
          <stop offset="0%" stopColor="rgba(131,245,208,0.18)" />
          <stop offset="55%" stopColor="rgba(131,245,208,0.04)" />
          <stop offset="100%" stopColor="rgba(131,245,208,0)" />
        </radialGradient>
      </defs>
      <circle className="hero-net-glow" cx="600" cy="360" r="280" fill="url(#heroNetGlow)" />
      <circle className="hero-net-ring" cx="600" cy="360" r="210" />
      <circle className="hero-net-ring hero-net-ring-b" cx="600" cy="360" r="150" />

      <line className="hero-net-line" x1="120" y1="160" x2="340" y2="280" />
      <line className="hero-net-line" x1="340" y1="280" x2="560" y2="210" />
      <line className="hero-net-line" x1="560" y1="210" x2="780" y2="300" />
      <line className="hero-net-line" x1="780" y1="300" x2="980" y2="180" />
      <line className="hero-net-line" x1="340" y1="280" x2="420" y2="480" />
      <line className="hero-net-line" x1="560" y1="210" x2="640" y2="520" />
      <line className="hero-net-line" x1="780" y1="300" x2="860" y2="540" />
      <line className="hero-net-line" x1="420" y1="480" x2="640" y2="520" />
      <line className="hero-net-line" x1="640" y1="520" x2="860" y2="540" />
      <line className="hero-net-line" x1="220" y1="620" x2="420" y2="480" />
      <line className="hero-net-line" x1="860" y1="540" x2="1040" y2="640" />
      <line className="hero-net-line" x1="120" y1="160" x2="560" y2="210" />
      <line className="hero-net-line" x1="980" y1="180" x2="640" y2="520" />
      <line className="hero-net-line" x1="220" y1="620" x2="640" y2="520" />

      <circle className="hero-net-node" cx="120" cy="160" r="3.2" />
      <circle className="hero-net-node" cx="340" cy="280" r="4" />
      <circle className="hero-net-node" cx="560" cy="210" r="3.5" />
      <circle className="hero-net-node" cx="780" cy="300" r="4.2" />
      <circle className="hero-net-node" cx="980" cy="180" r="3" />
      <circle className="hero-net-node" cx="420" cy="480" r="3.8" />
      <circle className="hero-net-node" cx="640" cy="520" r="4.5" />
      <circle className="hero-net-node" cx="860" cy="540" r="3.6" />
      <circle className="hero-net-node" cx="220" cy="620" r="3" />
      <circle className="hero-net-node" cx="1040" cy="640" r="3.2" />
      <circle className="hero-net-node hero-net-node-core" cx="600" cy="360" r="5.5" />
    </svg>
  )
}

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
        <span className="hero-spark hero-spark-4" />
        <span className="hero-spark hero-spark-5" />
      </div>
      <HeroNetwork />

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
