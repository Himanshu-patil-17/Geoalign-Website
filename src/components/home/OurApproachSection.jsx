import Section from '../ui/Section'
import SectionHeader from '../ui/SectionHeader'

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Requirement discussion',
    description:
      'Review component drawings, tolerances, datum references, and plant specifications.',
  },
  {
    number: '02',
    title: 'Inspection planning',
    description:
      'Select the suitable FARO system, probing or scanning strategy, and on-site schedule.',
  },
  {
    number: '03',
    title: 'On-site measurement',
    description:
      'Execute tactile probing or 3D scanning directly inside your production facility.',
  },
  {
    number: '04',
    title: 'Results and documentation',
    description:
      'Deliver dimensional reports, CAD deviation maps, and verification findings as agreed.',
  },
]

export default function OurApproachSection() {
  return (
    <Section tone="navy" aria-labelledby="our-approach-heading">
      <SectionHeader
        align="center"
        tone="dark"
        eyebrow="Our approach"
        headingId="our-approach-heading"
        title="A clear process. Reliable results."
        description="From drawing review to dimensional reporting, every inspection follows a structured shop-floor workflow."
      />

      <ol className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
        {APPROACH_STEPS.map((item) => (
          <li key={item.number} className="border-t border-white/15 pt-5">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-300">
              Step {item.number}
            </span>
            <h3 className="mt-2.5 text-base font-semibold leading-snug text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
