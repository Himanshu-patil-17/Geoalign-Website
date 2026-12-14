import Container from './Container'

const TONES = {
  white: 'bg-white',
  surface: 'bg-surface',
  tint: 'bg-brand-50',
  navy: 'bg-navy-900 text-slate-200',
  transparent: '',
}

export default function Section({
  as: Tag = 'section',
  id,
  tone = 'white',
  className = '',
  innerClassName = '',
  container = true,
  children,
  ...props
}) {
  return (
    <Tag
      id={id}
      className={`py-12 sm:py-16 lg:py-20 ${TONES[tone] ?? TONES.white} ${className}`}
      {...props}
    >
      {container ? <Container className={innerClassName}>{children}</Container> : children}
    </Tag>
  )
}
