import { ArrowRight, Clock, MapPin, ScanLine } from 'lucide-react'
import Button from './ui/Button'
import Container from './ui/Container'
import { HERO_DATA } from '../data/siteData'

export default function Hero({ onRequestQuote }) {
  return (
    <section
      id="home"
      aria-label="GeoAlign Metrology Services overview"
      className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-navy-950 py-16 sm:min-h-[620px] sm:py-20 lg:min-h-[700px] lg:py-24"
    >
      <img
        src={HERO_DATA.image}
        alt={HERO_DATA.imageAlt}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_40%] sm:object-[66%_40%]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-900/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-950/80 to-transparent"
      />

      <Container>
        <div className="max-w-2xl animate-fade-up">
          <p className="eyebrow text-brand-200">
            {HERO_DATA.eyebrow}
          </p>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px]">
            {HERO_DATA.headingLine1}
            <br />
            {HERO_DATA.headingLine2}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
            {HERO_DATA.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" onClick={() => onRequestQuote?.()} className="w-full sm:w-auto">
              {HERO_DATA.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              to="/services"
              variant="outline-dark"
              size="lg"
              className="w-full sm:w-auto"
            >
              {HERO_DATA.secondaryCta}
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-sm text-slate-300">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-300" aria-hidden="true" />
              Pan India coverage
            </li>
            <li className="flex items-center gap-2">
              <ScanLine className="h-4 w-4 text-brand-300" aria-hidden="true" />
              FARO CMM and laser tracker
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand-300" aria-hidden="true" />
              Monday to Saturday
            </li>
          </ul>
        </div>
      </Container>
    </section>
  )
}
