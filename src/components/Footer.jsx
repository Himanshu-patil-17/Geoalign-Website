import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Brand from './Brand'
import Button from './ui/Button'
import Container from './ui/Container'
import { NAV_LINKS, FOOTER_SERVICES } from '../data/siteData'
import { CONTACT_INFO } from '../utils/whatsapp'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-slate-400">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              to="/"
              aria-label="GeoAlign Metrology Services home"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950"
            >
              <Brand variant="on-dark" />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
              On-site FARO portable CMM, laser tracker and 3D scanning services for automotive,
              manufacturing and heavy engineering industries.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['FARO CMM', 'Laser Tracker', '3D Scanning', 'Pan India'].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <Button to="/contact" variant="on-dark" size="sm" className="mt-6">
              Request a quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.route}>
                  <Link
                    to={link.route}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link
                    to={`/services#${item.serviceId}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-400">Primary</span>
                  <a
                    href={CONTACT_INFO.primaryPhoneHref}
                    className="font-medium text-white transition-colors hover:text-brand-300"
                  >
                    {CONTACT_INFO.primaryPhone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-400">Secondary</span>
                  <a
                    href={CONTACT_INFO.secondaryPhoneHref}
                    className="font-medium text-white transition-colors hover:text-brand-300"
                  >
                    {CONTACT_INFO.secondaryPhone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-400">Email</span>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="break-all font-medium text-white transition-colors hover:text-brand-300"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-400">Working days</span>
                  <span className="text-slate-300">{CONTACT_INFO.workingDays}</span>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-400">Coverage</span>
                  <span className="text-slate-300">{CONTACT_INFO.coverage} · On-site</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {CONTACT_INFO.companyName}. All rights reserved.
          </p>
          <p className="text-slate-400">
            Proprietor: {CONTACT_INFO.owner}
          </p>
        </div>
      </Container>
    </footer>
  )
}
