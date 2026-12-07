import markDark from '../assets/brand/geoalign-mark.png'
import markLight from '../assets/brand/geoalign-mark-light.png'

export default function Brand({ variant = 'on-light', compact = false, className = '' }) {
  const onDark = variant === 'on-dark'
  const mark = onDark ? markLight : markDark

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <img
        src={mark}
        alt=""
        aria-hidden="true"
        className={`w-auto shrink-0 object-contain ${compact ? 'h-8' : 'h-10 sm:h-11'}`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-[0.12em] ${
            compact ? 'text-[15px]' : 'text-[17px] sm:text-lg'
          } ${onDark ? 'text-white' : 'text-navy-900'}`}
        >
          GEOALIGN
        </span>
        <span
          className={`mt-1 font-semibold tracking-[0.24em] ${
            compact ? 'text-[7px]' : 'text-[8px] sm:text-[9px]'
          } ${onDark ? 'text-brand-200' : 'text-slate-500'}`}
        >
          METROLOGY SERVICES
        </span>
      </span>
    </span>
  )
}
