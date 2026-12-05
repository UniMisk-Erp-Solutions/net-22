export const HERO_TABS = [
  {
    id: 'fleet',
    label: 'Fleet',
    title: '3 things need your attention',
    stats: [
      { label: 'Devices', value: '124', meta: '/ 128 online' },
      { label: 'Need attention', value: '6', meta: '3 offline', warn: true },
      { label: 'Platforms', value: '1', meta: 'Windows, 128 managed' },
      { label: 'Sites', value: '3', meta: 'all reporting' },
    ],
    rows: [
      { tone: 'yellow', text: '3 PCs have not checked in', action: 'Review devices' },
      { tone: 'yellow', text: 'WAREHOUSE-KIOSK low disk space', action: 'Open' },
      { tone: 'green', text: '11 PCs can update to 1.10.15', action: 'See updates' },
    ],
  },
  {
    id: 'identity',
    label: 'Identity',
    title: '87 of 94 people protected',
    stats: [
      { label: 'Protected PCs', value: '87', meta: 'of 94' },
      { label: 'Need setup', value: '6', meta: 'no authenticator', warn: true },
      { label: 'Authenticators', value: '142', meta: 'iPhone, Android, passkey' },
      { label: 'Recovery', value: '1', meta: 'to review', warn: true },
    ],
    rows: [
      { tone: 'green', text: 'Hasti V. approved a Windows sign-in', meta: '18 min ago' },
      { tone: 'yellow', text: '2 Windows accounts are not linked', action: 'Link accounts' },
      { tone: 'green', text: 'Master Access used on DESIGN-STUDIO-07', meta: 'Reviewed' },
    ],
  },
  {
    id: 'security',
    label: 'Security',
    title: '2 items need review',
    stats: [
      { label: 'Threat Watch', value: '2', meta: 'matches to review', warn: true, valueWarn: true },
      { label: 'Web Access', value: '7', meta: 'rules enforcing' },
      { label: 'USB policy', value: 'On', meta: '3 events today' },
      { label: 'Isolation', value: '0', meta: 'devices isolated' },
    ],
    rows: [
      { tone: 'yellow', text: 'Destination matched a threat source', action: 'Review' },
      { tone: 'green', text: 'Blocked: unapproved removable drive', meta: 'Logged' },
      { tone: 'green', text: 'Web Access rule monitored 14 requests', action: 'Open rule' },
    ],
  },
  {
    id: 'network',
    label: 'Network',
    title: 'All gateways healthy',
    stats: [
      { label: 'Sites', value: '3', meta: 'Ahmedabad, Surat, Remote' },
      { label: 'Gateways', value: '2', meta: 'healthy' },
      { label: 'Nearby enrolls', value: '5', meta: 'this week' },
      { label: 'Installers', value: 'Ready', meta: 'hash verified' },
    ],
    rows: [
      { tone: 'green', text: 'Ahmedabad gateway: connected, installer relay', meta: '18 s ago' },
      { tone: 'green', text: 'Surat gateway: connected', meta: '40 s ago' },
      { tone: 'green', text: 'Remote: no gateway (downloads from the internet)', meta: 'Info' },
    ],
  },
  {
    id: 'updates',
    label: 'Updates',
    title: '103 up to date, 12 available',
    stats: [
      { label: 'Up to date', value: '103', meta: 'on 1.10.15' },
      { label: 'Available', value: '12', meta: 'Pilot ring' },
      { label: 'Updating', value: '3', meta: 'in progress' },
      { label: 'Failed', value: '1', meta: 'rolled back', warn: true },
    ],
    rows: [
      { tone: 'green', text: 'Test ring: 4 of 4 on 1.10.15', meta: 'Done' },
      { tone: 'green', text: 'Pilot ring: 18 of 30 on 1.10.15', meta: 'Rolling out' },
      { tone: 'red', text: 'SALES-LAPTOP-14 update failed: health check', action: 'Retry' },
    ],
  },
]
