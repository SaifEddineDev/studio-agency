export interface Testimonial {
  quote: string
  name: string
  position: string
  company: string
  initials: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Studio transformed our platform from something our customers tolerated into something they love. The attention to detail and the thinking behind every decision was exceptional.',
    name: 'Lina Ferreira',
    position: 'Head of Product',
    company: 'Nova Finance',
    initials: 'LF',
    rating: 5,
  },
  {
    quote:
      'They didn’t just design a store — they gave our brand a voice. Revenue speaks for itself, but the confidence we now have in how we present ourselves is the real result.',
    name: 'Marcus Webb',
    position: 'Founder',
    company: 'Bloom Botanicals',
    initials: 'MW',
    rating: 5,
  },
  {
    quote:
      'Working with Studio felt like adding a world-class product team overnight. They challenged us, moved fast, and delivered an experience our users genuinely enjoy.',
    name: 'Aya Nakamura',
    position: 'CEO',
    company: 'Travelhub',
    initials: 'AN',
    rating: 5,
  },
]
