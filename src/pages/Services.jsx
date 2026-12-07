import { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import CTASection from '../components/CTASection'
import WhatsAppIcon from '../components/WhatsAppIcon'
import Button from '../components/ui/Button'
import Section from '../components/ui/Section'
import SectionHeader from '../components/ui/SectionHeader'
import { SERVICES_DATA } from '../data/siteData'
import { buildWhatsAppUrl } from '../utils/whatsapp'

const SERVICE_SCOPE_EXTRAS = {
  'fixture-gauge-inspection': [
    'Robotic welding fixtures and BIW checking fixtures',
    'Locating pins, datum pads, NC blocks and hydraulic clamps',
    'Periodic fixture calibration, validation and re-qualification',
  ],
  'portable-cmm-inspection': [
    'On-site FARO articulated CMM arm tactile probing',
    'GD&T verification including flatness, concentricity and position',
    'In-process machine bed and assembly line measurements',
  ],
  '3d-scanning-reverse-engineering': [
    'High-density 3D laser scanning for complex surfaces',
    'CAD-to-part colour deviation analysis',
    'Reverse engineering for legacy tooling, dies and components',
  ],
  'heavy-component-inspection': [
    'Automotive vehicle bodies, chassis frames and weldments',
    'Large-volume structural assemblies and machine bases',
    'Inspection without dismantling or shipping oversized parts',
  ],
  'quality-dimensional-verification': [
    'First Article Inspection (FAI) and sample validation',
    'Structured dimensional reports for quality sign-off',
    'Engineering support during tooling trials and line commissioning',
  ],
}

export default function Services() {
  const { requestQuote } = useOutletContext()

  useEffect(() => {
    document.title = 'Services | GeoAlign Metrology Services'
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="Our services"
        breadcrumbLabel="Services"
        title="Inspection and measurement capabilities."
        description="Dimensional inspection and measurement solutions for complex industrial applications across automotive, manufacturing and heavy engineering."
      />

      <Section tone="surface" className="border-t border-line">
        <SectionHeader
          eyebrow="Core service offerings"
          title="On-site metrology solutions built for production."
          description="Each service is delivered around the component, fixture or assembly — with the measurement plan adapted to your facility and inspection requirement."
        />

        <nav aria-label="Service quick links" className="mt-8 flex flex-wrap gap-2">
          {SERVICES_DATA.map((service, index) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-navy-900"
            >
              {String(index + 1).padStart(2, '0')}. {service.title}
            </a>
          ))}
        </nav>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((service, index) => {
            const scopeItems = SERVICE_SCOPE_EXTRAS[service.id] || service.focusPoints

            return (
              <article
                key={service.id}
                id={service.id}
                className="group flex scroll-mt-28 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-navy-900">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${service.imagePosition}`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold leading-snug text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-navy-900">
                      Typical inspection scope
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {scopeItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] leading-5 text-slate-600"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex flex-col gap-2 pt-6 sm:flex-row sm:flex-wrap sm:items-center">
                    <Button
                      size="sm"
                      className="w-full sm:flex-1"
                      onClick={() => requestQuote({ subject: service.title })}
                    >
                      Request a quote
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>

                    <Button
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="whatsapp-soft"
                      size="sm"
                      className="w-full sm:w-auto"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                      WhatsApp
                    </Button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </Section>

      <CTASection onRequestQuote={requestQuote} />
    </>
  )
}
