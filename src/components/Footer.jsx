import Logo from './Logo'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#product' },
      { label: 'Endpoint management', href: '#capabilities' },
      { label: 'Endpoint security', href: '#capabilities' },
      { label: 'Network and gateways', href: '#capabilities' },
      { label: 'Identity and Windows sign-in', href: '#capabilities' },
    ],
  },
  {
    title: 'Platforms',
    links: [
      { label: 'Windows', href: '#platforms' },
      { label: 'Admin Console', href: '#ribbon' },
      { label: 'iPhone', href: '#experience' },
      { label: 'Android', href: '#experience' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'How it works', href: '#how' },
      { label: 'Get started', href: '#cta' },
      { label: 'Help Center', href: '#cta' },
      { label: 'All platforms', href: '#platforms' },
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
                    <a href={link.href}>{link.label}</a>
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
