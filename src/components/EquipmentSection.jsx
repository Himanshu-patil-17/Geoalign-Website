import { ArrowRight, Check } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import SectionHeader from './ui/SectionHeader'
import { EQUIPMENT_DATA } from '../data/siteData'

export default function EquipmentSection({ onRequestQuote }) {
  return (
    <Section
      id="equipment"
      tone="surface"
      aria-labelledby="equipment-heading"
      className="border-t border-line"
    >
      <SectionHeader
        eyebrow="Equipment and technology"
        headingId="equipment-heading"
        title="Advanced technology. Reliable measurement."
        description="Portable metrology systems and on-site analysis tools selected for accuracy, repeatability and fast deployment."
        action={
          <Button variant="outline" onClick={() => onRequestQuote?.()}>
            Request a quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {EQUIPMENT_DATA.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md"
          >
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-navy-900">
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                  item.imagePosition || 'object-center'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy-900 shadow-sm backdrop-blur">
                {item.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold leading-snug text-navy-900">
                {item.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>

              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-[13px] leading-5 text-slate-600"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5">
                <Button
                  variant="ghost"
                  size="sm"
                  className="-ml-3"
                  onClick={() =>
                    onRequestQuote?.({
                      subject: item.quoteSubject || `${item.name} Inspection`,
                    })
                  }
                >
                  Request this service
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
