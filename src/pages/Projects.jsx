import { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import ProjectGallery from '../components/ProjectGallery'
import CTASection from '../components/CTASection'

export default function Projects() {
  const { requestQuote } = useOutletContext()

  useEffect(() => {
    document.title = 'Projects | GeoAlign Metrology Services'
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="Projects & applications"
        breadcrumbLabel="Projects"
        title="Precision in practice."
        description="Illustrative inspection setups showing FARO Portable CMM Arms and Laser Trackers across automotive, fixture, and heavy component workflows."
      />

      <ProjectGallery enableFilter onRequestQuote={requestQuote} />

      <CTASection onRequestQuote={requestQuote} tone="tint" />
    </>
  )
}
