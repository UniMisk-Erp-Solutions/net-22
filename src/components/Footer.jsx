import Logo from './Logo'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Capabilities', href: '#capabilities' },
      { label: 'Admin Console', href: '#ribbon' },
      { label: 'How it works', href: '#how' },
    ],
  },
  {
    title: 'Platforms',
    links: [
      { label: 'Windows', href: '#experience' },
      { label: 'Mobile app', href: '#experience' },
      { label: 'Site Gateways', href: '#capabilities' },
    ],
  },
  {
    title: 'Console',
    links: [
      { label: 'Open Admin Console', href: '#cta' },
      { label: 'Overview', href: '#ribbon' },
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
