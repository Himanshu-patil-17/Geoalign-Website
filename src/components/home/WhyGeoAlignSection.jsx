import { ArrowRight, Check } from 'lucide-react'
import Button from '../ui/Button'
import Section from '../ui/Section'
import faroArmInspectionImg from '../../assets/images/faro-arm-inspection.jpg'

const DIFFERENTIATORS = [
  {
    title: 'Zero off-site transport',
    description:
      'Inspect heavy welding fixtures, dies, and chassis without halting logistics or dismantling lines.',
  },
  {
    title: 'Portable FARO systems',
    description:
      'Articulated CMM arms and optical laser trackers brought directly to your bay.',
  },
  {
    title: 'Shop-floor CAD feedback',
    description:
      'Real-time datum alignment and deviation checks alongside your engineering team.',
  },
  {
    title: 'Pan India deployment',
    description:
      'Supporting automotive, manufacturing, tool & die, and foundry facilities nationwide.',
  },
]

export default function WhyGeoAlignSection() {
  return (
    <Section tone="white" aria-labelledby="why-geoalign-heading" className="border-b border-line">
      <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <figure className="overflow-hidden rounded-xl border border-line bg-white">
            <div className="aspect-[16/11] w-full overflow-hidden bg-navy-900">
              <img
                src={faroArmInspectionImg}
                alt="FARO Portable CMM Arm deployed on an industrial robotic assembly line for on-site inspection"
                loading="lazy"
                className="h-full w-full object-cover object-[center_45%]"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-line bg-surface px-4 py-3 text-xs text-navy-900">
              <span className="font-medium">
                FARO portable CMM inspection on a robotic welding cell
              </span>
              <span className="hidden text-[11px] font-medium text-ink-muted sm:inline">
                On-site setup
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <p className="eyebrow text-brand-600">Why on-site metrology</p>
          <h2
            id="why-geoalign-heading"
            className="mt-2.5 text-2xl font-semibold leading-[1.18] tracking-[-0.02em] text-navy-900 sm:text-3xl lg:text-[38px]"
          >
            Precision that moves with your production.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-ink-2 sm:text-base">
            Moving oversized tooling to a lab creates downtime and handling risk. We bring
            portable coordinate measurement directly to the fixture or assembly.
          </p>

          <dl className="mt-7 grid grid-cols-1 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-2">
            {DIFFERENTIATORS.map((item) => (
              <div key={item.title} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-semibold text-navy-900">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-6 text-ink-2">{item.description}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-7 sm:mt-8">
            <Button to="/about" variant="secondary" className="w-full sm:w-auto">
              More About GeoAlign
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
