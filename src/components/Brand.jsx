import markDark from '../assets/brand/geoalign-mark.png'
import markLight from '../assets/brand/geoalign-mark-light.png'

export default function Brand({ variant = 'on-light', compact = false, className = '' }) {
  const onDark = variant === 'on-dark'
  const mark = onDark ? markLight : markDark

  return (
    <span className={`inline-flex items-center ${compact ? 'gap-2' : 'gap-2.5 sm:gap-3'} ${className}`}>
      <img
        src={mark}
        alt=""
        aria-hidden="true"
        className={`w-auto shrink-0 object-contain ${compact ? 'h-7 sm:h-8' : 'h-9 sm:h-10'}`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-semibold ${
            compact
              ? 'text-sm tracking-[0.09em] sm:text-[15px]'
              : 'text-base tracking-[0.11em] sm:text-[17px]'
          } ${onDark ? 'text-white' : 'text-navy-900'}`}
        >
          GEOALIGN
        </span>
        <span
          className={`mt-1 font-medium ${
            compact
              ? 'text-[9.5px] tracking-[0.12em] sm:text-[10px] sm:tracking-[0.16em]'
              : 'text-[10px] tracking-[0.18em] sm:text-[11px]'
          } ${onDark ? 'text-brand-200' : 'text-ink-muted'}`}
        >
          METROLOGY SERVICES
        </span>
      </span>
    </span>
  )
}
