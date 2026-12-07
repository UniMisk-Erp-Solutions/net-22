import { Fingerprint, MonitorSmartphone } from 'lucide-react'

export default function MobileSignInMock({
  caption = 'Mobile app',
  platformLabel = 'Mobile',
} = {}) {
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
      {caption ? <p className="device-caption">{caption}</p> : null}
      {platformLabel ? <span className="visually-hidden">{platformLabel}</span> : null}
    </div>
  )
}
