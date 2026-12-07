import { useMemo, useState } from 'react'

const devices = [
  { name: 'RECEPTION-DESK', who: 'Front desk · Ahmedabad', status: 'Online', statusTone: 'green', protection: 'Protected', version: '1.10.15', last: 'just now' },
  { name: 'ACCOUNTS-PC-01', who: 'Priya Nair · Ahmedabad', status: 'Online', statusTone: 'green', protection: 'Protected', version: '1.10.15', last: '1 min ago' },
  { name: 'DESIGN-STUDIO-07', who: 'Rohan Mehta · Surat', status: 'Online', statusTone: 'green', protection: 'Setup needed', version: '1.10.15', last: '2 min ago' },
  { name: 'WAREHOUSE-KIOSK', who: 'Shared · Surat', status: 'Needs attention', statusTone: 'yellow', protection: 'Protected', version: '1.10.9', last: '4 min ago' },
  { name: 'SALES-LAPTOP-14', who: 'Sana Khan · Remote', status: 'Offline', statusTone: 'red', protection: 'Protected', version: '1.10.15', last: '31 hours ago' },
  { name: 'HR-LAPTOP-02', who: 'Dev Patel · Ahmedabad', status: 'Online', statusTone: 'green', protection: 'Protected', version: '1.10.15', last: 'just now' },
]

const filters = [
  { id: 'all', label: 'All' },
  { id: 'online', label: 'Online' },
  { id: 'attention', label: 'Needs attention' },
]

function matchesFilter(device, filter) {
  if (filter === 'online') return device.status === 'Online'
  if (filter === 'attention') return device.status !== 'Online'
  return true
}

export default function FleetTable({ interactive = false, caption } = {}) {
  const [filter, setFilter] = useState('all')
  const rows = useMemo(
    () => (interactive ? devices.filter((device) => matchesFilter(device, filter)) : devices),
    [filter, interactive],
  )

  return (
    <div className={interactive ? 'fleet-table-wrap is-interactive' : 'fleet-table-wrap'}>
      <div className="mock-window fleet-mock">
        <div className="mock-chrome">
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-title">Fleet</span>
          <div className="filter-pills" role={interactive ? 'group' : undefined} aria-label={interactive ? 'Fleet filters' : undefined}>
            {filters.map((item) =>
              interactive ? (
                <button
                  key={item.id}
                  type="button"
                  className={`pill ${filter === item.id ? 'active' : ''}`}
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ) : (
                <span key={item.id} className={`pill ${item.id === 'all' ? 'active' : ''}`}>
                  {item.label}
                </span>
              ),
            )}
          </div>
          <div className="fleet-search" aria-hidden="true">
            Search devices
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table fleet-table">
            <thead>
              <tr>
                <th>Device</th>
                <th>Status</th>
                <th>Protection</th>
                <th>Version</th>
                <th>Last</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.name} data-status={d.statusTone}>
                  <td>
                    <strong>{d.name}</strong>
                    <span className="sub">{d.who}</span>
                  </td>
                  <td>
                    <span className="status-cell">
                      <span className={`dot dot-${d.statusTone}`} />
                      {d.status}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${d.protection === 'Protected' ? 'badge-success' : 'badge-warn'}`}>
                      {d.protection}
                    </span>
                  </td>
                  <td>{d.version}</td>
                  <td className="muted">{d.last}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mock-caption">
        {caption || 'Example data for illustration, not a real organization.'}
      </p>
    </div>
  )
}
