export default function GatewayDiagram() {
  return (
    <div className="mock-window gateway-mock">
      <div className="mock-chrome">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-title">Site: Ahmedabad office</span>
      </div>
      <div className="gateway-body">
        <div className="gateway-diagram">
          <div className="gw-node plane">NetworkWise Control plane</div>
          <div className="gw-line" aria-hidden="true" />
          <div className="gw-node gateway">Site Gateway (managed Windows PC)</div>
          <div className="gw-branches">
            <div className="gw-node leaf new">New PC</div>
            <div className="gw-node leaf">PC 2</div>
            <div className="gw-node leaf">PC 3</div>
            <div className="gw-node leaf">PC 4</div>
          </div>
          <p className="gw-note">local network, private addresses only</p>
        </div>
        <div className="gateway-tabs">
          <button type="button" className="pill active">
            Nearby enrollment
          </button>
          <button type="button" className="pill">
            Installer relay
          </button>
          <button type="button" className="pill">
            Pairing code
          </button>
        </div>
        <p className="gateway-copy">
          A new PC on the office network finds the gateway, shows a short code and waits. An administrator approves it
          in NetworkWise, and it becomes a managed device.
        </p>
      </div>
    </div>
  )
}
