export interface Step {
  number: string
  title: string
  description: string
}

export const steps: Step[] = [
  { number: '01', title: 'Discover', description: 'We understand your goals, audience and challenges.' },
  { number: '02', title: 'Design', description: 'We transform ideas into clear and engaging experiences.' },
  { number: '03', title: 'Build', description: 'We develop fast, responsive and scalable digital products.' },
  { number: '04', title: 'Launch', description: 'We test, optimize and launch your product.' },
]
