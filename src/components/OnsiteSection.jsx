import { ArrowRight } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import { ONSITE_HIGHLIGHTS } from '../data/siteData'
import componentInspectionImg from '../assets/images/component-inspection.jpg'

export default function OnsiteSection({ onRequestQuote, tone = 'navy' }) {
  const isDark = tone === 'navy'

  return (
    <Section tone={tone} className={isDark ? '' : 'border-b border-line'}>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <p className={`eyebrow ${isDark ? 'text-brand-300' : 'text-brand-600'}`}>
            On-site service capability
          </p>
          <h2
            className={`mt-2.5 text-2xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-3xl lg:text-[38px] ${
              isDark ? 'text-white' : 'text-navy-900'
            }`}
          >
            Precision inspection, right at your facility.
          </h2>
          <p className={`mt-4 text-base leading-7 ${isDark ? 'text-slate-300' : 'text-ink-2'}`}>
            We transport portable FARO measurement systems directly to your plant floor so
            tooling, fixtures, and heavy assemblies are inspected in place without disrupting
            production schedules.
          </p>

          <dl
            className={`mt-8 space-y-5 border-t pt-6 ${
              isDark ? 'border-white/15' : 'border-line'
            }`}
          >
            {ONSITE_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className={`border-b pb-5 last:border-b-0 last:pb-0 ${
                  isDark ? 'border-white/15' : 'border-line'
                }`}
              >
                <dt className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-navy-900'}`}>
                  {item.title}
                </dt>
                <dd className={`mt-1 text-sm leading-6 ${isDark ? 'text-slate-300' : 'text-ink-2'}`}>
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <Button
              variant={isDark ? 'on-dark' : 'secondary'}
              className="w-full sm:w-auto"
              onClick={() =>
                onRequestQuote?.({
                  subject: 'On-Site Inspection Deployment',
                })
              }
            >
              Schedule Inspection
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <span
              className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-ink-muted'}`}
            >
              Monday to Saturday · Pan India service coverage
            </span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <figure
            className={`overflow-hidden rounded-xl border ${
              isDark ? 'border-white/15 bg-navy-950' : 'border-line bg-white'
            }`}
          >
            <div className="aspect-[16/11] w-full overflow-hidden bg-navy-950">
              <img
                src={componentInspectionImg}
                alt="Portable FARO CMM arm on a tripod performing on-site inspection beside an automotive assembly line"
                loading="lazy"
                className="h-full w-full object-cover object-[center_40%]"
              />
            </div>
            <figcaption
              className={`flex items-center justify-between gap-4 border-t px-4 py-3 text-xs ${
                isDark
                  ? 'border-white/15 bg-navy-950 text-slate-200'
                  : 'border-line bg-surface text-navy-900'
              }`}
            >
              <span className="font-medium">Direct shop-floor deployment</span>
              <span
                className={`hidden text-[11px] font-medium sm:inline ${
                  isDark ? 'text-brand-300' : 'text-ink-muted'
                }`}
              >
                On-site metrology
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </Section>
  )
}
