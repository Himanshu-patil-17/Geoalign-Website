import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Container from './ui/Container'

export default function PageHeader({ eyebrow, title, description, breadcrumbLabel }) {
  return (
    <section className="relative overflow-hidden border-b border-navy-800 bg-navy-900 py-12 text-white sm:py-16 lg:py-20">
      <div aria-hidden="true" className="engineering-grid absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-950/70 via-navy-900/30 to-transparent"
      />

      <Container className="relative">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-brand-200">
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
          <span className="font-medium text-white">{breadcrumbLabel || title}</span>
        </nav>

        <div className="mt-6 max-w-3xl">
          {eyebrow && (
            <p className="eyebrow text-brand-300">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">{description}</p>
          )}
        </div>
      </Container>
    </section>
  )
}
