import { Monitor, Globe2, Fingerprint, ShieldCheck } from 'lucide-react'

const steps = [
  {
    icon: Monitor,
    step: '01',
    label: 'Request',
    title: 'The PC asks',
    text: 'Windows sign-in creates a\nrequest for the person.',
    links: ['right', 'down'],
  },
  {
    icon: Globe2,
    step: '02',
    label: 'Route',
    title: 'NetworkWise routes it',
    text: 'Sent to their authenticators — phone, passkey, or code.',
    links: ['down'],
  },
  {
    icon: Fingerprint,
    step: '03',
    label: 'Approve',
    title: 'The person approves',
    text: 'Face ID, fingerprint, or passkey — checked on the server.',
    links: ['right'],
  },
  {
    icon: ShieldCheck,
    step: '04',
    label: 'Sign in',
    title: 'Windows signs in',
    text: 'Approval recorded. Then Hello, key, or password.',
    links: [],
  },
]

function StepChain({ direction }) {
  return (
    <span className={`step-chain step-chain-${direction}`} aria-hidden="true">
      <span className="step-chain-line" />
      <span className="step-chain-link" />
      <span className="step-chain-line" />
    </span>
  )
}

export default function SignInSteps({ compact = false }) {
  return (
    <div className={`signin-flow ${compact ? 'compact' : ''}`}>
      <div className={`signin-steps ${compact ? 'compact' : ''}`}>
        {steps.map((s) => (
          <article key={s.step} className="step-card">
            {s.links.map((dir) => (
              <StepChain key={dir} direction={dir} />
            ))}

            <span className="step-float-icon" aria-label={s.label}>
              <s.icon size={58} strokeWidth={1.45} />
            </span>

            <div className="step-glass step-glass-top" aria-hidden="true">
              <span className="step-glass-rim" />
              <span className="step-glass-noise" />
            </div>

            <div className="step-glass step-glass-bottom">
              <span className="step-pixel" aria-hidden="true" />
              <span className="step-bracket step-bracket-r" aria-hidden="true" />
              <span className="step-bracket step-bracket-b" aria-hidden="true" />
              <h4>{s.title}</h4>
              <p>{s.text}</p>
              <span className="step-ruler" aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
