import Container from './Container'

const TONES = {
  white: 'bg-white',
  surface: 'bg-surface',
  navy: 'bg-navy-900 text-slate-300',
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
      className={`py-16 sm:py-20 lg:py-24 ${TONES[tone] ?? TONES.white} ${className}`}
      {...props}
    >
      {container ? <Container className={innerClassName}>{children}</Container> : children}
    </Tag>
  )
}
