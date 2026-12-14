export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  tone = 'light',
  headingId,
  as: Heading = 'h2',
  className = '',
}) {
  const isDark = tone === 'dark'
  const isCentered = align === 'center'

  return (
    <div
      className={`flex flex-col gap-5 ${
        action ? 'lg:flex-row lg:items-end lg:justify-between' : ''
      } ${className}`}
    >
      <div className={`max-w-2xl ${isCentered ? 'mx-auto text-center' : ''}`}>
        {eyebrow && (
          <p className={`eyebrow ${isDark ? 'text-brand-300' : 'text-brand-600'}`}>
            {eyebrow}
          </p>
        )}

        <Heading
          id={headingId}
          className={`mt-2.5 text-2xl font-semibold leading-[1.18] tracking-[-0.02em] sm:text-3xl lg:text-[38px] ${
            isDark ? 'text-white' : 'text-navy-900'
          }`}
        >
          {title}
        </Heading>

        {description && (
          <p
            className={`mt-3 text-[15px] leading-7 sm:text-base ${
              isDark ? 'text-slate-300' : 'text-ink-2'
            } ${isCentered ? 'mx-auto' : ''}`}
          >
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
