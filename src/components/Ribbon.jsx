import AttentionDashboard from './dashboards/AttentionDashboard'

export default function Ribbon() {
  return (
    <section className="ribbon-section" id="ribbon">
      <div className="ribbon-glow" aria-hidden="true" />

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

      <div className="ribbon-stage">
        <svg className="ribbon-wave" viewBox="0 0 1440 720" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="ribbonFill" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#041612" stopOpacity="0" />
              <stop offset="14%" stopColor="#0f4a3c" stopOpacity="0.95" />
              <stop offset="38%" stopColor="#2cc99a" stopOpacity="1" />
              <stop offset="52%" stopColor="#9dffd8" stopOpacity="0.98" />
              <stop offset="68%" stopColor="#1fa87a" stopOpacity="0.95" />
              <stop offset="88%" stopColor="#0d3d32" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#041612" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ribbonEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#83F5D0" stopOpacity="0" />
              <stop offset="35%" stopColor="#B6FFE8" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#83F5D0" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#83F5D0" stopOpacity="0" />
            </linearGradient>
            <filter id="ribbonSoft" x="-15%" y="-40%" width="130%" height="180%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
            <filter id="ribbonBloom" x="-10%" y="-30%" width="120%" height="160%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>

          {/* Ambient soft body */}
          <path
            className="ribbon-path-soft"
            filter="url(#ribbonSoft)"
            d="M-40 420
               C 160 220, 280 560, 480 380
               S 760 160, 980 340
               S 1240 560, 1520 300
               L 1520 520
               C 1240 700, 1080 480, 980 500
               S 680 620, 480 540
               S 160 380, -40 560 Z"
            fill="url(#ribbonFill)"
            opacity="0.55"
          />

          {/* Primary flowing ribbon */}
          <path
            className="ribbon-path"
            d="M-60 390
               C 140 180, 300 540, 520 300
               S 820 120, 1040 310
               S 1280 540, 1540 260
               L 1540 360
               C 1280 620, 1160 420, 1040 400
               S 740 280, 520 400
               S 200 300, -60 490 Z"
            fill="url(#ribbonFill)"
          />

          {/* Bright edge highlight */}
          <path
            className="ribbon-path-core"
            filter="url(#ribbonBloom)"
            d="M-60 390
               C 140 180, 300 540, 520 300
               S 820 120, 1040 310
               S 1280 540, 1540 260"
            fill="none"
            stroke="url(#ribbonEdge)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Secondary thin trail */}
          <path
            className="ribbon-path-trail"
            d="M-40 480
               C 200 300, 360 600, 600 420
               S 900 220, 1140 400
               S 1380 580, 1560 340"
            fill="none"
            stroke="#83F5D0"
            strokeOpacity="0.22"
            strokeWidth="2"
          />

          {[0, 1, 2].map((i) => (
            <circle key={i} className="nx-packet nx-packet-ribbon" r="4.5" data-ribbon-packet={i}>
              <animateMotion
                dur={`${5.2 + i * 1.1}s`}
                begin={`${i * 1.4}s`}
                repeatCount="indefinite"
                path="M-40 480 C 200 300, 360 600, 600 420 S 900 220, 1140 400 S 1380 580, 1560 340"
              />
            </circle>
          ))}
        </svg>

        <div className="ribbon-float ribbon-float-main reveal">
          <div className="ribbon-glass">
            <AttentionDashboard />
          </div>
        </div>
      </div>
    </section>
  )
}
