import AttentionDashboard from './dashboards/AttentionDashboard'

export default function Ribbon() {
  return (
    <section className="ribbon-section" id="ribbon">
      <div className="ribbon-intro reveal">
        <span className="label">Product</span>
        <h2>
          The console that
          <em> holds it together</em>
        </h2>
        <p>
          Fleet, identity, security, network and updates — one Admin Console operators can trust.
        </p>
      </div>

      <div className="ribbon-band">
        <div className="ribbon-glow" aria-hidden="true" />

        <svg className="ribbon-wave" viewBox="0 0 1440 640" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="ribbonFill" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0a3d32" stopOpacity="0.88" />
              <stop offset="22%" stopColor="#1fa87a" stopOpacity="0.95" />
              <stop offset="48%" stopColor="#9dffd8" stopOpacity="1" />
              <stop offset="62%" stopColor="#2cc99a" stopOpacity="0.98" />
              <stop offset="82%" stopColor="#0f4a3c" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#08352c" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="ribbonEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#83F5D0" stopOpacity="0.45" />
              <stop offset="42%" stopColor="#B6FFE8" stopOpacity="0.95" />
              <stop offset="58%" stopColor="#E8FFF6" stopOpacity="1" />
              <stop offset="78%" stopColor="#83F5D0" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#83F5D0" stopOpacity="0.4" />
            </linearGradient>
            <filter id="ribbonSoft" x="-8%" y="-40%" width="116%" height="180%">
              <feGaussianBlur stdDeviation="26" />
            </filter>
            <filter id="ribbonBloom" x="-6%" y="-40%" width="112%" height="180%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
          </defs>

          {/* Soft under-wave — depth behind the crest */}
          <path
            className="ribbon-path-soft"
            filter="url(#ribbonSoft)"
            d="M-100 360
               C 180 300, 320 420, 520 300
               S 780 140, 980 240
               S 1220 380, 1540 280
               L 1540 520
               C 1220 580, 1080 460, 980 480
               S 700 560, 520 500
               S 200 420, -100 540 Z"
            fill="url(#ribbonFill)"
            opacity="0.5"
          />

          {/* Main ribbon — crest peaks under the console */}
          <path
            className="ribbon-path"
            d="M-100 340
               C 160 300, 300 400, 480 280
               C 640 180, 720 110, 860 150
               C 980 182, 1080 250, 1220 230
               C 1360 210, 1460 180, 1540 200
               L 1540 340
               C 1460 360, 1360 380, 1220 370
               C 1080 360, 980 320, 860 300
               C 720 280, 640 340, 480 400
               C 300 470, 160 420, -100 440 Z"
            fill="url(#ribbonFill)"
          />

          <path
            className="ribbon-path-core"
            filter="url(#ribbonBloom)"
            d="M-100 340
               C 160 300, 300 400, 480 280
               C 640 180, 720 110, 860 150
               C 980 182, 1080 250, 1220 230
               C 1360 210, 1460 180, 1540 200"
            fill="none"
            stroke="url(#ribbonEdge)"
            strokeWidth="7"
            strokeLinecap="round"
          />

          <path
            className="ribbon-path-trail"
            d="M-100 420
               C 200 360, 360 480, 560 360
               C 740 250, 820 200, 980 260
               C 1120 310, 1280 340, 1540 300"
            fill="none"
            stroke="#83F5D0"
            strokeOpacity="0.28"
            strokeWidth="2"
          />

          {[0, 1, 2].map((i) => (
            <circle key={i} className="nx-packet nx-packet-ribbon" r="4.5" data-ribbon-packet={i}>
              <animateMotion
                dur={`${5.2 + i * 1.1}s`}
                begin={`${i * 1.4}s`}
                repeatCount="indefinite"
                path="M-100 420 C 200 360, 360 480, 560 360 C 740 250, 820 200, 980 260 C 1120 310, 1280 340, 1540 300"
              />
            </circle>
          ))}
        </svg>

        <div className="ribbon-stage">
          <div className="ribbon-float ribbon-float-main">
            <div className="ribbon-glass">
              <AttentionDashboard />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
