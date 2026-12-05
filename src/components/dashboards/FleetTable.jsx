const devices = [
  { name: 'RECEPTION-DESK', who: 'Front desk · Ahmedabad', status: 'Online', statusTone: 'green', protection: 'Protected', version: '1.10.15', last: 'just now' },
  { name: 'ACCOUNTS-PC-01', who: 'Priya Nair · Ahmedabad', status: 'Online', statusTone: 'green', protection: 'Protected', version: '1.10.15', last: '1 min ago' },
  { name: 'DESIGN-STUDIO-07', who: 'Rohan Mehta · Surat', status: 'Online', statusTone: 'green', protection: 'Setup needed', version: '1.10.15', last: '2 min ago' },
  { name: 'WAREHOUSE-KIOSK', who: 'Shared · Surat', status: 'Needs attention', statusTone: 'yellow', protection: 'Protected', version: '1.10.9', last: '4 min ago' },
  { name: 'SALES-LAPTOP-14', who: 'Sana Khan · Remote', status: 'Offline', statusTone: 'red', protection: 'Protected', version: '1.10.15', last: '31 hours ago' },
  { name: 'HR-LAPTOP-02', who: 'Dev Patel · Ahmedabad', status: 'Online', statusTone: 'green', protection: 'Protected', version: '1.10.15', last: 'just now' },
]

export default function FleetTable() {
  return (
    <div>
      <div className="mock-window fleet-mock">
        <div className="mock-chrome">
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-title">Fleet</span>
          <div className="filter-pills">
            <span className="pill active">All</span>
            <span className="pill">Online</span>
            <span className="pill">Needs attention</span>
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
              {devices.map((d) => (
                <tr key={d.name}>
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
      <p className="mock-caption">Example data for illustration, not a real organization.</p>
    </div>
  )
}
