import { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import OnsiteSection from '../components/OnsiteSection'
import CTASection from '../components/CTASection'
import Button from '../components/ui/Button'
import Section from '../components/ui/Section'
import SectionHeader from '../components/ui/SectionHeader'
import { INDUSTRIES_DATA } from '../data/siteData'

const SECTOR_APPLICATIONS = {
  automotive: 'BIW checking fixtures, robotic welding lines, body panels and chassis sub-assemblies',
  'heavy-engineering': 'Heavy weldments, structural frames, machine beds and large industrial assemblies',
  manufacturing: 'Machined components, production tooling, jigs and First Article Inspection',
  'industrial-automation': 'Robotic welding cells, transfer lines and automated fixture alignment',
  'tool-and-die': 'Stamping dies, moulds, pneumatic clamps and custom checking gauges',
  foundry: 'Raw and machined castings, machining allowance checks and reverse engineering',
}

export default function Industries() {
  const { requestQuote } = useOutletContext()

  useEffect(() => {
    document.title = 'Industries Served | GeoAlign Metrology Services'
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="Industries served"
        breadcrumbLabel="Industries"
        title="Supporting precision across industries."
        description="On-site dimensional verification, fixture alignment and 3D measurement tailored to automotive, heavy engineering and manufacturing operations across India."
      />

      <Section tone="surface" className="border-t border-line">
        <SectionHeader
          eyebrow="Sector experience"
          title="Measurement support for production-critical work."
          description="Different industries demand different inspection priorities. GeoAlign adapts the measurement approach to the components, tooling and tolerances that matter most."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_DATA.map((industry, index) => (
            <article
              key={industry.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${industry.imagePosition}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-navy-900">{industry.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{industry.description}</p>
                <p className="mt-4 border-t border-slate-100 pt-4 text-[13px] leading-5 text-slate-600">
                  <span className="font-semibold text-navy-900">Typical focus: </span>
                  {SECTOR_APPLICATIONS[industry.id]}
                </p>

                <div className="mt-auto pt-5">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="-ml-3"
                    onClick={() =>
                      requestQuote({
                        subject: `${industry.name} Inspection Enquiry`,
                      })
                    }
                  >
                    Request sector consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <OnsiteSection onRequestQuote={requestQuote} />
      <CTASection onRequestQuote={requestQuote} />
    </>
  )
}
