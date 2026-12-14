import { Link } from 'react-router-dom'
import { ArrowRight, Compass, MapPin, Ruler, ScanLine } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeader from '../ui/SectionHeader'

const CORE_CAPABILITIES = [
  {
    icon: Compass,
    title: 'Portable CMM Inspection',
    serviceId: 'portable-cmm-inspection',
    description:
      'Articulated arm probing for machined parts, sub-assemblies, and GD&T checks.',
  },
  {
    icon: ScanLine,
    title: '3D Scanning & Reverse Engineering',
    serviceId: '3d-scanning-reverse-engineering',
    description:
      'Laser scanning, CAD-to-part deviation analysis, and legacy part reconstruction.',
  },
  {
    icon: Ruler,
    title: 'Fixture & Gauge Inspection',
    serviceId: 'fixture-gauge-inspection',
    description:
      'Verification of welding fixtures, BIW checking gauges, clamps, and datum pins.',
  },
  {
    icon: MapPin,
    title: 'Heavy Component Inspection',
    serviceId: 'heavy-component-inspection',
    description:
      'Large-volume alignment and dimensional checks for chassis, frames, and weldments.',
  },
]

export default function CoreCapabilitiesSection() {
  return (
    <Section
      tone="surface"
      aria-labelledby="core-capabilities-heading"
      className="border-b border-line"
    >
      <SectionHeader
        align="center"
        eyebrow="Core capabilities"
        headingId="core-capabilities-heading"
        title="Dimensional inspection & measurement services."
        description="Select a service area to review inspection scope, applications, and on-site deliverables."
      />

      <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {CORE_CAPABILITIES.map((capability) => {
          const Icon = capability.icon
          return (
            <Link
              key={capability.title}
              to={`/services#${capability.serviceId}`}
              className="group flex flex-col justify-between rounded-xl border border-line bg-white p-5 transition-colors duration-200 hover:border-brand-300 sm:p-6"
            >
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold leading-snug text-navy-900 group-hover:text-brand-600 sm:mt-5">
                  {capability.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-2">
                  {capability.description}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600">
                View scope
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          )
        })}
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/services"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-navy-900"
        >
          View all services
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  )
}
