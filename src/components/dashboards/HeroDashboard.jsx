import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Monitor, Fingerprint, Shield, Network, RefreshCw } from 'lucide-react'
import { HERO_TABS } from './heroTabs'

const TAB_ICONS = {
  fleet: Monitor,
  identity: Fingerprint,
  security: Shield,
  network: Network,
  updates: RefreshCw,
}

const ROTATE_MS = 4000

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

export default function HeroDashboard() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [animKey, setAnimKey] = useState(0)
  const timerRef = useRef(null)
  const tablistId = useId()
  const activeTab = HERO_TABS[activeIndex]

  const goTo = useCallback((index) => {
    setActiveIndex((prev) => {
      const next = (index + HERO_TABS.length) % HERO_TABS.length
      if (next !== prev) setAnimKey((k) => k + 1)
      return next
    })
  }, [])

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const startTimer = useCallback(() => {
    clearTimer()
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % HERO_TABS.length
        setAnimKey((k) => k + 1)
        return next
      })
    }, ROTATE_MS)
  }, [clearTimer])

  useEffect(() => {
    if (paused) {
      clearTimer()
      return undefined
    }
    startTimer()
    return clearTimer
  }, [paused, startTimer, clearTimer])

  const selectTab = (index) => {
    goTo(index)
    if (!paused) startTimer()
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
    <div
      className={`hero-dashboard ${paused ? 'is-paused' : ''}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="mock-window hero-mock">
        <div className="mock-chrome">
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-title">NetworkWise Admin Console</span>
          <div className="hero-tab-progress" aria-hidden="true">
            {HERO_TABS.map((tab, index) => (
              <span key={tab.id} className={index === activeIndex ? 'active' : ''} />
            ))}
          </div>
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
                  <Icon />
                  {tab.label}
                </button>
              )
            })}
          </aside>
          <div
            className="mock-main hero-mock-main"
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
