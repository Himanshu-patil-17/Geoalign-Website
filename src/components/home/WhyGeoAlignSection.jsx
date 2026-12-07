import { Globe2, MapPin, ScanLine, Users } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeader from '../ui/SectionHeader'
import faroArmInspectionImg from '../../assets/images/faro-arm-inspection.jpg'

const DIFFERENTIATORS = [
  {
    icon: MapPin,
    title: 'On-site inspection',
    description:
      'Measurement at client facilities, supporting inspection where the work actually takes place.',
  },
  {
    icon: ScanLine,
    title: 'Advanced equipment',
    description:
      'FARO portable measurement systems applied to demanding industrial inspection applications.',
  },
  {
    icon: Users,
    title: 'Engineering expertise',
    description:
      'Support for complex components, welding fixtures, tooling and large assemblies.',
  },
  {
    icon: Globe2,
    title: 'Pan India coverage',
    description:
      'On-site metrology service coverage for manufacturing plants across India.',
  },
]

export default function WhyGeoAlignSection() {
  return (
    <Section tone="surface" aria-labelledby="why-geoalign-heading">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeader
            eyebrow="Why GeoAlign"
            headingId="why-geoalign-heading"
            title="Precision that moves with your production."
            description="GeoAlign delivers on-site dimensional inspection and precision measurement that supports manufacturing quality, engineering accuracy and production reliability."
          />

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-600">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-navy-900">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-6">
          <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="aspect-[16/11] w-full overflow-hidden bg-navy-900">
              <img
                src={faroArmInspectionImg}
                alt="FARO Portable CMM Arm deployed on an industrial robotic assembly line for on-site inspection"
                loading="lazy"
                className="h-full w-full object-cover object-[center_45%]"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-slate-200 px-4 py-3 text-xs">
              <span className="font-medium text-navy-900">
                FARO portable CMM inspection on the production line
              </span>
              <span className="hidden text-slate-500 sm:inline">Shop-floor deployment</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </Section>
  )
}
