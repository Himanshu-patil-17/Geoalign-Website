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
        description="Connect directly with GeoAlign Metrology Services for on-site FARO CMM inspection, 3D laser scanning and quotation requests across India."
      />

      <Section tone="surface" className="border-t border-line">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="eyebrow text-brand-600">
                Direct communication
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.01em] text-navy-900">
                Talk to our metrology team.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Reach out by phone, WhatsApp or email with component drawings, fixture counts or
                plant scheduling requirements.
              </p>

              <ul className="mt-7 space-y-4 border-t border-slate-200 pt-6">
                {CONTACT_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                          {item.label}
                        </span>
                        {item.href ? (
                          <a
                            href={item.href}
                            className={`font-semibold text-navy-900 transition-colors hover:text-brand-600 ${
                              item.breakAll ? 'break-all' : ''
                            }`}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="font-semibold text-navy-900">{item.value}</span>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-7 border-t border-slate-200 pt-6">
                <Button
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  className="w-full"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  Chat directly on WhatsApp
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
              <p className="eyebrow text-brand-600">
                Quotation request
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.01em] text-navy-900">
                Request an on-site inspection quote.
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Add your measurement details and send the enquiry directly through WhatsApp or
                email.
              </p>

              <div className="mt-7">
                <InquiryForm
                  key={initialTopic || 'contact'}
                  initialTopic={initialTopic}
                  idPrefix="contact"
                  showPhone
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
