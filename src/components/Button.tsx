import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { MagneticButton } from './MagneticButton'

interface ButtonProps {
  to?: string
  href?: string
  onClick?: () => void
  children: ReactNode
  variant?: 'primary' | 'ghost'
  withArrow?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
  ariaLabel?: string
}

export function Button({
  to,
  href,
  onClick,
  children,
  variant = 'primary',
  withArrow = false,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
}: ButtonProps) {
  const base =
    'group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 ease-out-expo'
  const styles =
    variant === 'primary'
      ? 'bg-accent text-ink hover:shadow-[0_8px_40px_rgba(215,255,62,0.35)] hover:-translate-y-0.5 active:translate-y-0'
      : 'border border-line text-paper hover:border-paper/40 hover:-translate-y-0.5'

  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1.5"
          aria-hidden
        />
      )}
    </>
  )

  if (to) {
    return (
      <MagneticButton>
        <Link to={to} className={`${base} ${styles} ${className}`} aria-label={ariaLabel}>
          {inner}
        </Link>
      </MagneticButton>
    )
  }
  if (href) {
    return (
      <MagneticButton>
        <a href={href} className={`${base} ${styles} ${className}`} aria-label={ariaLabel}>
          {inner}
        </a>
      </MagneticButton>
    )
  }
  return (
    <MagneticButton>
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        className={`${base} ${styles} disabled:opacity-60 disabled:pointer-events-none ${className}`}
      >
        {inner}
      </button>
    </MagneticButton>
  )
}
