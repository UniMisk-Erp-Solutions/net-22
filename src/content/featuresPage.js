/** Source: networkwise.unimisk.com/product — release labels and copy preserved. */

export const featuresHero = {
  eyebrow: 'Endpoints, identity, security and network',
  title: 'Every workplace device.',
  accent: 'One connected command center.',
  description:
    'See which computers are healthy, keep them updated in safe rings, apply device controls and review Threat Watch leads, from one Admin Console.',
}

export const capabilityIntro = {
  eyebrow: 'Every capability',
  title: 'What ships today, and what is in testing',
  text:
    'Each capability carries its real release state. In testing means built, but behind a feature flag, in a pilot or waiting for testing on real hardware.',
}

export const capabilityGroups = [
  {
    id: 'fleet',
    label: 'Fleet',
    items: [
      {
        title: 'Heartbeat-based fleet health',
        status: 'AVAILABLE',
        text: 'Online only while the heartbeat is recent; offline shows when it was last seen.',
      },
      {
        title: 'Hardware and software inventory',
        status: 'AVAILABLE',
        text: 'Hardware, system, software and a history of hardware changes per PC.',
      },
      {
        title: 'Update rings with rollback',
        status: 'AVAILABLE',
        text: 'Test, Pilot and Stable rings; size and SHA-256 checks; rollback on a failed health check.',
      },
      {
        title: 'Alerts and reports',
        status: 'AVAILABLE',
        text: 'Grouped alerts with bulk actions, and report summaries.',
      },
      {
        title: 'Remote screen and control',
        status: 'AVAILABLE',
        text: 'Audited remote sessions from the Admin Console.',
      },
      {
        title: 'Linux endpoint',
        status: 'IN TESTING',
        text: 'Linux computers report into the same console; on the test ring.',
      },
    ],
  },
  {
    id: 'security',
    label: 'Security',
    items: [
      {
        title: 'Threat Watch',
        status: 'AVAILABLE',
        text: 'Destinations that match threat sources, shown as leads to review. It alerts; it does not block.',
      },
      {
        title: 'USB, Bluetooth and hotspot controls',
        status: 'AVAILABLE',
        text: 'Per-device desired-state controls, reversible and audited.',
      },
      {
        title: 'Web Access policy',
        status: 'IN TESTING',
        text: 'Allow, block or monitor rules; monitor first, enforcement per selected PC.',
      },
      {
        title: 'Device isolation',
        status: 'IN TESTING',
        text: 'Cut a PC off from everything except NetworkWise; off by default.',
      },
    ],
  },
  {
    id: 'network',
    label: 'Network',
    items: [
      {
        title: 'Office map, infrastructure and racks',
        status: 'AVAILABLE',
        text: 'Sites, floor plans, network equipment and racks.',
      },
      {
        title: 'Site Gateway',
        status: 'IN TESTING',
        text: 'Nearby enrollment and a local relay for verified installers.',
      },
    ],
  },
  {
    id: 'identity',
    label: 'Identity',
    items: [
      {
        title: 'Phone approval at Windows sign-in',
        status: 'IN TESTING',
        text: 'The phone approves; Windows then signs in with its own PIN or password. Pilot, behind feature flags.',
      },
      {
        title: 'iPhone and Android approval apps',
        status: 'IN TESTING',
        text: 'Face ID, fingerprint or passkey approvals, QR and codes.',
      },
    ],
  },
]

export const managedJobs = {
  eyebrow: 'What NetworkWise manages',
  title: 'Five jobs, done in one place',
}

export const deviceManagement = {
  eyebrow: 'Device management',
  status: 'AVAILABLE',
  title: 'Endpoint monitoring',
  description:
    'Every managed PC, its health, version and last check-in, with the ones that need you first.',
  bullets: ['Heartbeat-based online and offline', 'Hardware, software and performance', 'Sites and groups'],
  link: 'Endpoint management',
  to: '/endpoint-management',
}

export const identityProtection = {
  eyebrow: 'Identity protection',
  status: 'IN TESTING',
  title: 'Windows sign-in protection',
  description:
    'Employees approve a Windows sign-in on their iPhone or Android phone, then Windows signs them in with its own PIN or password. In a pilot behind feature flags.',
  bullets: ['Passkeys, push, QR and codes', 'Several authenticators per person', 'Audit of every approval'],
  link: 'Identity and Windows sign-in',
  to: '/identity-and-windows-sign-in',
}

export const endpointSecurity = {
  eyebrow: 'Endpoint security',
  status: null,
  title: 'Threat Watch and device controls',
  description:
    'Review destinations that match threat sources, and set USB storage, Bluetooth and hotspot controls per PC. Web Access rules are in testing.',
  bullets: [
    'A match is a lead, not a verdict',
    'Reversible, audited device controls',
    'Web Access: monitor first, then enforce (in testing)',
  ],
  link: 'Endpoint security',
  to: '/endpoint-security',
}

export const networkOperations = {
  eyebrow: 'Network operations',
  status: 'IN TESTING',
  title: 'Site Gateways',
  description:
    'A managed PC at each office helps nearby PCs enroll and fetch trusted installers over the local network.',
  bullets: ['Nearby enrollment', 'Pairing-code fallback', 'Local installer relay'],
  link: 'Network and gateways',
  to: '/network-and-gateways',
  note: 'Office map, infrastructure and racks are available for sites, floor plans, network equipment and racks.',
}

export const softwareUpdates = {
  eyebrow: 'Software and updates',
  status: 'AVAILABLE',
  title: 'Software and updates',
  description: 'Roll a release through Test, Pilot and Stable rings, see who is current and what failed.',
  bullets: [
    'Hash-verified installers',
    'Check for updates on demand',
    'Automatic rollback on a failed health check',
  ],
  link: 'Updates and deployment',
  to: '/admin-console',
}

export const visibilityReporting = {
  eyebrow: 'Visibility and reporting',
  status: 'AVAILABLE',
  title: 'Start with what needs attention',
  description:
    'Home opens on one sentence: whether everything is healthy, or what needs you. Every row has one action.',
  bullets: [
    'Grouped alerts with bulk actions, and report summaries',
    'Heartbeat-based fleet health: online only while the heartbeat is recent',
    'Audited remote screen and control from the Admin Console',
  ],
  items: [
    {
      status: 'AVAILABLE',
      title: 'Alerts and reports',
      text: 'Grouped alerts with bulk actions, and report summaries.',
    },
    {
      status: 'AVAILABLE',
      title: 'Heartbeat-based fleet health',
      text: 'Online only while the heartbeat is recent; offline shows when it was last seen.',
    },
    {
      status: 'AVAILABLE',
      title: 'Remote screen and control',
      text: 'Audited remote sessions from the Admin Console.',
    },
  ],
  link: 'Open Admin Console',
  to: '/admin-console',
}

export const releaseLegend = {
  available: 'AVAILABLE — shipped today',
  testing: 'IN TESTING — built, still in pilot or testing.',
}
