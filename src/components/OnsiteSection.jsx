import { ArrowRight, Globe2, MapPin, Wrench } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import { ONSITE_HIGHLIGHTS } from '../data/siteData'
import componentInspectionImg from '../assets/images/component-inspection.jpg'

const HIGHLIGHT_ICONS = [MapPin, Wrench, Globe2]

export default function OnsiteSection({ onRequestQuote }) {
  return (
    <Section className="border-t border-line">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7 lg:p-11">
            <div>
              <p className="eyebrow text-brand-600">
                On-site service capability
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-navy-900">
                Precision inspection, right at your facility.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                GeoAlign provides on-site measurement and inspection services across India. Our
                portable metrology capabilities help customers evaluate components, fixtures and
                assemblies within their own industrial environment.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ONSITE_HIGHLIGHTS.map((item, index) => {
                  const Icon = HIGHLIGHT_ICONS[index]
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <Icon className="h-5 w-5 text-brand-600" aria-hidden="true" />
                      <h3 className="mt-3 text-sm font-semibold text-navy-900">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-5 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:gap-4">
              <Button
                variant="secondary"
                className="w-full sm:w-auto"
                onClick={() =>
                  onRequestQuote?.({
                    subject: 'On-Site Inspection Deployment',
                  })
                }
              >
                Schedule an on-site inspection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <span className="text-xs text-slate-500">
                Monday to Saturday · Pan India service coverage
              </span>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden bg-navy-900 lg:col-span-5 lg:aspect-auto">
            <img
              src={componentInspectionImg}
              alt="Portable FARO CMM arm on a tripod performing on-site inspection beside an automotive assembly line"
              loading="lazy"
              className="h-full w-full object-cover object-[center_40%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-200">
                Direct shop-floor deployment
              </p>
              <p className="mt-1.5 text-sm leading-6 text-white/95">
                Portable metrology systems brought directly to your assembly line or tooling bay.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
