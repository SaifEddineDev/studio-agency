import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { testimonials } from '../data/testimonials'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = useCallback((dir: number) => {
    setDirection(dir)
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    const t = setInterval(() => go(1), 7000)
    return () => clearInterval(t)
  }, [go, index])

  const t = testimonials[index]

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32" aria-label="Testimonials">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading kicker="Testimonials" title="What our clients say." />
          <div className="mt-10 flex items-center gap-3">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowRight className="h-5 w-5" aria-hidden />
            </button>
            <div className="ml-4 flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1)
                    setIndex(i)
                  }}
                  className={`h-1.5 rounded-full transition-all duration-400 ${i === index ? 'w-8 bg-accent' : 'w-3 bg-paper/20 hover:bg-paper/40'}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-line bg-ink2 p-8 sm:p-12 lg:col-span-8">
          <span aria-hidden className="absolute -top-6 left-8 font-display text-[9rem] font-bold text-accent/10 select-none">
            &ldquo;
          </span>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full flex-col justify-between gap-10"
            >
              <div>
                <div className="ml-20 flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-6 max-w-2xl font-display text-xl font-medium leading-relaxed tracking-tight sm:text-2xl">
                  {t.quote}
                </blockquote>
              </div>
              <figcaption className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-teal-400/20 font-display text-sm font-bold">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-sm text-muted">
                    {t.position} — {t.company}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
