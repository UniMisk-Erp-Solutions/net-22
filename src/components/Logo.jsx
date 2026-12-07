import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="NetworkWise home">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="9" fill="#0B211A" stroke="#83F5D0" strokeOpacity="0.4" />
          <path
            d="M8.5 23V9h3.4l5.2 9.6V9H20.5v14h-3.4l-5.2-9.6V23H8.5z"
            fill="#83F5D0"
          />
        </svg>
      </span>
      <span className="logo-text">NetworkWise</span>
    </Link>
  )
}
