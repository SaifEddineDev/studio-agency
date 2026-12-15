import { Palette, Code2, Fingerprint, Layers } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Service {
  id: string
  number: string
  title: string
  description: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    id: 'web-design',
    number: '01',
    title: 'Web Design',
    description: 'Modern interfaces focused on usability, aesthetics and conversion.',
    icon: Palette,
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web Development',
    description: 'Fast, responsive and scalable websites and web applications.',
    icon: Code2,
  },
  {
    id: 'brand-identity',
    number: '03',
    title: 'Brand Identity',
    description: 'Logos, visual systems, typography and complete brand identities.',
    icon: Fingerprint,
  },
  {
    id: 'ui-ux',
    number: '04',
    title: 'UI/UX Design',
    description: 'Interfaces and experiences designed around real users.',
    icon: Layers,
  },
]
