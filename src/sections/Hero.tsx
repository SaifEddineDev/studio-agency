import { motion } from 'framer-motion'
import { ArrowUpRight, TrendingUp, MousePointerClick } from 'lucide-react'
import { Button } from '../components/Button'

const headline = ['We', 'build', 'digital', 'experiences', 'that', 'make', 'brands', 'impossible', 'to', 'ignore.']

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.35 } },
}
const word = {
  hidden: { opacity: 0, y: 40, rotate: 2 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 lg:pt-44" aria-label="Introduction">
      {/* ambient glows */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full bg-accent/10 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute -left-52 bottom-0 h-[420px] w-[420px] rounded-full bg-teal-400/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl gap-16 px-6 pb-20 lg:grid-cols-12 lg:px-10 lg:pb-28">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 text-xs font-medium text-paper/80"
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for new projects
          </motion.div>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-3xl font-display text-[2.75rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.5rem]"
          >
            {headline.map((w, i) => (
              <motion.span key={i} variants={word} className="mr-[0.28em] inline-block will-change-transform">
                {i >= 7 && i <= 9 ? <span className="text-stroke-accent">{w}</span> : w}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-7 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
          >
            We design and develop websites, digital products and visual identities for ambitious brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button to="/#work" withArrow>View Our Work</Button>
            <Button href="#contact" variant="ghost">Let&apos;s Talk</Button>
          </motion.div>
        </div>

        {/* Visual composition */}
        <div className="relative hidden lg:col-span-5 lg:block" aria-hidden>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full min-h-[460px]"
          >
            <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line" />
            <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-line" />
            <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-accent/80 to-teal-300/60 blur-[2px]" />
            <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/30" />

            {/* floating card 1 */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-4 top-16 w-56 rounded-2xl border border-line bg-ink2/90 p-5 shadow-2xl backdrop-blur"
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-muted">
                <TrendingUp className="h-3.5 w-3.5 text-accent" /> Nova Finance
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-accent">+240%</p>
              <p className="text-xs text-muted">Conversion rate after relaunch</p>
              <div className="mt-3 flex h-12 items-end gap-1.5" aria-hidden>
                {[35, 55, 42, 70, 62, 90, 100].map((h, i) => (
                  <motion.span
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 1.2 + i * 0.08, duration: 0.5 }}
                    className="w-full origin-bottom rounded-sm bg-accent/70"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </motion.div>

            {/* floating card 2 */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="absolute -right-2 bottom-14 w-52 rounded-2xl border border-line bg-ink2/90 p-5 shadow-2xl backdrop-blur"
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-muted">
                <MousePointerClick className="h-3.5 w-3.5 text-teal-300" /> Travelhub
              </div>
              <p className="mt-2 font-display text-2xl font-bold">1.2M</p>
              <p className="text-xs text-muted">Monthly visitors</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-teal-300" />
                <span className="h-2 w-2 rounded-full bg-accent/80" />
                <span className="h-2 w-2 rounded-full bg-rose-300/80" />
                <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-accent">
                  Live <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </motion.div>

            {/* orbiting badge */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute -bottom-2 left-10"
            >
              <svg width="96" height="96" viewBox="0 0 96 96" className="opacity-80">
                <defs>
                  <path id="circlePath" d="M48,48 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                </defs>
                <text className="fill-muted text-[9.5px] font-semibold uppercase" style={{ letterSpacing: '2.5px' }}>
                  <textPath href="#circlePath">creative studio — digital agency — </textPath>
                </text>
              </svg>
              <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
