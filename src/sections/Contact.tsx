import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2, Mail, MapPin, AlertCircle } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { site } from '../data/site'

const projectTypes = ['Website', 'Web Application', 'Branding', 'UI/UX', 'E-commerce', 'Other']
const budgets = ['Under $500', '$500 – $1,000', '$1,000 – $3,000', '$3,000+']

interface FormState {
  name: string
  email: string
  company: string
  type: string
  budget: string
  message: string
}

const initial: FormState = { name: '', email: '', company: '', type: '', budget: '', message: '' }

const inputCls =
  'w-full rounded-xl border border-line bg-ink px-4 py-3.5 text-sm text-paper placeholder:text-muted/50 transition-colors focus:border-accent/60 focus:outline-none'

export function Contact() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const set = (key: keyof FormState) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const validate = (): boolean => {
    const er: Partial<FormState> = {}
    if (form.name.trim().length < 2) er.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Please enter a valid email.'
    if (!form.type) er.type = 'Please select a project type.'
    if (!form.budget) er.budget = 'Please select a budget.'
    if (form.message.trim().length < 10) er.message = 'Tell us a bit more (min. 10 characters).'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) {
      setStatus('error')
      return
    }
    setStatus('loading')
    setTimeout(() => {
      setStatus('success')
      setForm(initial)
      setTimeout(() => setStatus('idle'), 4500)
    }, 1200)
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32" aria-label="Contact">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading kicker="Contact" title="Let's work together." subtitle="Tell us where you want to go — we'll figure out how to get there." />
          <div className="mt-12 space-y-6">
            <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:text-accent">
                <Mail className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Email</p>
                <p className="text-sm font-semibold transition-colors group-hover:text-accent">{site.email}</p>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-paper/80">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Location</p>
                <p className="text-sm font-semibold">{site.location}</p>
              </div>
            </div>
          </div>
          <div className="mt-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Follow us</p>
            <ul className="flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={submit} noValidate className="relative rounded-2xl border border-line bg-ink2 p-7 sm:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-muted">Name *</label>
                <input id="name" type="text" value={form.name} onChange={set('name')} placeholder="Jane Doe" className={inputCls} aria-invalid={!!errors.name} />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-muted">Email *</label>
                <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="jane@company.com" className={inputCls} aria-invalid={!!errors.email} />
                {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="company" className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-muted">Company</label>
                <input id="company" type="text" value={form.company} onChange={set('company')} placeholder="Company Inc." className={inputCls} />
              </div>
              <div>
                <label htmlFor="type" className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-muted">Project type *</label>
                <select id="type" value={form.type} onChange={set('type')} className={`${inputCls} appearance-none ${form.type ? '' : 'text-muted/60'}`} aria-invalid={!!errors.type}>
                  <option value="" disabled>Select a type</option>
                  {projectTypes.map((t) => <option key={t} value={t} className="bg-ink">{t}</option>)}
                </select>
                {errors.type && <p className="mt-1.5 text-xs text-red-400">{errors.type}</p>}
              </div>
              <div className="sm:col-span-2">
                <fieldset aria-invalid={!!errors.budget}>
                  <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-muted">Budget *</legend>
                  <div className="flex flex-wrap gap-2.5">
                    {budgets.map((b) => (
                      <label
                        key={b}
                        className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                          form.budget === b ? 'border-accent bg-accent text-ink' : 'border-line text-paper/80 hover:border-paper/40'
                        }`}
                      >
                        <input type="radio" name="budget" value={b} checked={form.budget === b} onChange={set('budget')} className="sr-only" />
                        {b}
                      </label>
                    ))}
                  </div>
                  {errors.budget && <p className="mt-1.5 text-xs text-red-400">{errors.budget}</p>}
                </fieldset>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-muted">Message *</label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={set('message')}
                  placeholder="Tell us about your project, goals and timeline…"
                  className={`${inputCls} resize-none`}
                  aria-invalid={!!errors.message}
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(215,255,62,0.35)] disabled:pointer-events-none disabled:opacity-70"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
              <AnimatePresence>
                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent"
                    role="status"
                  >
                    <Check className="h-4 w-4" aria-hidden /> Message sent — we&apos;ll reply within 24 hours.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-red-400"
                    role="alert"
                  >
                    <AlertCircle className="h-4 w-4" aria-hidden /> Please fix the highlighted fields.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
