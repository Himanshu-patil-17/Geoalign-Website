import { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import CTASection from '../components/CTASection'
import Button from '../components/ui/Button'
import Section from '../components/ui/Section'
import SectionHeader from '../components/ui/SectionHeader'
import { INDUSTRIES_DATA } from '../data/siteData'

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
        description="On-site dimensional verification, fixture alignment, and 3D measurement tailored to automotive, heavy engineering, and manufacturing operations across India."
      />

      <Section tone="white">
        <SectionHeader
          align="center"
          eyebrow="Sector applications"
          title="Measurement support tailored to each sector."
          description="GeoAlign adapts probing, 3D scanning, and laser tracker workflows to the components, tooling, and tolerances critical to your operation."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {INDUSTRIES_DATA.map((industry, index) => (
            <article
              key={industry.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-200 hover:border-brand-300"
            >
              <div className="aspect-[16/10] overflow-hidden bg-navy-900">
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${industry.imagePosition}`}
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-navy-900">{industry.name}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-2">{industry.description}</p>
                <p className="mt-4 border-t border-line pt-4 text-[13px] leading-5 text-ink-2">
                  <span className="font-semibold text-navy-900">Typical applications: </span>
                  {industry.applications}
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
                    Request Consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CTASection onRequestQuote={requestQuote} tone="tint" />
    </>
  )
}
