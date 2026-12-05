import { Shield, RefreshCw, Network, Fingerprint } from 'lucide-react'
import SecurityFeed from './dashboards/SecurityFeed'

function DesktopMock() {
  return (
    <div className="device-frame desktop-frame">
      <div className="device-screen">
        <div className="desktop-app">
          <div className="desktop-top">
            <div className="desktop-brand">
              <span className="mini-mark">N</span> NetworkWise
            </div>
          </div>
          <div className="desktop-status">
            <div className="shield-ok">
              <Shield size={22} />
            </div>
            <div>
              <strong>This PC is protected</strong>
              <p>EXAMPLE-PC · Windows 11 · Ahmedabad office</p>
            </div>
            <span className="badge badge-success">
              <span className="dot dot-green" /> Connected
            </span>
          </div>
          <div className="desktop-cards">
            <div className="mini-stat">
              <Shield size={14} />
              <span>Protection</span>
              <strong>Healthy</strong>
            </div>
            <div className="mini-stat">
              <RefreshCw size={14} />
              <span>Updates</span>
              <strong>Current</strong>
            </div>
            <div className="mini-stat">
              <Network size={14} />
              <span>Network</span>
              <strong>Connected</strong>
            </div>
            <div className="mini-stat">
              <Fingerprint size={14} />
              <span>Identity</span>
              <strong>Ready</strong>
            </div>
          </div>
          <div className="desktop-foot">
            <span>Version 1.10.15</span>
            <span>Last check-in just now</span>
            <span>Site Gateway: off</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-aura" aria-hidden="true" />

      <div className="experience-collage reveal">
        <div className="experience-intro">
          <span className="label">Experience</span>
          <h2 className="experience-heading">
            Interfaces that live
            <em>in the same system</em>
          </h2>
        </div>

        <div className="exp-layer exp-desktop">
          <DesktopMock />
          <span className="exp-caption">Windows endpoint</span>
        </div>

        <div className="exp-layer exp-security">
          <SecurityFeed />
        </div>
      </div>
    </section>
  )
}
