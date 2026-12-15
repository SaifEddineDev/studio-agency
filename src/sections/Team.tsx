import { motion } from 'framer-motion'
import { Linkedin, Dribbble, Github } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { team } from '../data/team'

const socials = [
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Dribbble, label: 'Dribbble' },
  { icon: Github, label: 'GitHub' },
]

export function Team() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32" aria-label="Team">
      <SectionHeading kicker="Meet the team" title="The people behind the work." />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, i) => (
          <motion.article
            key={member.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
            className="group"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-ink3 to-ink2">
              {/* Portrait placeholder — replace with <img> of a real portrait */}
              <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-40 transition-opacity duration-500 group-hover:opacity-60`} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-7xl font-bold text-paper/25 transition-transform duration-700 ease-out-expo group-hover:scale-110">
                  {member.initials}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex translate-y-3 justify-center gap-3 pb-5 opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                {socials.map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#contact"
                    aria-label={`${member.name} on ${label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 bg-ink/70 text-paper/80 backdrop-blur transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                ))}
              </div>
            </div>
            <h3 className="mt-5 font-display text-lg font-bold tracking-tight">{member.name}</h3>
            <p className="text-sm text-muted">{member.role}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
