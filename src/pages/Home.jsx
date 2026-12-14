import { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import Hero from '../components/Hero'
import WhyGeoAlignSection from '../components/home/WhyGeoAlignSection'
import CoreCapabilitiesSection from '../components/home/CoreCapabilitiesSection'
import OurApproachSection from '../components/home/OurApproachSection'
import EquipmentSection from '../components/EquipmentSection'
import CTASection from '../components/CTASection'

export default function Home() {
  const { requestQuote } = useOutletContext()

  useEffect(() => {
    document.title =
      'GeoAlign Metrology Services | On-Site FARO CMM Inspection & 3D Measurement'
  }, [])

  return (
    <>
      <Hero onRequestQuote={requestQuote} />
      <WhyGeoAlignSection />
      <CoreCapabilitiesSection />
      <OurApproachSection />
      <EquipmentSection onRequestQuote={requestQuote} />
      <CTASection onRequestQuote={requestQuote} />
    </>
  )
}
