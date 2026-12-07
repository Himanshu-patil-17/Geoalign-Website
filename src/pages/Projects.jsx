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
        eyebrow="Project gallery"
        breadcrumbLabel="Projects"
        title="Precision in practice."
        description="Inspection work across automotive welding lines, checking fixtures and heavy engineering bays."
      />

      <ProjectGallery enableFilter onRequestQuote={requestQuote} />

      <CTASection onRequestQuote={requestQuote} />
    </>
  )
}
