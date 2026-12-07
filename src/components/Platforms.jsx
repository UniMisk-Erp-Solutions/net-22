import WindowsEndpointMock from './devices/WindowsEndpointMock'
import MobileSignInMock from './devices/MobileSignInMock'

export default function Platforms() {
  return (
    <section className="platforms-section" id="platforms">
      <div className="platforms-head reveal">
        <span className="label">Platforms</span>
        <h2>Same product, every screen</h2>
      </div>

      <div className="platforms-stage reveal reveal-delay-1">
        <div className="platforms-desktop">
          <WindowsEndpointMock />
        </div>
        <div className="platforms-phone">
          <MobileSignInMock />
        </div>
      </div>
    </section>
  )
}
