import { Compass, MapPin, Ruler, ScanLine } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeader from '../ui/SectionHeader'

const CORE_CAPABILITIES = [
  {
    number: '01',
    icon: Compass,
    title: 'Portable CMM Inspection',
    description:
      'Precision dimensional measurement using portable coordinate measuring systems.',
  },
  {
    number: '02',
    icon: ScanLine,
    title: '3D Laser Scanning',
    description:
      'Advanced 3D measurement and scanning for complex components and surfaces.',
  },
  {
    number: '03',
    icon: Ruler,
    title: 'GD&T Inspection',
    description:
      'Dimensional verification and geometric inspection against engineering specifications.',
  },
  {
    number: '04',
    icon: MapPin,
    title: 'On-Site Inspection',
    description:
      'Professional inspection services delivered at client facilities across India.',
  },
]

export default function CoreCapabilitiesSection() {
  return (
    <Section
      aria-labelledby="core-capabilities-heading"
      className="border-b border-line"
    >
      <SectionHeader
        eyebrow="Core capabilities"
        headingId="core-capabilities-heading"
        title="Measurement capability built for the shop floor."
        description="Portable measurement, scanning and dimensional verification services that support production quality without moving large parts off-site."
      />

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CORE_CAPABILITIES.map((capability) => {
          const Icon = capability.icon
          return (
            <div
              key={capability.title}
              className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-brand-200 hover:shadow-sm"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="text-xs font-medium tracking-[0.12em] text-slate-400">
                  {capability.number}
                </span>
              </div>

              <h3 className="mt-5 text-base font-semibold leading-snug text-navy-900">
                {capability.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {capability.description}
              </p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
