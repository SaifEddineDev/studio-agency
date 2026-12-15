import { motion } from 'framer-motion'
import type { Project } from '../data/projects'

/**
 * Abstract SVG "cover art" per project — no stock imagery needed.
 * Swap this for real screenshots by rendering <img> with the same container.
 */
export function ProjectVisual({ project, className = '' }: { project: Project; className?: string }) {
  const id = `g-${project.slug}`
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: project.accentSoft }}>
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <radialGradient id={id} cx="30%" cy="30%" r="80%">
            <stop offset="0%" stopColor={project.accent} stopOpacity="0.55" />
            <stop offset="100%" stopColor={project.accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={project.accentSoft} />
        <circle cx="120" cy="90" r="150" fill={`url(#${id})`} />
        <circle cx="300" cy="230" r="110" fill={`url(#${id})`} opacity="0.7" />
        <g stroke={project.accent} strokeOpacity="0.35" fill="none">
          <circle cx="200" cy="150" r="95" strokeDasharray="3 7" />
          <circle cx="200" cy="150" r="60" />
        </g>
        <circle cx="200" cy="150" r="26" fill={project.accent} fillOpacity="0.9" />
        <rect x="30" y="235" width="120" height="8" rx="4" fill={project.accent} fillOpacity="0.5" />
        <rect x="30" y="250" width="72" height="8" rx="4" fill={project.accent} fillOpacity="0.25" />
      </svg>
      <motion.span
        aria-hidden
        className="absolute bottom-4 right-5 font-display text-6xl font-bold text-paper/10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        {project.year}
      </motion.span>
    </div>
  )
}
