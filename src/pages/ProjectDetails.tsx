import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { ProjectVisual } from '../components/ProjectVisual'
import { projects } from '../data/projects'

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>()
  const index = projects.findIndex((p) => p.slug === slug)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    setLoaded(true)
  }, [slug])

  if (index === -1) return <Navigate to="/" replace />
  const project = projects[index]
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: loaded ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      aria-label={`Project: ${project.title}`}
    >
      {/* hero */}
      <section className="relative overflow-hidden pt-36 lg:pt-44">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-[480px] w-[480px] rounded-full blur-[140px]" style={{ backgroundColor: project.accentSoft }} />
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              to="/#work"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
              Back to work
            </Link>
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: project.accent }}>
              {project.category}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
              {project.title}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid gap-px overflow-hidden rounded-t-2xl border border-b-0 border-line bg-line sm:grid-cols-3"
          >
            {[
              { label: 'Client', value: project.client },
              { label: 'Year', value: project.year },
              { label: 'Scope', value: project.category },
            ].map((meta) => (
              <div key={meta.label} className="bg-ink2 px-8 py-6">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">{meta.label}</p>
                <p className="mt-1.5 font-display text-lg font-semibold">{meta.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* main visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-7xl px-6 lg:px-10"
      >
        <ProjectVisual project={project} className="aspect-[16/8] w-full rounded-b-2xl border border-t-0 border-line" />
      </motion.div>

      {/* body */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Overview</h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{project.description}</p>

            <h3 className="mt-12 font-display text-xl font-bold">The challenge</h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{project.challenge}</p>

            <h3 className="mt-10 font-display text-xl font-bold">The solution</h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{project.solution}</p>

            <h3 className="mt-12 font-display text-xl font-bold">Technologies</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <li key={tech} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-paper/80">
                  {tech}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-line bg-ink2 p-8">
              <h3 className="font-display text-xl font-bold">Results</h3>
              <ul className="mt-6 space-y-5">
                {project.results.map((r) => (
                  <li key={r.label} className="flex items-center gap-4">
                    <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: project.accent }} aria-hidden />
                    <span className="font-display text-2xl font-bold">{r.value}</span>
                    <span className="text-sm text-muted">{r.label}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                style={{ color: project.accent }}
              >
                Start a similar project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
            </div>
          </motion.aside>
        </div>

        {/* prev / next */}
        <nav className="mt-24 grid gap-4 sm:grid-cols-2" aria-label="Project navigation">
          {[
            { p: prev, label: 'Previous project', icon: ArrowLeft, align: 'text-left' },
            { p: next, label: 'Next project', icon: ArrowRight, align: 'text-right sm:ml-auto' },
          ].map(({ p, label, icon: Icon, align }) => (
            <Link
              key={label}
              to={`/work/${p.slug}`}
              className={`group rounded-2xl border border-line bg-ink2 p-7 transition-colors hover:border-paper/30 ${align}`}
            >
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {label} <Icon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-125" aria-hidden />
              </p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-accent">{p.title}</p>
            </Link>
          ))}
        </nav>
      </section>
    </motion.main>
  )
}
