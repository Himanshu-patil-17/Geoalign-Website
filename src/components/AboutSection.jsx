import { ArrowRight } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import { ABOUT_DATA } from '../data/siteData'

export default function AboutSection({ onRequestQuote }) {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="eyebrow text-brand-600">
            {ABOUT_DATA.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-navy-900 sm:text-4xl">
            {ABOUT_DATA.heading}
          </h2>

          <p className="mt-6 text-base leading-7 text-slate-600">{ABOUT_DATA.description}</p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">
            {ABOUT_DATA.supportingParagraph}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-slate-200 py-5 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
                Equipment deployed
              </dt>
              <dd className="mt-1 text-sm text-slate-600">
                FARO Portable CMM Arms and Laser Trackers
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
                Service focus
              </dt>
              <dd className="mt-1 text-sm text-slate-600">
                Fixtures, tooling, components and assemblies
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button to="/services">
              Explore our services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="ghost" onClick={() => onRequestQuote?.()}>
              Discuss an inspection requirement
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="aspect-[4/3] w-full overflow-hidden bg-navy-900 lg:aspect-[5/5]">
              <img
                src={ABOUT_DATA.image}
                alt={ABOUT_DATA.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-slate-200 px-4 py-3 text-xs">
              <span className="font-medium text-navy-900">
                On-site FARO CMM measurement and CAD comparison
              </span>
              <span className="hidden text-slate-500 sm:inline">Shop-floor metrology</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </Section>
  )
}
