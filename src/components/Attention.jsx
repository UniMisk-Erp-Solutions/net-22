import AttentionDashboard from './dashboards/AttentionDashboard'

const chips = [
  { value: '87 / 94', label: 'people protected' },
  { value: '3', label: 'sites reporting' },
  { value: '142', label: 'authenticators', accent: true },
]

export default function Attention() {
  return (
    <section className="attention-section" id="overview">
      <div className="attention-shell">
        <header className="attention-header reveal">
          <div>
            <span className="label">Overview</span>
            <h2>Start with what needs attention</h2>
          </div>
          <div className="attention-meta">
            {chips.map((chip) => (
              <div key={chip.label} className={`attention-chip ${chip.accent ? 'accent' : ''}`}>
                <strong>{chip.value}</strong>
                <span>{chip.label}</span>
              </div>
            ))}
          </div>
        </header>

        <div className="attention-canvas reveal reveal-delay-1">
          <div className="attention-canvas-frame">
            <AttentionDashboard />
          </div>
          <p className="mock-caption attention-caption">
            Example data for illustration, not a real organization.
          </p>
        </div>
      </div>
    </section>
  )
}
