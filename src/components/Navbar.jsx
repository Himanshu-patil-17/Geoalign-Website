import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import Brand from './Brand'
import Button from './ui/Button'
import Container from './ui/Container'
import WhatsAppIcon from './WhatsAppIcon'
import { NAV_LINKS } from '../data/siteData'
import { CONTACT_INFO, buildWhatsAppUrl } from '../utils/whatsapp'

export default function Navbar({ onRequestQuote }) {
  const { pathname } = useLocation()
  const [openPath, setOpenPath] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const mobileOpen = openPath === pathname

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')
    const onChange = (event) => {
      if (event.matches) setOpenPath(null)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const onKey = (event) => {
      if (event.key === 'Escape') setOpenPath(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line transition-shadow duration-200 ${
        mobileOpen ? 'bg-white' : 'glass-nav'
      } ${scrolled && !mobileOpen ? 'shadow-[0_1px_10px_rgb(15_31_51/0.06)]' : ''}`}
    >
      {/* Top utility bar (desktop) */}
      <div className="hidden bg-navy-900 text-slate-200 lg:block">
        <Container className="flex h-9 items-center justify-end gap-6 text-xs">
          <a
            href={CONTACT_INFO.emailHref}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
            <span>{CONTACT_INFO.email}</span>
          </a>
          <a
            href={CONTACT_INFO.primaryPhoneHref}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
            <span>{CONTACT_INFO.primaryPhone}</span>
          </a>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
            <span>{CONTACT_INFO.coverage} · On-Site Inspection</span>
          </span>
        </Container>
      </div>

      <Container className="flex h-16 items-center justify-between gap-2 lg:h-[72px] lg:gap-4">
        <Link
          to="/"
          onClick={() => setOpenPath(null)}
          aria-label="GeoAlign Metrology Services home"
          className="inline-flex min-h-11 min-w-0 shrink items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4"
        >
          <span className="inline-flex lg:hidden">
            <Brand compact />
          </span>
          <span className="hidden lg:inline-flex">
            <Brand />
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.route}
              to={link.route}
              end={link.route === '/'}
              className={({ isActive }) =>
                `relative flex h-[72px] items-center whitespace-nowrap text-sm font-medium transition-colors ${
                  isActive ? 'text-brand-600' : 'text-navy-900 hover:text-brand-600'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-500"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <Button onClick={() => onRequestQuote?.()} size="md">
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex shrink-0 items-center lg:hidden">
          <button
            type="button"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-navy-900 transition-colors hover:bg-surface active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-white lg:hidden"
        >
          <Container className="flex min-h-full flex-col justify-between py-5 pb-8">
            <div>
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.route}
                    to={link.route}
                    end={link.route === '/'}
                    onClick={() => setOpenPath(null)}
                    className={({ isActive }) =>
                      `flex min-h-12 items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-brand-50 text-brand-600'
                          : 'text-navy-900 hover:bg-surface hover:text-brand-600'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <Button
                  onClick={() => {
                    setOpenPath(null)
                    onRequestQuote?.()
                  }}
                  className="w-full sm:flex-1"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp-soft"
                  className="w-full sm:flex-1"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  WhatsApp Us
                </Button>
              </div>
            </div>

            <div className="mt-6 space-y-1 border-t border-line pt-4">
              <a
                href={CONTACT_INFO.primaryPhoneHref}
                className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-surface hover:text-navy-900"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{CONTACT_INFO.primaryPhone}</span>
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-surface hover:text-navy-900"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <span className="break-all">{CONTACT_INFO.email}</span>
              </a>
              <p className="flex min-h-10 items-center gap-3 px-3 py-2 text-xs text-ink-muted">
                <MapPin className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <span>
                  {CONTACT_INFO.coverage} · On-Site · {CONTACT_INFO.workingDays}
                </span>
              </p>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
