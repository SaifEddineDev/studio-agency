import { Reveal } from './Reveal'

interface SectionHeadingProps {
  kicker: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ kicker, title, subtitle, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      <Reveal>
        <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          {align === 'center' ? (
            <span className="mx-auto flex items-center gap-3">
              <span className="h-px w-8 bg-accent/50" aria-hidden />
              {kicker}
              <span className="h-px w-8 bg-accent/50" aria-hidden />
            </span>
          ) : (
            <>
              <span className="h-px w-8 bg-accent/50" aria-hidden />
              {kicker}
            </>
          )}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16}>
          <p className={`mt-5 max-w-xl text-base leading-relaxed text-muted ${align === 'center' ? 'mx-auto' : ''}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  )
}
