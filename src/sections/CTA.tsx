import { motion } from 'framer-motion'
import { Button } from '../components/Button'

export function CTA() {
  return (
    <section className="relative overflow-hidden border-y border-line" aria-label="Call to action">
      {/* animated background */}
      <motion.div
        aria-hidden
        className="absolute -right-40 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full"
        style={{ background: 'conic-gradient(from 0deg, rgba(215,255,62,0.16), rgba(94,234,212,0.08), transparent 60%)' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-28 text-center lg:px-10 lg:py-36">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold uppercase tracking-[0.3em] text-accent"
        >
          Ready when you are
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-5 max-w-3xl font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Have an idea? <span className="text-stroke-accent">Let&apos;s build it.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          Tell us about your project and let&apos;s create something remarkable together.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-10"
        >
          <Button href="#contact" withArrow className="px-9 py-4 text-base">
            Start a Project
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
