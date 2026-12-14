import { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Compass, FileCheck2, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import AboutSection from '../components/AboutSection'
import OnsiteSection from '../components/OnsiteSection'
import Section from '../components/ui/Section'
import SectionHeader from '../components/ui/SectionHeader'
import { CONTACT_INFO } from '../utils/whatsapp'

const PILLARS = [
  {
    icon: Compass,
    title: 'Portable on-site metrology',
    description:
      'GeoAlign brings portable FARO coordinate measurement systems directly to your production bay, eliminating the logistics and downtime of shipping heavy tooling off-site.',
  },
  {
    icon: ShieldCheck,
    title: 'Proprietor-led engineering focus',
    description:
      'Led by proprietor Shriram Sanjay Kadam, GeoAlign supports automotive, manufacturing, tool & die, and heavy engineering plants across India.',
  },
  {
    icon: FileCheck2,
    title: 'Actionable dimensional clarity',
    description:
      'Every engagement focuses on clear GD&T evaluation, CAD-to-part deviation verification, and structured inspection documentation.',
  },
]

export default function About() {
  const { requestQuote } = useOutletContext()

  useEffect(() => {
    document.title = 'About Us | GeoAlign Metrology Services'
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="About GeoAlign"
        breadcrumbLabel="About Us"
        title="Precision metrology, built around your production."
        description="Company background, inspection methodology, and pan-India on-site measurement capability."
      />

      <AboutSection onRequestQuote={requestQuote} tone="white" />

      <Section tone="surface" className="border-b border-line" aria-labelledby="how-we-work">
        <SectionHeader
          align="center"
          eyebrow="How we work"
          headingId="how-we-work"
          title="Built for industrial shop-floor reliability."
          description="A focused, practical approach to measurement that keeps engineering teams informed and production moving."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.title}
                className="flex flex-col items-center rounded-xl border border-line bg-white p-6 text-center sm:p-7"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-navy-900">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-ink-2">{pillar.description}</p>
              </article>
            )
          })}
        </div>

        <p className="mt-8 text-center text-xs font-medium text-ink-muted">
          {CONTACT_INFO.coverage} · {CONTACT_INFO.workingDays}
        </p>
      </Section>

      <OnsiteSection onRequestQuote={requestQuote} tone="navy" />
    </>
  )
}
