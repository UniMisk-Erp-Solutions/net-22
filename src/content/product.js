export const featureCards = [
  {
    id: 'endpoint',
    title: 'Endpoint monitoring',
    description:
      'Every managed PC — health, version, last check-in — with the ones that need you first.',
    bullets: ['Heartbeat online / offline', 'Hardware, software, performance', 'Sites and groups'],
    to: '/endpoint-management',
    link: 'Endpoint management',
  },
  {
    id: 'signin',
    title: 'Windows sign-in protection',
    description:
      'Approve a Windows sign-in from iPhone or Android, then sign in with Hello or a password as usual.',
    bullets: ['Passkeys, push, QR and codes', 'Multiple authenticators per person', 'Full approval audit'],
    to: '/identity-and-windows-sign-in',
    link: 'Identity and Windows sign-in',
  },
  {
    id: 'threat',
    title: 'Threat Watch and Web Access',
    description:
      'Review suspicious destinations and write allow, block or monitor rules — start in monitor mode.',
    bullets: ['A match is a lead, not a verdict', 'Monitor first, then enforce', 'USB and isolation controls'],
    to: '/endpoint-security',
    link: 'Endpoint security',
  },
  {
    id: 'updates',
    title: 'Software and updates',
    description: 'Roll releases through Test, Pilot and Stable. See who is current and what failed.',
    bullets: ['Hash-verified installers', 'On-demand update checks', 'Auto-rollback on failed health'],
    to: '/features',
    link: 'See all features',
  },
  {
    id: 'gateway',
    title: 'Site Gateways',
    description:
      'A managed PC at each office enrolls nearby devices and serves trusted installers locally.',
    bullets: ['Nearby enrollment', 'Pairing-code fallback', 'Local installer relay'],
    to: '/network-and-gateways',
    link: 'Network and gateways',
  },
]

export const howFlows = [
  {
    title: 'Devices to console',
    items: [
      { title: 'Windows endpoint', text: 'reports health, receives policy' },
      { title: 'NetworkWise API', text: 'stores state, applies permissions' },
      { title: 'Admin Console', text: 'what you see and change' },
    ],
  },
  {
    title: 'Identity',
    items: [
      { title: 'Windows sign-in screen', text: 'creates a request' },
      { title: 'NetworkWise API', text: 'routes it to the person' },
      { title: 'Mobile app', text: 'approve with Face ID, fingerprint or passkey' },
    ],
  },
  {
    title: 'Installers',
    items: [
      { title: 'NetworkWise API', text: 'publishes verified releases' },
      { title: 'Site Gateway', text: 'caches and serves them locally' },
      { title: 'Nearby devices', text: 'install from the local network' },
    ],
  },
]

export const trustPoints = [
  {
    title: 'Role-based permissions',
    text: 'Owners and administrators see only what their role allows. Organizations stay isolated.',
  },
  {
    title: 'Authenticator verification',
    text: 'Approvals are verified on the server with Face ID, fingerprint or passkey.',
  },
  {
    title: 'Device identity',
    text: 'Each device and Site Gateway has its own credential.',
  },
  {
    title: 'Audit trail',
    text: 'Approvals, policy changes and administrator overrides are recorded.',
  },
  {
    title: 'Release integrity',
    text: 'Installers are checked by size and SHA-256 before an update counts as done.',
  },
  {
    title: 'No Windows password stored',
    text: 'NetworkWise never collects, stores or replays a Windows password, PIN or biometric.',
  },
]

export const startPaths = [
  {
    title: "I'm an administrator",
    text: 'Sign in, follow the setup checklist, install your first PC.',
    to: '/admin-console',
  },
  {
    title: "I'm setting up this Windows PC",
    text: 'Run the installer your administrator gave you.',
    to: '/windows',
  },
  {
    title: "I'm enrolling my iPhone",
    text: 'Open the link in Safari, add to Home Screen, register a passkey.',
    to: '/iphone',
  },
  {
    title: "I'm enrolling my Android phone",
    text: 'Install the app from your organization and open the enrollment link.',
    to: '/android',
  },
]

export const platformOverview = [
  {
    title: 'Windows',
    text: 'Managed endpoint protection, updates, network status, and identity readiness on each PC.',
    to: '/windows',
  },
  {
    title: 'Admin Console',
    text: 'Fleet, identity, security, network and updates — one console operators can trust.',
    to: '/admin-console',
  },
  {
    title: 'iPhone',
    text: 'Approve Windows sign-ins with Face ID, fingerprint, or passkey from the mobile app.',
    to: '/iphone',
  },
  {
    title: 'Android',
    text: 'Approve Windows sign-ins with fingerprint or passkey from the mobile app.',
    to: '/android',
  },
]

export const helpTopics = [
  {
    title: 'Endpoint management',
    text: 'Heartbeat, health, sites, and groups across managed PCs.',
    to: '/endpoint-management',
  },
  {
    title: 'Endpoint security',
    text: 'Threat Watch, Web Access, USB and isolation controls.',
    to: '/endpoint-security',
  },
  {
    title: 'Network and gateways',
    text: 'Site Gateways, nearby enrollment, and local installer relay.',
    to: '/network-and-gateways',
  },
  {
    title: 'Identity and Windows sign-in',
    text: 'Approval flow from Windows to phone and back.',
    to: '/identity-and-windows-sign-in',
  },
  {
    title: 'How it works',
    text: 'How endpoints, the API, console, and mobile app connect.',
    to: '/how-it-works',
  },
  {
    title: 'Get started',
    text: 'Pick your path — administrator, Windows PC, iPhone, or Android.',
    to: '/get-started',
  },
]
