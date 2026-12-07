import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import SectionHeader from './ui/SectionHeader'
import { CONTACT_INFO } from '../utils/whatsapp'

export default function CTASection({ onRequestQuote }) {
  return (
    <Section aria-labelledby="cta-heading" className="border-t border-line" tone="white">
      <SectionHeader
        tone="light"
        eyebrow="Request a quotation"
        headingId="cta-heading"
        title="Have a measurement requirement?"
        description="Share the component, fixture or assembly details and connect with our team to discuss a suitable on-site measurement plan."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => onRequestQuote?.()} size="lg">
              Request a quotation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="outline" size="lg">
              Contact our team
            </Button>
          </div>
        }
      />

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-200 pt-6 text-sm text-slate-600">
        <a
          href={CONTACT_INFO.primaryPhoneHref}
          className="inline-flex items-center gap-2 transition-colors hover:text-navy-900"
        >
          <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
          {CONTACT_INFO.primaryPhone}
        </a>
        <a
          href={CONTACT_INFO.emailHref}
          className="inline-flex items-center gap-2 transition-colors hover:text-navy-900"
        >
          <Mail className="h-4 w-4 text-brand-600" aria-hidden="true" />
          {CONTACT_INFO.email}
        </a>
        <span className="inline-flex items-center gap-2">
          <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
          {CONTACT_INFO.coverage} · On-site service
        </span>
      </div>
    </Section>
  )
}
