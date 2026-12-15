import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectVisual } from '../components/ProjectVisual'
import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32" aria-label="Selected work">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          kicker="Selected work"
          title="Work that speaks for itself."
          subtitle="A selection of projects we've designed and developed."
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Link
            to="/work/nova-finance"
            className="group hidden items-center gap-2 text-sm font-semibold text-paper/80 transition-colors hover:text-accent lg:inline-flex"
          >
            View all projects
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </motion.div>
      </div>

      <div className="mt-14 grid items-stretch gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group h-full"
          >
            <Link
              to={`/work/${project.slug}`}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink2 transition-colors duration-500 hover:border-paper/25"
              aria-label={`View project: ${project.title}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <ProjectVisual
                  project={project}
                  className="h-full min-h-[260px] w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute right-5 top-5 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-accent text-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </span>
                <span className="absolute left-5 top-5 rounded-full border border-paper/20 bg-ink/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest backdrop-blur">
                  {project.category}
                </span>
              </div>
              <div className="flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    Project 0{i + 1} — {project.year}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight transition-colors duration-300 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-1 max-w-md text-sm text-muted">{project.description}</p>
                </div>
                <span className="shrink-0 pb-1 font-display text-sm font-semibold text-muted transition-colors group-hover:text-accent">
                  View
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
