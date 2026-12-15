import { motion } from 'framer-motion'
import { SectionHeading } from '../components/SectionHeading'
import { steps } from '../data/process'

export function Process() {
  return (
    <section className="border-y border-line bg-ink2/50" aria-label="Process">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeading
          kicker="Our process"
          title="From idea to impact."
          subtitle="A simple, transparent process refined across dozens of launches."
          align="center"
        />
        <div className="relative mt-20">
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-6 top-0 h-px w-[calc(100%-3rem)] origin-left bg-gradient-to-r from-accent/70 via-accent/25 to-transparent lg:left-1/2 lg:w-px lg:h-full lg:translate-x-[-0.5px]"
          />
          <ol className="space-y-14 lg:space-y-20">
            {steps.map((step, i) => (
              <li key={step.number} className="relative grid gap-4 pl-16 lg:grid-cols-2 lg:gap-24 lg:pl-0">
                <motion.span
                  aria-hidden
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: 0.15 + i * 0.12, type: 'spring', stiffness: 300, damping: 18 }}
                  className={`absolute left-[17px] top-1.5 h-3.5 w-3.5 rounded-full bg-accent shadow-[0_0_20px_rgba(215,255,62,0.6)] ${i % 2 === 0 ? 'lg:left-[calc(50%_-_14px)]' : 'lg:left-1/2 lg:-translate-x-1/2'}`}
                />
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -36 : 36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col gap-3 ${i % 2 === 0 ? 'lg:items-end lg:text-right' : 'lg:col-start-2'}`}
                >
                  <span className="font-display text-sm font-semibold text-accent">{step.number}</span>
                  <h3 className="font-display text-3xl font-bold tracking-tight">{step.title}</h3>
                  <p className={`max-w-sm text-sm leading-relaxed text-muted ${i % 2 === 0 ? 'lg:text-right' : ''}`}>
                    {step.description}
                  </p>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
