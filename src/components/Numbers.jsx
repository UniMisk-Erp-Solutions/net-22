const stats = [
  { value: 87, suffix: '/94', label: 'people protected', detail: 'Identity coverage across managed PCs' },
  { value: 142, suffix: '', label: 'authenticators', detail: 'Phones, passkeys and recovery methods' },
  { value: 124, suffix: '', label: 'managed devices', detail: '128 enrolled · 6 need attention' },
  { value: 3, suffix: '', label: 'sites reporting', detail: 'Ahmedabad · Surat · Remote' },
]

export default function Numbers() {
  return (
    <section className="numbers-section" id="numbers">
      <div className="numbers-lines" aria-hidden="true">
        <span className="numbers-beam numbers-beam-a" />
        <span className="numbers-beam numbers-beam-b" />
        <span className="numbers-beam numbers-beam-c" />
      </div>

      <div className="numbers-head reveal">
        <span className="label">Signal</span>
        <h2>By the numbers</h2>
      </div>

      <div className="numbers-editorial">
        {stats.map((stat, i) => (
          <article key={stat.label} className="numbers-row" style={{ '--i': i }}>
            <div className="numbers-value">
              <strong data-count={stat.value}>{stat.value}</strong>
              {stat.suffix ? <span className="numbers-suffix">{stat.suffix}</span> : null}
            </div>
            <div className="numbers-copy">
              <h3>{stat.label}</h3>
              <p>{stat.detail}</p>
            </div>
            <span className="numbers-rule" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}
