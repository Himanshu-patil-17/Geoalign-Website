import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone, User } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import InquiryForm from '../components/InquiryForm'
import WhatsAppIcon from '../components/WhatsAppIcon'
import Button from '../components/ui/Button'
import Section from '../components/ui/Section'
import { CONTACT_INFO, buildWhatsAppUrl } from '../utils/whatsapp'

const CONTACT_ITEMS = [
  {
    icon: User,
    label: 'Proprietor',
    value: CONTACT_INFO.owner,
  },
  {
    icon: Phone,
    label: 'Primary contact',
    value: CONTACT_INFO.primaryPhone,
    href: CONTACT_INFO.primaryPhoneHref,
  },
  {
    icon: Phone,
    label: 'Secondary contact',
    value: CONTACT_INFO.secondaryPhone,
    href: CONTACT_INFO.secondaryPhoneHref,
  },
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT_INFO.email,
    href: CONTACT_INFO.emailHref,
    breakAll: true,
  },
  {
    icon: Clock,
    label: 'Working days',
    value: CONTACT_INFO.workingDays,
  },
  {
    icon: MapPin,
    label: 'Service coverage',
    value: `${CONTACT_INFO.coverage} · On-site`,
  },
]

export default function Contact() {
  const location = useLocation()
  const initialTopic = location.state?.quoteTopic || ''

  useEffect(() => {
    document.title = 'Contact & Request a Quote | GeoAlign Metrology Services'
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="Contact GeoAlign"
        breadcrumbLabel="Contact"
        title="Discuss your measurement requirement."
        description="Connect directly with GeoAlign Metrology Services for on-site FARO CMM inspection, 3D laser scanning, and quotation requests across India."
      />

      <Section tone="surface">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="h-full rounded-xl border border-line bg-white p-5 sm:p-8">
              <p className="eyebrow text-brand-600">Direct communication</p>
              <h2 className="mt-2.5 text-xl font-semibold tracking-[-0.015em] text-navy-900 sm:text-2xl">
                Talk to our metrology team.
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink-2">
                Reach out by phone, WhatsApp, or email with component drawings, fixture counts, or
                plant scheduling requirements.
              </p>

              <ul className="mt-6 space-y-4 border-t border-line pt-6 sm:mt-7">
                {CONTACT_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
                          {item.label}
                        </span>
                        {item.href ? (
                          <a
                            href={item.href}
                            className={`inline-flex min-h-9 items-center font-semibold text-navy-900 transition-colors hover:text-brand-600 ${
                              item.breakAll ? 'break-all' : ''
                            }`}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="inline-flex min-h-9 items-center font-semibold text-navy-900">
                            {item.value}
                          </span>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-6 border-t border-line pt-6 sm:mt-7">
                <Button
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  className="w-full"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  Chat on WhatsApp
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-line bg-white p-5 sm:p-8 lg:p-10">
              <p className="eyebrow text-brand-600">Quotation request</p>
              <h2 className="mt-2.5 text-xl font-semibold tracking-[-0.015em] text-navy-900 sm:text-2xl">
                Request an on-site inspection quote.
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink-2">
                Add your measurement details and send the enquiry directly through WhatsApp or
                email.
              </p>

              <div className="mt-6 sm:mt-7">
                <InquiryForm
                  key={initialTopic || 'contact'}
                  initialTopic={initialTopic}
                  idPrefix="contact"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
