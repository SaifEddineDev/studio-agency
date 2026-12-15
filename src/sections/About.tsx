import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { SectionHeading } from '../components/SectionHeading'

const stats = [
  { value: 5, suffix: '+', label: 'Years Experience' },
  { value: 50, suffix: '+', label: 'Projects' },
  { value: 30, suffix: '+', label: 'Clients' },
  { value: 10, suffix: '+', label: 'Countries' },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { stiffness: 60, damping: 18 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (inView) mv.set(value)
  }, [inView, value, mv])

  useEffect(() => spring.on('change', (v) => setDisplay(Math.round(v))), [spring])

  return (
    <span ref={ref}>
      {String(display).padStart(2, '0')}
      {suffix}
    </span>
  )
}

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-line bg-ink2/50" aria-label="About us">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker="About us"
              title="Small team. Big ideas."
              subtitle="We are a multidisciplinary digital studio combining design, technology and strategy to create meaningful digital experiences."
            />
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-8 max-w-lg text-base leading-relaxed text-muted"
            >
              No account managers, no hand-offs, no bloat. The people you meet are the people who
              design and build your product — a tight team of designers and engineers who care about
              the details as much as the outcome.
            </motion.p>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:col-span-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between gap-8 bg-ink p-8 lg:p-10"
              >
                <span className="font-display text-5xl font-bold tracking-tight text-accent lg:text-6xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-sm font-medium text-muted">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
