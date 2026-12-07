import { Link } from 'react-router-dom'

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold text-center leading-snug transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60'

const VARIANTS = {
  primary:
    'bg-brand-500 text-white shadow-sm hover:bg-brand-600 focus-visible:ring-brand-500',
  secondary:
    'bg-navy-900 text-white shadow-sm hover:bg-navy-800 focus-visible:ring-navy-900',
  outline:
    'border border-slate-300 bg-white text-navy-900 hover:border-slate-400 hover:bg-slate-50 focus-visible:ring-brand-500',
  ghost:
    'text-brand-600 hover:bg-brand-50 hover:text-navy-900 focus-visible:ring-brand-500',
  'on-dark':
    'bg-white text-navy-900 shadow-sm hover:bg-slate-100 focus-visible:ring-white focus-visible:ring-offset-navy-900',
  'outline-dark':
    'border border-white/30 bg-white/5 text-white hover:border-white/60 hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-navy-900',
  whatsapp:
    'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 focus-visible:ring-emerald-600',
  'whatsapp-soft':
    'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300 hover:bg-emerald-100 focus-visible:ring-emerald-600',
}

const SIZES = {
  sm: 'min-h-9 px-3.5 py-1.5 text-[13px]',
  md: 'min-h-11 px-5 py-2 text-sm',
  lg: 'min-h-12 px-6 py-2.5 text-[15px]',
  icon: 'h-10 w-10',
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
