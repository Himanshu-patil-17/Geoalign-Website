import { useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import Button from './ui/Button'
import WhatsAppIcon from './WhatsAppIcon'
import { SERVICES_DATA, EQUIPMENT_DATA } from '../data/siteData'
import { CONTACT_INFO, buildWhatsAppUrl, buildMailtoUrl } from '../utils/whatsapp'

const ENQUIRY_OPTIONS = [
  ...SERVICES_DATA.map((service) => service.title),
  ...EQUIPMENT_DATA.map((equipment) => equipment.quoteSubject || `${equipment.name} Inspection`),
  'General Metrology Enquiry',
]

export default function InquiryForm({
  initialTopic = '',
  idPrefix = 'inquiry',
  compact = false,
  showPhone = true,
}) {
  const enquiryOptions =
    initialTopic && !ENQUIRY_OPTIONS.includes(initialTopic)
      ? [initialTopic, ...ENQUIRY_OPTIONS]
      : ENQUIRY_OPTIONS

  const [selectedService, setSelectedService] = useState(initialTopic || ENQUIRY_OPTIONS[0])
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [notes, setNotes] = useState('')

  const formattedMessage = [
    'Hello GeoAlign Metrology Services,',
    `I would like to request a quotation for: ${selectedService}.`,
    name ? `Name: ${name}` : null,
    company ? `Company: ${company}` : null,
    phone ? `Contact Number: ${phone}` : null,
    city ? `Plant Location: ${city}` : null,
    notes ? `Requirement Details: ${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  const whatsappHref = buildWhatsAppUrl(formattedMessage)
  const emailHref = buildMailtoUrl({
    subject: `Inspection Quote Request – ${selectedService}`,
    body: formattedMessage,
  })

  return (
    <div className={compact ? 'space-y-4' : 'space-y-5'}>
      <div>
        <label htmlFor={`${idPrefix}-service`} className="field-label">
          Service or equipment required
        </label>
        <select
          id={`${idPrefix}-service`}
          value={selectedService}
          onChange={(event) => setSelectedService(event.target.value)}
          className="field-control"
        >
          {enquiryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-name`} className="field-label">
            Your name
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Full name"
            className="field-control"
          />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-company`} className="field-label">
            Company
          </label>
          <input
            id={`${idPrefix}-company`}
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            placeholder="Company name"
            className="field-control"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {showPhone && (
          <div>
            <label htmlFor={`${idPrefix}-phone`} className="field-label">
              Phone number
            </label>
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+91"
              className="field-control"
            />
          </div>
        )}
        <div className={showPhone ? '' : 'sm:col-span-2'}>
          <label htmlFor={`${idPrefix}-city`} className="field-label">
            Plant location
          </label>
          <input
            id={`${idPrefix}-city`}
            type="text"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="City or industrial area"
            className="field-control"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-notes`} className="field-label">
          Inspection scope
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          rows={compact ? 3 : 4}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Component, fixture or assembly details, approximate size and preferred inspection dates."
          className="field-control resize-y"
        />
      </div>

      <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
        <Button
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="whatsapp"
          className="flex-1"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          Send via WhatsApp
        </Button>
        <Button href={emailHref} variant="outline" className="flex-1">
          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
          Send via email
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs text-slate-500">
        <span>Your details only pre-fill the message — nothing is stored.</span>
        <a
          href={CONTACT_INFO.primaryPhoneHref}
          className="inline-flex items-center gap-1.5 font-semibold text-navy-900 transition-colors hover:text-brand-600"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          {CONTACT_INFO.primaryPhone}
        </a>
      </div>
    </div>
  )
}
