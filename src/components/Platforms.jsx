import { Shield, RefreshCw, Network, Fingerprint, MonitorSmartphone } from 'lucide-react'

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
      <p className="device-caption">Windows endpoint</p>
    </div>
  )
}

function PhoneMock() {
  return (
    <div className="device-frame phone-frame phone-single">
      <div className="phone-bezel">
        <div className="phone-notch" />
        <div className="phone-screen">
          <p className="org-label">SIGN-IN REQUEST</p>
          <div className="android-device">
            <MonitorSmartphone size={28} />
            <strong>EXAMPLE-PC</strong>
            <p>Windows sign-in · Ahmedabad office</p>
            <span>Requested just now</span>
          </div>
          <div className="android-user">
            <strong>Hasti Vakani</strong>
            <p>This request starts a Windows sign-in for this account.</p>
          </div>
          <button className="btn btn-primary phone-btn" type="button">
            <Fingerprint size={16} /> Approve
          </button>
          <button className="deny-link" type="button">
            Deny
          </button>
          <div className="phone-tabbar">
            <span>Home</span>
            <span className="active">Requests</span>
            <span>Activity</span>
            <span>Account</span>
          </div>
        </div>
      </div>
      <p className="device-caption">Mobile app</p>
    </div>
  )
}

export default function Platforms() {
  return (
    <section className="platforms-section" id="platforms">
      <div className="platforms-head reveal">
        <span className="label">Platforms</span>
        <h2>Same product, every screen</h2>
      </div>

      <div className="platforms-stage reveal reveal-delay-1">
        <div className="platforms-desktop">
          <DesktopMock />
        </div>
        <div className="platforms-phone">
          <PhoneMock />
        </div>
      </div>
    </section>
  )
}
