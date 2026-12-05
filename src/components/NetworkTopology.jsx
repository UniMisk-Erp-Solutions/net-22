import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  Fingerprint,
  Monitor,
  Server,
  Shield,
  Smartphone,
} from 'lucide-react'
import './NetworkTopology.css'

const PANELS = [
  {
    id: 'identity',
    label: 'Mobile identity',
    sub: 'Approvals · Face ID',
    tone: 'phone',
    x: 50,
    y: 7,
    icon: Smartphone,
    lines: [
      { k: 'Sign-in request', v: 'Waiting' },
      { k: 'Authenticator', v: 'Face ID' },
      { k: 'Person', v: 'Alex Chen' },
    ],
  },
  {
    id: 'endpoint',
    label: 'Windows endpoint',
    sub: 'Health · policy',
    tone: 'desktop',
    x: 10,
    y: 38,
    icon: Monitor,
    lines: [
      { k: 'Heartbeat', v: 'Online' },
      { k: 'Last check-in', v: '2m ago' },
      { k: 'Needs attention', v: '1' },
    ],
  },
  {
    id: 'gateway',
    label: 'Site Gateway',
    sub: 'Local installers',
    tone: 'gateway',
    x: 90,
    y: 40,
    icon: Server,
    lines: [
      { k: 'Cache status', v: 'Healthy' },
      { k: 'Cached builds', v: '14' },
      { k: 'Serving LAN', v: 'Active' },
    ],
  },
  {
    id: 'security',
    label: 'Threat Watch',
    sub: 'Matches to review',
    tone: 'security',
    x: 22,
    y: 82,
    icon: Shield,
    lines: [
      { k: 'Open leads', v: '2' },
      { k: 'Monitor mode', v: 'On' },
      { k: 'Last match', v: '10:43' },
    ],
  },
  {
    id: 'console',
    label: 'Admin Console',
    sub: 'Operators · fleet',
    tone: 'console',
    x: 80,
    y: 80,
    icon: Activity,
    lines: [
      { k: 'Protected people', v: '87' },
      { k: 'Managed devices', v: '124' },
      { k: 'Need attention', v: '6' },
    ],
  },
]

const LEGEND = [
  { tone: 'mint', label: 'Telemetry in' },
  { tone: 'pink', label: 'Policy and updates out' },
  { tone: 'soft', label: 'Phone approval' },
]

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])
  return reduced
}

function normalize([x, y, z]) {
  const len = Math.hypot(x, y, z) || 1
  return [x / len, y / len, z / len]
}

function buildIcosahedron() {
  const t = (1 + Math.sqrt(5)) / 2
  const raw = [
    [-1, t, 0],
    [1, t, 0],
    [-1, -t, 0],
    [1, -t, 0],
    [0, -1, t],
    [0, 1, t],
    [0, -1, -t],
    [0, 1, -t],
    [t, 0, -1],
    [t, 0, 1],
    [-t, 0, -1],
    [-t, 0, 1],
  ].map(normalize)

  const faces = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ]

  const edges = new Set()
  faces.forEach(([a, b, c]) => {
    ;[
      [a, b],
      [b, c],
      [c, a],
    ].forEach(([i, j]) => {
      edges.add(i < j ? `${i}-${j}` : `${j}-${i}`)
    })
  })

  return {
    verts: raw,
    edges: [...edges].map((key) => key.split('-').map(Number)),
  }
}

function buildLatLong(rings = 6, segs = 14) {
  const verts = []
  const edges = []
  for (let i = 0; i <= rings; i++) {
    const v = (i / rings) * Math.PI
    const y = Math.cos(v)
    const r = Math.sin(v)
    const row = []
    for (let j = 0; j < segs; j++) {
      const u = (j / segs) * Math.PI * 2
      row.push(verts.length)
      verts.push(normalize([Math.cos(u) * r, y, Math.sin(u) * r]))
    }
    for (let j = 0; j < segs; j++) {
      edges.push([row[j], row[(j + 1) % segs]])
      if (i > 0) {
        const prev = row.map((_, k) => (i - 1) * segs + k)
        edges.push([prev[j], row[j]])
      }
    }
  }
  return { verts, edges }
}

function rotateX([x, y, z], a) {
  const c = Math.cos(a)
  const s = Math.sin(a)
  return [x, y * c - z * s, y * s + z * c]
}

function rotateY([x, y, z], a) {
  const c = Math.cos(a)
  const s = Math.sin(a)
  return [x * c + z * s, y, -x * s + z * c]
}

function project([x, y, z], cx, cy, scale) {
  const perspective = 1.55 / (1.55 - z * 0.42)
  return [cx + x * scale * perspective, cy + y * scale * perspective, z, perspective]
}

function HubCanvas({ paused, reduced }) {
  const canvasRef = useRef(null)
  const pausedRef = useRef(paused)
  const reducedRef = useRef(reduced)
  const mesh = useMemo(() => {
    const ico = buildIcosahedron()
    const shell = buildLatLong(5, 12)
    return { ico, shell }
  }, [])

  useEffect(() => {
    pausedRef.current = paused
    reducedRef.current = reduced
  }, [paused, reduced])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let raf = 0
    let elapsed = 0
    let last = performance.now()
    let angleY = 0.35
    let angleX = 0.45

    const draw = (now) => {
      const isPaused = pausedRef.current
      const isReduced = reducedRef.current
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const w = Math.max(1, Math.floor(rect.width * dpr))
      const h = Math.max(1, Math.floor(rect.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }

      const cx = w / 2
      const cy = h / 2
      const scale = Math.min(w, h) * 0.32

      if (!isPaused && !isReduced) {
        elapsed += now - last
        const t = elapsed / 1000
        angleY = 0.35 + t * 0.28
        angleX = 0.45 + Math.sin(t * 0.35) * 0.12
      }
      last = now

      ctx.clearRect(0, 0, w, h)

      const glow = ctx.createRadialGradient(cx, cy, scale * 0.05, cx, cy, scale * 1.35)
      glow.addColorStop(0, 'rgba(255, 51, 102, 0.22)')
      glow.addColorStop(0.35, 'rgba(131, 245, 208, 0.1)')
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      const xform = (p) => project(rotateY(rotateX(p, angleX), angleY), cx, cy, scale)

      const drawMesh = (meshData, color, width, alpha) => {
        const pts = meshData.verts.map(xform)
        ctx.lineWidth = width * dpr
        ctx.strokeStyle = color
        ctx.globalAlpha = alpha
        ctx.beginPath()
        meshData.edges.forEach(([a, b]) => {
          const pa = pts[a]
          const pb = pts[b]
          if (!pa || !pb) return
          ctx.moveTo(pa[0], pa[1])
          ctx.lineTo(pb[0], pb[1])
        })
        ctx.stroke()

        pts.forEach(([x, y, z]) => {
          if (z < 0.15) return
          const r = (1.2 + z * 1.8) * dpr
          ctx.globalAlpha = 0.35 + z * 0.45
          ctx.fillStyle = z > 0.55 ? '#FF3366' : '#83F5D0'
          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fill()
        })
        ctx.globalAlpha = 1
      }

      drawMesh(mesh.shell, 'rgba(131, 245, 208, 0.28)', 0.7, 0.55)
      drawMesh(mesh.ico, 'rgba(255, 51, 102, 0.55)', 1.1, 0.85)

      const coreR = scale * 0.22
      const coreGrad = ctx.createRadialGradient(cx - coreR * 0.3, cy - coreR * 0.35, 1, cx, cy, coreR)
      coreGrad.addColorStop(0, '#ff8aa8')
      coreGrad.addColorStop(0.45, '#FF3366')
      coreGrad.addColorStop(1, '#6b1028')
      ctx.globalAlpha = 0.95
      ctx.fillStyle = coreGrad
      ctx.beginPath()
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = 1

      const drawRing = (rx, ry, rot, color, lw) => {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(rot)
        ctx.scale(1, ry / rx)
        ctx.beginPath()
        ctx.arc(0, 0, rx, 0, Math.PI * 2)
        ctx.restore()
        ctx.strokeStyle = color
        ctx.lineWidth = lw * dpr
        ctx.globalAlpha = 0.7
        ctx.stroke()
        ctx.globalAlpha = 1
      }

      const pulse = isReduced || isPaused ? 1 : 1 + Math.sin(elapsed / 900) * 0.04
      drawRing(scale * 0.72 * pulse, scale * 0.26 * pulse, angleY * 0.4, 'rgba(131, 245, 208, 0.45)', 1.2)
      drawRing(scale * 0.92 * pulse, scale * 0.34 * pulse, -angleY * 0.25, 'rgba(255, 51, 102, 0.35)', 1)
      drawRing(scale * 1.08, scale * 0.4, angleY * 0.15 + 0.6, 'rgba(131, 245, 208, 0.18)', 0.8)

      if (!isReduced) {
        const packetA = isPaused ? angleY : elapsed / 1800
        const prx = scale * 0.92
        const pry = scale * 0.34
        const rot = -angleY * 0.25
        const px = Math.cos(packetA) * prx
        const py = Math.sin(packetA) * pry
        const qx = px * Math.cos(rot) - py * Math.sin(rot)
        const qy = px * Math.sin(rot) + py * Math.cos(rot)
        ctx.fillStyle = '#FF3366'
        ctx.shadowColor = 'rgba(255, 51, 102, 0.8)'
        ctx.shadowBlur = 12 * dpr
        ctx.beginPath()
        ctx.arc(cx + qx, cy + qy, 3.2 * dpr, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      }

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [mesh])

  return <canvas className="nw-topo-hub-canvas" ref={canvasRef} aria-hidden="true" />
}

function PanelCard({ panel }) {
  const Icon = panel.icon
  return (
    <article
      className={`nw-topo-panel nw-topo-panel-${panel.tone}`}
      style={{ left: `${panel.x}%`, top: `${panel.y}%` }}
    >
      <header>
        <span className="nw-topo-panel-icon">
          <Icon size={14} />
        </span>
        <div>
          <strong>{panel.label}</strong>
          <span>{panel.sub}</span>
        </div>
      </header>
      <ul>
        {panel.lines.map((row) => (
          <li key={row.k}>
            <span>{row.k}</span>
            <em>{row.v}</em>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function NetworkTopology() {
  const reduced = usePrefersReducedMotion()
  const [paused, setPaused] = useState(false)
  const effectivePaused = paused || reduced
  const linksRef = useRef(null)

  useEffect(() => {
    const svg = linksRef.current
    if (!svg) return
    if (effectivePaused) svg.pauseAnimations()
    else svg.unpauseAnimations()
  }, [effectivePaused])

  return (
    <div className={`nw-topo ${effectivePaused ? 'is-paused' : ''}`} aria-label="NetworkWise ecosystem visualization">
      <div className="nw-topo-atmosphere" aria-hidden="true" />
      <div className="nw-topo-floor" aria-hidden="true" />

      <aside className="nw-topo-legend">
        {LEGEND.map((item) => (
          <div key={item.label} className="nw-topo-legend-row">
            <span className={`nw-topo-legend-dot is-${item.tone}`} />
            <span>{item.label}</span>
          </div>
        ))}
      </aside>

      <svg
        ref={linksRef}
        className="nw-topo-links"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {PANELS.map((panel, i) => {
          const midX = (panel.x + 50) / 2 + (panel.x < 50 ? 4 : -4)
          const midY = (panel.y + 50) / 2 - 4
          const tone = i % 2 === 0 ? 'mint' : 'pink'
          return (
            <g key={panel.id}>
              <path
                className={`nw-topo-link nw-topo-link-${tone}`}
                d={`M ${panel.x} ${panel.y} Q ${midX} ${midY} 50 50`}
              />
              {!reduced ? (
                <circle className={`nw-topo-packet nw-topo-packet-${tone}`} r="0.55">
                  <animateMotion
                    dur={`${3.6 + i * 0.55}s`}
                    repeatCount="indefinite"
                    path={`M ${panel.x} ${panel.y} Q ${midX} ${midY} 50 50`}
                    keyPoints={i % 2 ? '1;0' : '0;1'}
                    keyTimes="0;1"
                    calcMode="linear"
                  />
                </circle>
              ) : null}
            </g>
          )
        })}
      </svg>

      <div className="nw-topo-hub">
        <div className="nw-topo-hub-pulse" aria-hidden="true" />
        <div className="nw-topo-hub-pulse nw-topo-hub-pulse-b" aria-hidden="true" />
        <HubCanvas paused={effectivePaused} reduced={reduced} />
        <div className="nw-topo-hub-label">
          <Fingerprint size={12} />
          <span>NetworkWise</span>
        </div>
      </div>

      {PANELS.map((panel) => (
        <PanelCard key={panel.id} panel={panel} />
      ))}

      <div className="nw-topo-floaters" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className={`nw-topo-floater nw-topo-floater-${i}`} />
        ))}
      </div>

      {!reduced ? (
        <button
          type="button"
          className="nw-topo-pause"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
        >
          <span className="nw-topo-pause-icon" aria-hidden="true">
            {paused ? '▶' : '❚❚'}
          </span>
          {paused ? 'Play animation' : 'Pause animation'}
        </button>
      ) : null}
    </div>
  )
}
