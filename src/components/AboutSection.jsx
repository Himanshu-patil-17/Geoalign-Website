import { ArrowRight } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import { ABOUT_DATA } from '../data/siteData'

export default function AboutSection({ onRequestQuote, tone = 'white' }) {
  return (
    <Section id="about" tone={tone} className="border-b border-line">
      <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <figure className="overflow-hidden rounded-xl border border-line bg-white">
            <div className="aspect-[16/11] w-full overflow-hidden bg-navy-900 lg:aspect-[5/4]">
              <img
                src={ABOUT_DATA.image}
                alt={ABOUT_DATA.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-line bg-surface px-4 py-3 text-xs text-navy-900">
              <span className="font-medium">
                On-site FARO CMM measurement and CAD comparison
              </span>
              <span className="hidden text-[11px] font-medium text-ink-muted sm:inline">
                Shop-floor metrology
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <p className="eyebrow text-brand-600">{ABOUT_DATA.eyebrow}</p>
          <h2 className="mt-2.5 text-2xl font-semibold leading-[1.18] tracking-[-0.02em] text-navy-900 sm:text-3xl lg:text-[38px]">
            {ABOUT_DATA.heading}
          </h2>

          <p className="mt-4 text-[15px] leading-7 text-ink-2 sm:mt-5 sm:text-base">
            {ABOUT_DATA.description}
          </p>
          <p className="mt-4 text-[15px] leading-7 text-ink-2 sm:text-base">
            {ABOUT_DATA.supportingParagraph}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <Button to="/services" className="w-full sm:w-auto">
              Explore Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              onClick={() => onRequestQuote?.()}
              className="w-full sm:w-auto"
            >
              Discuss a Requirement
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
