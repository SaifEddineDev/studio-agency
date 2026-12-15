import { useState, type FormEvent } from 'react'
import { ArrowUp, Check, Loader2 } from 'lucide-react'
import { site } from '../data/site'

export function Footer() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const subscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setState('error')
      return
    }
    setState('loading')
    setTimeout(() => {
      setState('success')
      setEmail('')
      setTimeout(() => setState('idle'), 3000)
    }, 900)
  }

  return (
    <footer className="border-t border-line bg-ink2">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-bold">
              STUDIO<span className="text-accent">.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              A multidisciplinary digital studio designing and developing experiences that make ambitious brands impossible to ignore.
            </p>
            <form onSubmit={subscribe} className="mt-8 max-w-sm" noValidate>
              <label htmlFor="newsletter-email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Newsletter
              </label>
              <div className="flex overflow-hidden rounded-full border border-line bg-ink transition-colors focus-within:border-accent/60">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (state === 'error') setState('idle')
                  }}
                  placeholder="your@email.com"
                  className="w-full bg-transparent px-5 py-3 text-sm text-paper placeholder:text-muted/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 bg-accent px-5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
                  aria-label="Subscribe to newsletter"
                >
                  {state === 'loading' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  ) : state === 'success' ? (
                    <Check className="h-4 w-4" aria-hidden />
                  ) : (
                    'Join'
                  )}
                </button>
              </div>
              {state === 'error' && <p className="mt-2 text-xs text-red-400">Please enter a valid email address.</p>}
              {state === 'success' && <p className="mt-2 text-xs text-accent">You&apos;re on the list. Welcome.</p>}
            </form>
          </div>

          <nav className="lg:col-span-3" aria-label="Footer navigation">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Menu</p>
            <ul className="space-y-2.5 text-sm">
              {['Home', 'Services', 'Projects', 'About', 'Contact'].map((label) => (
                <li key={label}>
                  <a href={`/#${label === 'Home' ? '' : label.toLowerCase()}`} className="text-paper/70 transition-colors hover:text-accent">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Contact</p>
            <a href={`mailto:${site.email}`} className="text-sm text-paper/70 transition-colors hover:text-accent">
              {site.email}
            </a>
            <p className="mt-1.5 text-sm text-muted">{site.location}</p>
            <p className="mb-4 mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Socials</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-paper/70 transition-colors hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 sm:flex-row">
          <p className="text-xs text-muted">© 2026 Studio. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold transition-colors hover:border-accent hover:text-accent"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  )
}
