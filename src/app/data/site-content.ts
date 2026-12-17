export const siteContent = {
  siteName: 'Veldmuis',
  brandLine: 'Crafted in the veld, built in the open.',
  hero: {
    kicker: 'Arch-based. KDE Plasma. Signed.',
    description: `Veldmuis Linux is an Arch-based KDE Plasma distribution
with signed packages and a self-contained offline installer,
shaped around the African veld at sunset.`,
    primaryCta: {
      label: 'Download ISO',
      href: 'https://github.com/bornmanr/veldmuis/releases',
      external: true,
    },
    secondaryCta: {
      label: 'View Build',
      href: 'https://github.com/bornmanr/veldmuis',
      external: true,
    },
    tryNowCta: {
      label: 'Try it in the browser',
      href: '#try-now',
      external: false,
    },
    packageMapCta: {
      label: 'Explore package map',
      href: 'package-map.html',
      external: false,
    },
    meta: ['x86_64', 'KDE Plasma', 'Systemd-boot'],
  },
  release: {
    kicker: 'Current release',
    status: 'Stable release line',
    date: 'December 2026',
    version: '2026.12.16',
    details: [
      { label: 'Architecture', value: 'x86_64' },
      { label: 'Desktop', value: 'KDE Plasma' },
      { label: 'Installer', value: 'Calamares (offline)' },
      { label: 'Package flow', value: 'signed embedded repositories' },
    ],
  },
  build: {
    eyebrow: 'Built in the open',
    links: [
      {
        label: 'View source',
        href: 'https://github.com/bornmanr/veldmuis',
        external: true,
      },
      {
        label: 'Signed manifest',
        href: 'https://downloads.veldmuislinux.org/iso/channels/network.manifest.txt',
        external: true,
      },
      {
        label: 'Package map',
        href: 'package-map.html',
        external: false,
      },
      {
        label: 'Documentation',
        href: 'https://github.com/bornmanr/veldmuis/tree/main/docs',
        external: true,
      },
    ],
  },
  maintainer: {
    name: 'Ruanne Bornman',
    links: [
      {
        label: 'Personal site',
        href: 'https://ruannebornman.com/',
        external: true,
      },
    ],
  },
  demo: {
    windows: [
      {
        id: 'browser',
        icon: 'assets/kde/firefox.svg',
        title: 'Veldmuis Linux - Mozilla Firefox',
        appName: 'Firefox',
        description: 'Fast and private web browser',
      },
      {
        id: 'files',
        icon: 'assets/kde/dolphin.svg',
        title: 'Home — Dolphin',
        appName: 'Dolphin',
        description: 'Manage your files',
      },
      {
        id: 'terminal',
        icon: 'assets/kde/konsole.svg',
        title: 'Konsole',
        appName: 'Konsole',
        description: 'Command line terminal',
      },
      {
        id: 'settings',
        icon: 'assets/kde/system-settings.svg',
        title: 'System Settings',
        appName: 'System Settings',
        description: "Configure the system's behavior and appearance",
      },
    ],
  },
  trust: {
    text: 'Official Veldmuis links live on this website and GitHub only.',
    link: {
      label: 'Official GitHub',
      href: 'https://github.com/bornmanr/veldmuis',
    },
  },
  footer: {
    copy: 'Veldmuis Linux. Crafted in the veld, built in the open.',
    note: 'Official Veldmuis links live on this website and GitHub only.',
    links: [
      {
        label: 'Official GitHub',
        href: 'https://github.com/bornmanr/veldmuis',
        external: true,
      },
      {
        label: 'Maintainer',
        href: 'https://ruannebornman.com/',
        external: true,
      },
      {
        label: 'Package map',
        href: 'package-map.html',
        external: false,
      },
    ],
  },
} as const;
