const HEX = (cx, cy, r) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30)
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
  }).join(' ')

const nearHexes = [
  { x: 82, y: 40, r: 14, o: 0.72 },
  { x: 94, y: 52, r: 12.5, o: 0.8 },
  { x: 72, y: 54, r: 11.5, o: 0.58 },
  { x: 96, y: 34, r: 11, o: 0.65 },
  { x: 84, y: 64, r: 10, o: 0.55 },
  { x: 102, y: 60, r: 9.5, o: 0.48 },
  { x: 70, y: 32, r: 9, o: 0.42 },
  { x: 90, y: 22, r: 8.5, o: 0.4 },
  { x: 64, y: 46, r: 8, o: 0.36 },
  { x: 104, y: 44, r: 8.2, o: 0.44 },
  { x: 78, y: 76, r: 8.8, o: 0.38 },
  { x: 94, y: 74, r: 7.5, o: 0.32 },
  { x: 108, y: 28, r: 7.2, o: 0.3 },
]

const midHexes = [
  { x: 56, y: 48, r: 16, o: 0.28 },
  { x: 46, y: 64, r: 14, o: 0.22 },
  { x: 62, y: 26, r: 15, o: 0.2 },
  { x: 40, y: 36, r: 17, o: 0.18 },
  { x: 54, y: 76, r: 13, o: 0.2 },
  { x: 70, y: 14, r: 13.5, o: 0.16 },
  { x: 36, y: 56, r: 15.5, o: 0.17 },
  { x: 50, y: 16, r: 12, o: 0.14 },
]

const farHexes = [
  { x: 16, y: 40, r: 22, o: 0.14 },
  { x: 28, y: 60, r: 20, o: 0.12 },
  { x: 8, y: 64, r: 24, o: 0.1 },
  { x: 22, y: 20, r: 18, o: 0.12 },
  { x: 4, y: 30, r: 21, o: 0.09 },
  { x: 32, y: 82, r: 17, o: 0.1 },
  { x: 12, y: 82, r: 23, o: 0.08 },
  { x: 36, y: 12, r: 16, o: 0.09 },
]

const particles = [
  { x: 84, y: 36, s: 1.4, d: 0 },
  { x: 90, y: 48, s: 1.1, d: 1.2 },
  { x: 76, y: 48, s: 0.9, d: 2.1 },
  { x: 94, y: 42, s: 1.3, d: 0.6 },
  { x: 68, y: 40, s: 0.8, d: 3.4 },
  { x: 88, y: 64, s: 1.0, d: 1.8 },
  { x: 72, y: 60, s: 0.7, d: 4.1 },
  { x: 96, y: 54, s: 1.2, d: 2.7 },
  { x: 80, y: 30, s: 0.85, d: 0.9 },
  { x: 62, y: 50, s: 0.7, d: 3.8 },
  { x: 54, y: 34, s: 0.6, d: 5.2 },
  { x: 46, y: 48, s: 0.55, d: 4.5 },
  { x: 40, y: 28, s: 0.5, d: 2.4 },
  { x: 30, y: 44, s: 0.45, d: 6.1 },
  { x: 22, y: 52, s: 0.4, d: 3.2 },
  { x: 86, y: 22, s: 0.75, d: 1.5 },
  { x: 78, y: 76, s: 0.65, d: 2.9 },
  { x: 58, y: 66, s: 0.5, d: 5.6 },
]

function HexPoly({ x, y, r, o, className, fill }) {
  return <polygon className={className} points={HEX(x, y, r)} opacity={o} fill={fill} />
}

function VertexGlow({ x, y, r }) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30)
    return (
      <circle
        key={i}
        className="hex-vertex"
        cx={x + r * Math.cos(a)}
        cy={y + r * Math.sin(a)}
        r="0.38"
      />
    )
  })
}

export default function HexField({ variant = 'site' }) {
  const uid = `hex-${variant}`

  return (
    <div className={`hex-field hex-field-${variant}`} aria-hidden="true">
      <div className="hex-haze hex-haze-a" />
      <div className="hex-haze hex-haze-b" />
      <div className="hex-haze hex-haze-c" />

      <svg className="hex-svg hex-layer-far" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-far`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#80DCCB" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#4D9F91" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {farHexes.map((h, i) => (
          <HexPoly key={i} {...h} className="hex-poly hex-poly-far" fill={`url(#${uid}-far)`} />
        ))}
      </svg>

      <svg className="hex-svg hex-layer-mid" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-mid`} x1="20%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#B3E8D9" stopOpacity="0.18" />
            <stop offset="55%" stopColor="#80DCCB" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#4D9F91" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {midHexes.map((h, i) => (
          <HexPoly key={i} {...h} className="hex-poly hex-poly-mid" fill={`url(#${uid}-mid)`} />
        ))}
      </svg>

      <svg className="hex-svg hex-layer-near" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-near`} x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#B3E8D9" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#80DCCB" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#092321" stopOpacity="0.15" />
          </linearGradient>
          <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.55" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {nearHexes.map((h, i) => (
          <g key={i} className="hex-near-group" style={{ '--i': i }} filter={`url(#${uid}-glow)`}>
            <HexPoly {...h} className="hex-poly hex-poly-near" fill={`url(#${uid}-near)`} />
            <VertexGlow x={h.x} y={h.y} r={h.r} />
          </g>
        ))}
      </svg>

      <svg className="hex-svg hex-layer-particles" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        {particles.map((p, i) => (
          <circle
            key={i}
            className="hex-particle"
            cx={p.x}
            cy={p.y}
            r={p.s * 0.35}
            style={{ '--d': `${p.d}s`, '--i': i }}
          />
        ))}
      </svg>
    </div>
  )
}
