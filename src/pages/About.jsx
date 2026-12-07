import { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Compass, FileCheck2, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import AboutSection from '../components/AboutSection'
import OnsiteSection from '../components/OnsiteSection'
import CTASection from '../components/CTASection'
import Section from '../components/ui/Section'
import SectionHeader from '../components/ui/SectionHeader'
import { CONTACT_INFO } from '../utils/whatsapp'

const PILLARS = [
  {
    icon: Compass,
    title: 'Portable on-site metrology',
    description:
      'Rather than transporting heavy fixtures, dies or vehicle bodies off-site, GeoAlign brings portable FARO coordinate measurement systems directly to your production bay.',
  },
  {
    icon: ShieldCheck,
    title: 'Experienced engineering team',
    description:
      'Led by proprietor Shriram Sanjay Kadam, our inspection engineers support automotive OEMs, Tier-1 suppliers, toolmakers and heavy engineering plants.',
  },
  {
    icon: FileCheck2,
    title: 'Actionable dimensional clarity',
    description:
      'Every engagement is focused on clear GD&T evaluation, CAD-to-part deviation verification and dependable inspection documentation.',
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
        breadcrumbLabel="About us"
        title="On-site metrology, built around your production."
        description="Specialized on-site dimensional inspection, portable CMM measurement, 3D laser scanning and reverse engineering across India."
      />

      <AboutSection onRequestQuote={requestQuote} />

      <Section tone="surface" className="border-t border-line" aria-labelledby="how-we-work">
        <SectionHeader
          eyebrow="How we work"
          headingId="how-we-work"
          title="Built for industrial shop-floor reliability."
          description="A focused, practical approach to measurement that keeps engineering teams informed and production moving."
          action={
            <p className="text-sm text-slate-600">
              Coverage: {CONTACT_INFO.coverage} · Working days: {CONTACT_INFO.workingDays}
            </p>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-navy-900">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{pillar.description}</p>
              </div>
            )
          })}
        </div>
      </Section>

      <OnsiteSection onRequestQuote={requestQuote} />
      <CTASection onRequestQuote={requestQuote} />
    </>
  )
}
