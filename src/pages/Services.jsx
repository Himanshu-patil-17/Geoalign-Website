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
        description="On-site dimensional inspection, fixture verification, 3D laser scanning, and reporting tailored to industrial production."
      />

      <Section tone="white">
        <SectionHeader
          align="center"
          eyebrow="Core service categories"
          title="Select a service to review scope."
          description="Every engagement is planned around component geometry, tolerance requirements, and plant accessibility."
        />

        <nav
          aria-label="Service quick links"
          className="mt-7 flex flex-wrap justify-center gap-2 sm:mt-8"
        >
          {SERVICES_DATA.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-navy-900 transition-colors hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600 sm:min-h-9 sm:px-3.5 sm:py-1.5"
            >
              {service.title}
            </a>
          ))}
        </nav>

        <div className="mt-10 divide-y divide-line border-t border-line sm:mt-12">
          {SERVICES_DATA.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className="grid scroll-mt-24 grid-cols-1 items-start gap-5 py-8 sm:gap-7 sm:py-10 lg:scroll-mt-32 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-4"
              >
                <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
                  <div className="overflow-hidden rounded-xl border border-line bg-surface">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-navy-900">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading={index < 2 ? 'eager' : 'lazy'}
                        className={`h-full w-full object-cover ${service.imagePosition}`}
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
                  <h2 className="text-xl font-semibold leading-snug tracking-[-0.015em] text-navy-900 sm:text-2xl">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-7 text-ink-2 sm:mt-3 sm:text-base">
                    {service.description}
                  </p>

                  <h3 className="mt-5 text-xs font-semibold uppercase tracking-[0.1em] text-brand-600 sm:mt-6">
                    Typical Inspection Scope
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {service.scopeItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-6 text-ink-2"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-brand-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-5 lg:col-start-1 lg:row-start-2">
                  <Button
                    size="sm"
                    className="w-full sm:flex-1"
                    onClick={() => requestQuote({ subject: service.title })}
                  >
                    Request Quote
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>

                  <Button
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="sm"
                    className="w-full sm:flex-1"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                    WhatsApp Now
                  </Button>
                </div>
              </article>
          ))}
        </div>
      </Section>

      <CTASection onRequestQuote={requestQuote} tone="tint" />
    </>
  )
}
