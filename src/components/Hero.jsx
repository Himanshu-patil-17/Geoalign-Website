import { ArrowRight, Clock, MapPin, ScanLine } from 'lucide-react'
import Button from './ui/Button'
import Container from './ui/Container'
import { HERO_DATA } from '../data/siteData'

export default function Hero({ onRequestQuote }) {
  return (
    <section
      id="home"
      aria-label="GeoAlign Metrology Services overview"
      className="relative isolate flex min-h-[480px] items-center overflow-hidden bg-navy-950 py-14 sm:min-h-[580px] sm:py-20 lg:min-h-[660px] lg:py-24"
    >
      <img
        src={HERO_DATA.image}
        alt={HERO_DATA.imageAlt}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_38%] sm:object-[66%_40%]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-navy-950/55 sm:bg-navy-950/30 lg:bg-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-900/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-navy-950/80 to-transparent"
      />

      <Container>
        <div className="max-w-2xl animate-fade-up">
          <p className="eyebrow text-brand-300">{HERO_DATA.eyebrow}</p>

          <h1 className="mt-3 text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-white min-[375px]:text-4xl sm:mt-4 sm:text-5xl lg:text-[54px]">
            {HERO_DATA.headingLine1}
            <br />
            {HERO_DATA.headingLine2}
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-200 sm:mt-5 sm:text-lg">
            {HERO_DATA.description}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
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

          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-white/15 pt-5 text-sm text-slate-200 sm:mt-10 sm:gap-x-6">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
              <span>Pan India coverage</span>
            </li>
            <li className="flex items-center gap-2">
              <ScanLine className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
              <span>FARO CMM and laser tracker</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
              <span>Monday to Saturday</span>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  )
}
