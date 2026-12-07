import { Link } from 'react-router-dom'
import Logo from './Logo'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/features' },
      { label: 'Endpoint management', to: '/endpoint-management' },
      { label: 'Endpoint security', to: '/endpoint-security' },
      { label: 'Network and gateways', to: '/network-and-gateways' },
      { label: 'Identity and Windows sign-in', to: '/identity-and-windows-sign-in' },
    ],
  },
  {
    title: 'Platforms',
    links: [
      { label: 'Windows', to: '/windows' },
      { label: 'Admin Console', to: '/admin-console' },
      { label: 'iPhone', to: '/iphone' },
      { label: 'Android', to: '/android' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'How it works', to: '/how-it-works' },
      { label: 'Get started', to: '/get-started' },
      { label: 'Help Center', to: '/help-center' },
      { label: 'All platforms', to: '/all-platforms' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Logo />
          <p>One command center for endpoints, identity, security and network.</p>
        </div>
        <div className="footer-cols">
          {columns.map((col) => (
            <div key={col.title} className="footer-col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <p>NetworkWise. Screens on this site use example data, not a real organization.</p>
      </div>
    </footer>
  )
}
