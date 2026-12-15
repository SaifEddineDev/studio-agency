import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { services } from '../data/services'

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32" aria-label="Services">
      <SectionHeading
        kicker="What we do"
        title="Capabilities that cover the full journey."
        subtitle="From strategy to launch, we create digital experiences designed to make an impact."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
            className="group relative flex flex-col rounded-2xl border border-line bg-ink2 p-7 transition-all duration-500 ease-out-expo hover:-translate-y-2 hover:border-accent/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
          >
            <span
              aria-hidden
              className="absolute inset-x-7 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
            />
            <div className="flex items-start justify-between">
              <span className="font-display text-sm font-semibold text-muted">{service.number}</span>
              <service.icon className="h-6 w-6 text-accent" aria-hidden />
            </div>
            <h3 className="mt-10 font-display text-xl font-bold tracking-tight">{service.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>
            <div className="mt-8 flex items-center gap-2 text-sm font-semibold">
              <span className="text-accent opacity-0 transition-all duration-300 group-hover:opacity-100">Learn more</span>
              <ArrowUpRight className="h-4 w-4 -translate-x-2 text-accent opacity-0 transition-all duration-300 ease-out-expo group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
