import Section from '../ui/Section'
import SectionHeader from '../ui/SectionHeader'

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Requirement discussion',
    description:
      'Understand the component, inspection requirements and client specifications.',
  },
  {
    number: '02',
    title: 'Inspection planning',
    description:
      'Determine the measurement approach, equipment and inspection requirements.',
  },
  {
    number: '03',
    title: 'On-site measurement',
    description:
      "Perform the required dimensional inspection at the client's facility.",
  },
  {
    number: '04',
    title: 'Results and documentation',
    description:
      'Share inspection findings and applicable documentation as agreed with the client.',
  },
]

export default function OurApproachSection() {
  return (
    <Section aria-labelledby="our-approach-heading" className="border-t border-line">
      <SectionHeader
        eyebrow="Our approach"
        headingId="our-approach-heading"
        title="A clear process. Reliable results."
        description="From understanding your inspection requirements to delivering measurement findings, every step is coordinated around precision and dependable service."
      />

      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-5 hidden h-px bg-slate-200 lg:block"
        />

        <ol className="relative grid gap-8 border-l border-slate-200 pl-6 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:pl-0">
          {APPROACH_STEPS.map((item) => (
            <li key={item.number} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full border-2 border-brand-500 bg-white lg:hidden"
              />

              <div className="flex items-center gap-3">
                <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-sm font-semibold text-navy-900">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-5 text-base font-semibold leading-snug text-navy-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
