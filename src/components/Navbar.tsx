import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useScrolled } from '../hooks/useScrolled'
import { cn } from '../utils/cn'

const links = [
  { label: 'Home', hash: '', id: 'top' },
  { label: 'Services', hash: 'services' },
  { label: 'Projects', hash: 'work' },
  { label: 'About', hash: 'about' },
  { label: 'Contact', hash: 'contact' },
]

export function Navbar() {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const goTo = (hash: string) => {
    setOpen(false)
    if (hash === 'top') {
      if (onHome) window.scrollTo({ top: 0, behavior: 'smooth' })
      else navigate('/')
      return
    }
    if (onHome) {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(`/#${hash}`)
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={cn(
          'fixed inset-x-0 top-0 z-[70] transition-all duration-500 ease-out-expo',
          scrolled ? 'border-b border-line bg-ink/85 backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <nav
          aria-label="Main navigation"
          className={cn(
            'mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 lg:px-10',
            scrolled ? 'py-3.5' : 'py-6',
          )}
        >
          <button
            onClick={() => goTo('top')}
            className="font-display text-xl font-bold tracking-tight"
            aria-label="Studio — back to top"
          >
            STUDIO<span className="text-accent">.</span>
          </button>

          <ul className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => goTo(link.hash)}
                  className="group relative text-sm font-medium text-paper/80 transition-colors hover:text-paper"
                >
                  {link.label}
                  <span
                    aria-hidden
                    className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out-expo group-hover:w-full"
                  />
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Link
              to="/#contact"
              onClick={(e) => {
                e.preventDefault()
                goTo('contact')
              }}
              className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:border-accent hover:text-accent"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="relative z-[75] flex h-10 w-10 items-center justify-center lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span className="relative block h-3.5 w-6">
              <span
                className={cn(
                  'absolute left-0 top-0 block h-[2px] w-full bg-paper transition-all duration-300 ease-out-expo',
                  open && 'top-1/2 -translate-y-1/2 rotate-45',
                )}
              />
              <span
                className={cn(
                  'absolute bottom-0 left-0 block h-[2px] w-full bg-paper transition-all duration-300 ease-out-expo',
                  open && 'bottom-auto top-1/2 -translate-y-1/2 -rotate-45',
                )}
              />
            </span>
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[72] flex flex-col justify-center bg-ink/97 px-8 backdrop-blur-2xl lg:hidden"
          >
            <ul className="space-y-2">
              {links.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: 0.06 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => goTo(link.hash)}
                    className="flex w-full items-baseline gap-4 py-2 text-left font-display text-4xl font-bold tracking-tight"
                  >
                    <span className="text-sm font-medium text-accent">0{i + 1}</span>
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-12 border-t border-line pt-8 text-sm text-muted"
            >
              <p>hello@studio.com</p>
              <p className="mt-1">Tunis, Tunisia</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
