import { useId, useState } from 'react'
import { Monitor, Fingerprint, Shield, Network, RefreshCw } from 'lucide-react'
import { HERO_TABS } from './heroTabs'

const TAB_ICONS = {
  fleet: Monitor,
  identity: Fingerprint,
  security: Shield,
  network: Network,
  updates: RefreshCw,
}

function DashboardPanel({ tab }) {
  return (
    <div className="dash-panel">
      <p className="org-label">EXAMPLE ORGANIZATION</p>
      <h4 className="attention-title">{tab.title}</h4>
      <div className="stat-grid">
        {tab.stats.map((s, i) => (
          <div key={s.label} className="stat-card" style={{ '--i': i }}>
            <div className="stat-label">{s.label}</div>
            <div className={`stat-value ${s.valueWarn ? 'warn' : ''}`}>{s.value}</div>
            <div className={`stat-meta ${s.warn ? 'warn' : ''}`}>{s.meta}</div>
          </div>
        ))}
      </div>
      <div className="action-list">
        {tab.rows.map((r, i) => (
          <div key={r.text} className="action-row" style={{ '--i': i }}>
            <span className={`dot dot-${r.tone}`} />
            <span className="action-text">{r.text}</span>
            {r.action ? (
              <button type="button" className="action-link">
                {r.action}
              </button>
            ) : (
              <span className="action-meta">{r.meta}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AttentionDashboard() {
  const [activeIndex, setActiveIndex] = useState(1)
  const [animKey, setAnimKey] = useState(0)
  const tablistId = useId()
  const activeTab = HERO_TABS[activeIndex]

  const selectTab = (index) => {
    const next = (index + HERO_TABS.length) % HERO_TABS.length
    setActiveIndex((prev) => {
      if (next !== prev) setAnimKey((k) => k + 1)
      return next
    })
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      selectTab(activeIndex + 1)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      selectTab(activeIndex - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      selectTab(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      selectTab(HERO_TABS.length - 1)
    }
  }

  return (
    <div className="attention-dashboard">
      <div className="mock-window">
        <div className="mock-chrome">
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-title">NetworkWise Admin Console</span>
        </div>
        <div className="mock-body">
          <aside
            className="mock-sidebar"
            role="tablist"
            aria-label="Admin console areas"
            aria-orientation="vertical"
            id={tablistId}
            onKeyDown={onKeyDown}
          >
            {HERO_TABS.map((tab, index) => {
              const Icon = TAB_ICONS[tab.id]
              const selected = index === activeIndex
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`${tablistId}-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`${tablistId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  className={`mock-nav-item ${selected ? 'active' : ''}`}
                  onClick={() => selectTab(index)}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              )
            })}
          </aside>
          <div
            className="mock-main"
            role="tabpanel"
            id={`${tablistId}-panel`}
            aria-labelledby={`${tablistId}-${activeTab.id}`}
          >
            <div key={animKey} className="hero-panel-anim">
              <DashboardPanel tab={activeTab} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
