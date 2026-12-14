import { Link } from 'react-router-dom'

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium text-center leading-snug transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60'

const VARIANTS = {
  primary:
    'bg-brand-500 text-white hover:bg-brand-600 focus-visible:ring-brand-500',
  secondary:
    'bg-navy-900 text-white hover:bg-navy-800 focus-visible:ring-navy-900',
  outline:
    'border border-slate-300 bg-white text-navy-900 hover:border-slate-400 hover:bg-surface focus-visible:ring-brand-500',
  ghost:
    'text-brand-600 hover:bg-brand-50 hover:text-navy-900 focus-visible:ring-brand-500',
  'on-dark':
    'bg-white text-navy-900 hover:bg-slate-100 focus-visible:ring-white focus-visible:ring-offset-navy-900',
  'outline-dark':
    'border border-white/30 bg-white/5 text-white hover:border-white/55 hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-navy-900',
  whatsapp:
    'bg-green-700 text-white hover:bg-green-800 focus-visible:ring-green-700',
  'whatsapp-soft':
    'border border-green-200 bg-green-50 text-green-700 hover:border-green-300 hover:bg-green-100 focus-visible:ring-green-700',
}

const SIZES = {
  sm: 'min-h-11 px-3.5 py-2 text-sm sm:min-h-9 sm:py-1.5 sm:text-[13px]',
  md: 'min-h-11 px-5 py-2.5 text-sm',
  lg: 'min-h-12 px-6 py-3 text-[15px]',
  icon: 'h-11 w-11',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  children,
  ...props
}) {
  const classes = `${BASE} ${VARIANTS[variant] ?? VARIANTS.primary} ${
    SIZES[size] ?? SIZES.md
  } ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
