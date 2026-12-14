import { ArrowRight, Check } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import SectionHeader from './ui/SectionHeader'
import { EQUIPMENT_DATA } from '../data/siteData'

export default function EquipmentSection({ onRequestQuote }) {
  return (
    <Section
      id="equipment"
      tone="white"
      aria-labelledby="equipment-heading"
      className="border-b border-line"
    >
      <SectionHeader
        align="center"
        eyebrow="Equipment and technology"
        headingId="equipment-heading"
        title="Measurement equipment and analysis tools."
        description="Portable FARO systems and shop-floor CAD workstations deployed on-site for tactile probing, 3D scanning, and deviation analysis."
      />

      <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {EQUIPMENT_DATA.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-200 hover:border-brand-300"
          >
            <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-navy-900">
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                  item.imagePosition || 'object-center'
                }`}
              />
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <span className="inline-block w-fit rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-600">
                {item.category}
              </span>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-navy-900">
                {item.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-2">{item.description}</p>

              <ul className="mt-5 space-y-2 border-t border-line pt-4">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-[13px] leading-5 text-ink-2"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600"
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
                  Request Equipment Quote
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
