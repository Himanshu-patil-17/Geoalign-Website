import { ArrowRight, Phone } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import { CONTACT_INFO } from '../utils/whatsapp'

export default function CTASection({ onRequestQuote, tone = 'tint' }) {
  return (
    <Section aria-labelledby="cta-heading" tone={tone} className="border-t border-line">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow text-brand-600">Request a quotation</p>
        <h2
          id="cta-heading"
          className="mt-2.5 text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-navy-900 sm:text-3xl lg:text-[38px]"
        >
          Have a component, fixture, or assembly to inspect?
        </h2>
        <p className="mt-3.5 text-base leading-7 text-ink-2">
          Share your part details, tolerance scope, and plant location to plan an on-site visit.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button onClick={() => onRequestQuote?.()} size="lg" className="w-full sm:w-auto">
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            href={CONTACT_INFO.primaryPhoneHref}
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
          >
            <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
            {CONTACT_INFO.primaryPhone}
          </Button>
        </div>
      </div>
    </Section>
  )
}
