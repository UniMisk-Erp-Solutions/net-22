const rings = [
  { name: 'Test ring', done: 4, total: 4, pct: 100, tone: 'success' },
  { name: 'Pilot ring', done: 18, total: 30, pct: 60, tone: 'accent' },
  { name: 'Stable ring', done: 81, total: 94, pct: 86, tone: 'cyan' },
]

const stats = [
  { label: 'Up to date', value: '103' },
  { label: 'Available', value: '12' },
  { label: 'Updating', value: '3' },
  { label: 'Failed', value: '1' },
]

export default function UpdatesPanel() {
  return (
    <div>
      <div className="mock-window updates-mock">
        <div className="mock-chrome">
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-title">Updates</span>
        </div>
        <div className="updates-body">
          <div className="release-head">
            <span className="badge">Release 1.10.15</span>
            <span className="muted">Example rollout</span>
          </div>
          <div className="ring-list">
            {rings.map((r) => (
              <div key={r.name} className="ring-row">
                <div className="ring-meta">
                  <strong>{r.name}</strong>
                  <span>
                    {r.done} of {r.total} updated
                  </span>
                </div>
                <div className="progress-track">
                  <div className={`progress-fill ${r.tone}`} style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="updates-stats">
            {stats.map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-label">{s.label}</div>
                <div className="stat-value" data-count={s.value}>
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mock-caption">Example data for illustration, not a real organization.</p>
    </div>
  )
}
