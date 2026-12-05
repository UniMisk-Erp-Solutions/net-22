import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'

const paths = [
  {
    title: "I'm an administrator",
    text: 'Sign in, follow the setup checklist, install your first PC.',
  },
  {
    title: "I'm setting up this Windows PC",
    text: 'Run the installer your administrator gave you.',
  },
  {
    title: "I'm enrolling my iPhone",
    text: 'Open the link in Safari, add to Home Screen, register a passkey.',
  },
  {
    title: "I'm enrolling my Android phone",
    text: 'Install the app from your organization and open the enrollment link.',
  },
]

export default function Paths() {
  const [open, setOpen] = useState(0)

  return (
    <section className="paths-section" id="paths">
      <div className="paths-intro reveal">
        <span className="label">Paths</span>
        <h2>Pick your path</h2>
      </div>

      <div className="paths-list reveal reveal-delay-1">
        {paths.map((path, index) => {
          const isOpen = open === index
          return (
            <div key={path.title} className={`path-panel ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="path-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <span className="path-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="path-title">{path.title}</span>
                <ChevronDown size={16} className="path-chevron" aria-hidden="true" />
              </button>
              <div className="path-panel-body" hidden={!isOpen}>
                <p>{path.text}</p>
                <a href="#cta" className="path-go">
                  Open <ArrowRight size={14} />
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
