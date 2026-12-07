/** Source: networkwise.unimisk.com/endpoint-management — copy preserved. */

export const endpointHero = {
  eyebrow: 'Endpoint management',
  title: 'Know every PC,',
  accent: 'and what it needs.',
  description:
    'A fleet table that tells the truth about online and offline, a device panel with the detail behind it, and updates that roll out in rings.',
  primary: { label: 'The Windows app', to: '/windows' },
  secondary: { label: 'How it works', to: '/how-it-works' },
}

export const fleetSection = {
  eyebrow: 'Fleet',
  title: 'Filter to what matters',
  description:
    'Online, needs attention or all, with the device, user, status, protection, version and last seen in one row.',
  note: 'Try the filters. Sample data for illustration, not a real organization.',
}

export const deviceDetail = {
  eyebrow: 'Device detail',
  title: 'One panel per device',
  caption: "The endpoint's own view of itself. Sample data for illustration, not a real organization.",
  panels: [
    { title: 'Overview', text: 'Summary, health, performance and updates.' },
    { title: 'Protection', text: 'Sign-in protection, security controls, remote access.' },
    { title: 'Inventory', text: 'Hardware, software, system.' },
    { title: 'Network', text: 'Adapters, traffic, site and gateway.' },
    { title: 'Activity', text: 'Usage and a timeline of events.' },
  ],
}

export const heartbeatSection = {
  eyebrow: 'Heartbeat',
  title: 'Online only while the heartbeat is recent',
  description:
    'A device is Online only while its heartbeat is recent. A PC that is off or disconnected shows Offline with the time it was last seen, so the list never overstates health.',
}

export const updatesSection = {
  eyebrow: 'Updates',
  title: 'Roll out in rings',
  description:
    'A release is published to a ring (Test, Pilot, Stable). A PC only gets releases for its ring, so a new version reaches a few PCs before everyone.',
}

export const behaviorSection = {
  eyebrow: 'Details',
  title: 'How it behaves',
  items: [
    {
      id: 'heartbeat',
      title: 'Heartbeat',
      text: 'A device is Online only while its heartbeat is recent. A PC that is off or disconnected shows Offline with the time it was last seen, so the list never overstates health.',
    },
    {
      id: 'inventory',
      title: 'Inventory',
      text: 'Hardware, operating system, software and network details are reported by the endpoint and shown under Inventory and Network on each device.',
    },
    {
      id: 'rings',
      title: 'Update rings',
      text: 'A release is published to a ring (Test, Pilot, Stable). A PC only gets releases for its ring, so a new version reaches a few PCs before everyone.',
    },
    {
      id: 'check',
      title: 'Check for updates',
      text: 'Press Check for updates (or Update now) on a device to make it check immediately. The updater otherwise checks about once a minute.',
    },
    {
      id: 'deploy',
      title: 'Deployment and repair',
      text: 'Install on many PCs with remote deployment or a Site Gateway. Repair re-runs setup while keeping the device identity, site, ring and bindings.',
    },
  ],
}

export const endpointCta = {
  title: 'See your environment in one place',
  text: 'Sign in to the Admin Console, or follow the setup path for your role.',
  primary: { label: 'Get started', to: '/get-started' },
  secondary: { label: 'Open Admin Console', to: '/admin-console' },
}
