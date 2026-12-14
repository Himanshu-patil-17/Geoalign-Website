import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Brand from './Brand'
import Button from './ui/Button'
import Container from './ui/Container'
import { NAV_LINKS, FOOTER_SERVICES } from '../data/siteData'
import { CONTACT_INFO } from '../utils/whatsapp'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-slate-300">
      <Container className="py-12 pb-20 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              to="/"
              aria-label="GeoAlign Metrology Services home"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950"
            >
              <Brand variant="on-dark" />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
              On-site FARO portable CMM, laser tracker, and 3D laser scanning services for
              automotive, tooling, and heavy engineering plants across India.
            </p>

            <Button to="/contact" variant="on-dark" size="sm" className="mt-6 w-full sm:w-auto">
              Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-300">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-0.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.route}>
                  <Link
                    to={link.route}
                    className="inline-flex min-h-11 items-center gap-1.5 text-slate-300 transition-colors hover:text-white sm:min-h-9"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-300" aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-300">
              Services
            </h3>
            <ul className="mt-3.5 space-y-0.5 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link
                    to={`/services#${item.serviceId}`}
                    className="inline-flex min-h-11 items-center gap-1.5 text-slate-300 transition-colors hover:text-white sm:min-h-9"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-300" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-300">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <div>
                  <a
                    href={CONTACT_INFO.primaryPhoneHref}
                    className="inline-flex min-h-8 items-center font-medium text-white transition-colors hover:text-brand-200"
                  >
                    {CONTACT_INFO.primaryPhone}
                  </a>
                  <a
                    href={CONTACT_INFO.secondaryPhoneHref}
                    className="flex min-h-8 items-center text-slate-300 transition-colors hover:text-white"
                  >
                    {CONTACT_INFO.secondaryPhone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex min-h-8 items-center break-all font-medium text-white transition-colors hover:text-brand-200"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <span className="text-slate-300">{CONTACT_INFO.workingDays}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                <span className="text-slate-300">{CONTACT_INFO.coverage} · On-site</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2.5 border-t border-white/10 pt-6 text-xs text-slate-300 sm:mt-12 sm:flex-row sm:items-center">
          <p>
            Copyright &copy; {CURRENT_YEAR} {CONTACT_INFO.companyName}. All rights reserved.
          </p>
          <p>Proprietor: {CONTACT_INFO.owner}</p>
        </div>
      </Container>
    </footer>
  )
}
