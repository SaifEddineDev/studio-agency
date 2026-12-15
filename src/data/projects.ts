export interface Project {
  slug: string
  title: string
  category: string
  year: string
  client: string
  description: string
  challenge: string
  solution: string
  technologies: string[]
  results: { value: string; label: string }[]
  accent: string
  accentSoft: string
}

export const projects: Project[] = [
  {
    slug: 'nova-finance',
    title: 'Nova Finance',
    category: 'Fintech / Web Application',
    year: '2026',
    client: 'Nova Financial Group',
    description:
      'A complete redesign and rebuild of Nova’s customer-facing platform — turning a dated banking dashboard into a fast, intuitive product that people actually enjoy using.',
    challenge:
      'The existing platform suffered from high drop-off during onboarding. Complex data was presented without hierarchy, the interface felt cold and corporate, and performance on mobile was poor.',
    solution:
      'We rebuilt the information architecture around three core user journeys, designed a modular component system, and delivered a sub-second experience score across devices. A new visual language uses confident typography and data-forward cards to make finance feel human.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Node.js'],
    results: [
      { value: '+240%', label: 'Conversion rate' },
      { value: '0.9s', label: 'Avg. load time' },
      { value: '4.8/5', label: 'User satisfaction' },
    ],
    accent: '#5EEAD4',
    accentSoft: 'rgba(94,234,212,0.14)',
  },
  {
    slug: 'bloom',
    title: 'Bloom',
    category: 'E-commerce / Branding',
    year: '2025',
    client: 'Bloom Botanicals',
    description:
      'A full brand and storefront for a botanical skincare label — from naming and identity to a conversion-focused shopping experience.',
    challenge:
      'Bloom was launching into a crowded market with no visual identity. They needed a brand that felt organic yet premium, and a store that could tell the product story without slowing the path to purchase.',
    solution:
      'We created a warm, editorial identity built on soft gradients and a custom type pairing, then designed a storefront where storytelling and shopping coexist — immersive product pages with instant checkout paths.',
    technologies: ['Shopify', 'React', 'Figma', 'GSAP'],
    results: [
      { value: '+180%', label: 'Revenue in 6 months' },
      { value: '62%', label: 'Returning customers' },
      { value: '3.1x', label: 'Avg. order value' },
    ],
    accent: '#F9A8D4',
    accentSoft: 'rgba(249,168,212,0.14)',
  },
  {
    slug: 'travelhub',
    title: 'Travelhub',
    category: 'Travel / Digital Experience',
    year: '2025',
    client: 'Travelhub Inc.',
    description:
      'An immersive booking experience that turns trip planning into discovery — interactive maps, rich storytelling and a booking flow built for inspiration.',
    challenge:
      'Travelhub’s legacy funnel treated planning as a form-filling exercise. Users compared dozens of tabs before booking, and the brand had no emotional presence in a sea of lookalike OTAs.',
    solution:
      'We designed an experience-first journey: editorial destination pages, a live interactive map, and a three-step booking flow that remembers context. Motion is used to make transitions feel like travel itself.',
    technologies: ['Next.js', 'Mapbox', 'Framer Motion', 'Tailwind CSS'],
    results: [
      { value: '+96%', label: 'Time on site' },
      { value: '+57%', label: 'Booking completion' },
      { value: '1.2M', label: 'Monthly visitors' },
    ],
    accent: '#93C5FD',
    accentSoft: 'rgba(147,197,253,0.14)',
  },
  {
    slug: 'studio-one',
    title: 'Studio One',
    category: 'Creative / Brand Identity',
    year: '2024',
    client: 'Studio One Records',
    description:
      'A bold identity system for an independent record label — logo, typography, artwork direction and a digital home for artists and releases.',
    challenge:
      'The label needed an identity flexible enough to frame wildly different artists while remaining unmistakably its own. Everything, from vinyl sleeves to social assets, had to work from one system.',
    solution:
      'We built a kinetic identity around a variable logotype and a strict grid that artists can push against. The digital hub pairs release pages with generative artwork, giving every drop a distinct presence.',
    technologies: ['Figma', 'After Effects', 'React', 'WebGL'],
    results: [
      { value: '40+', label: 'Releases branded' },
      { value: '2', label: 'Design awards' },
      { value: '+310%', label: 'Social engagement' },
    ],
    accent: '#FDBA74',
    accentSoft: 'rgba(253,186,116,0.14)',
  },
]
