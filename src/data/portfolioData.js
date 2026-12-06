const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`

export const projects = [
  {
    number: '01',
    name: 'FleetTrack',
    label: 'Fleet operations dashboard',
    description:
      'A live operations platform for monitoring vehicles, planning trips and identifying fleet attention points across Nigeria.',
    contribution: 'Frontend implementation, responsive interface, and dashboard workflows.',
    focus: 'Vehicle status, trip planning, and fleet activity in one workspace.',
    technologies: ['React', 'JavaScript', 'CSS', 'Leaflet', 'OpenStreetMap'],
    screenshots: [
      publicAsset('images/fleet-overview.png'),
      publicAsset('images/vehicles-page.png'),
      publicAsset('images/trips-page.png'),
    ],
    live: null,
    source: null,
  },
  {
    number: '02',
    name: 'TradeSquare',
    label: 'Marketplace application',
    description:
      'A marketplace experience for creating, browsing and managing product listings, with practical user-facing interactions.',
    contribution: 'Frontend implementation, responsive interface, and listing interactions.',
    focus: 'Product discovery and tools for managing marketplace listings.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    screenshots: [
      publicAsset('images/trade-home.png'),
      publicAsset('images/product-listing.png'),
      publicAsset('images/watchlist-page.png'),
    ],
    live: 'https://olajirebasit100-creator.github.io/TradeSquare/',
    source: 'https://github.com/olajirebasit100-creator/TradeSquare',
  },
]

export const skills = [
  { name: 'HTML', level: 'UI', detail: 'Semantic and accessible markup' },
  { name: 'CSS', level: 'UI', detail: 'Responsive layouts & motion' },
  { name: 'JavaScript', level: 'Core', detail: 'Application logic & interactions' },
  { name: 'React', level: 'UI', detail: 'Reusable components & state' },
  { name: 'Git & GitHub', level: 'Workflow', detail: 'Version control & delivery' },
]

export const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/basit-olajire-4544b4435/',
    icon: publicAsset('linkedin.png'),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com/@d_lights_dev',
    icon: publicAsset('tiktok.png'),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/olajirebasit100-creator',
  },
]

export const contact = {
  email: 'Olajirebasit100@gmail.com',
  whatsapp: `https://wa.me/2349163354190?text=${encodeURIComponent(
    'Hi Basit, I found your portfolio and would love to talk about a project.',
  )}`,
}
