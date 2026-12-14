import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Container from './ui/Container'

export default function PageHeader({ eyebrow, title, description, breadcrumbLabel }) {
  return (
    <section className="border-b border-line bg-brand-50 py-10 sm:py-14 lg:py-16">
      <Container>
        <div className="max-w-3xl text-left">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-ink-muted"
          >
            <Link
              to="/"
              className="inline-flex min-h-9 items-center py-1 transition-colors hover:text-brand-600"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
            <span className="font-medium text-navy-900">{breadcrumbLabel || title}</span>
          </nav>

          {eyebrow && <p className="eyebrow font-bold mt-3 text-brand-600">{eyebrow}</p>}

          <h1 className="mt-2 text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-navy-900 min-[375px]:text-3xl sm:text-4xl lg:text-[42px]">
            {title}
          </h1>

          {description && (
            <p className="mt-3.5 max-w-2xl text-[15px] leading-7 text-ink-2 sm:text-base">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  )
}
