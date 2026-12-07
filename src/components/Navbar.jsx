import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react'
import Brand from './Brand'
import Button from './ui/Button'
import Container from './ui/Container'
import { NAV_LINKS } from '../data/siteData'
import { CONTACT_INFO } from '../utils/whatsapp'

export default function Navbar({ onRequestQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const onKey = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  return (
    <>
    

      <header
        className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? 'border-slate-200 shadow-sm' : 'border-transparent'
        }`}
      >
        <Container className="flex h-16 items-center justify-between gap-2 sm:gap-4 lg:h-[76px]">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            aria-label="GeoAlign Metrology Services home"
            className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4"
          >
            <span className="inline-flex lg:hidden">
              <Brand compact />
            </span>
            <span className="hidden lg:inline-flex">
              <Brand />
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.route}
                to={link.route}
                end={link.route === '/'}
                className={({ isActive }) =>
                  `relative flex h-16 items-center text-sm font-medium transition-colors lg:h-[76px] ${
                    isActive
                      ? 'text-navy-900'
                      : 'text-slate-600 hover:text-navy-900'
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

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Button onClick={() => onRequestQuote?.()} size="md">
              Request a quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <Button
              onClick={() => {
                setMobileOpen(false)
                onRequestQuote?.()
              }}
              size="sm"
              aria-label="Get a quote"
              className="shrink-0 whitespace-nowrap px-2.5 text-xs min-[360px]:px-4 sm:text-[13px]"
            >
              <span className="min-[360px]:hidden">Quote</span>
              <span className="hidden min-[360px]:inline">Get a quote</span>
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-navy-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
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
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 bg-white lg:hidden"
          >
            <Container className="py-4">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.route}
                    to={link.route}
                    end={link.route === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'bg-brand-50 text-brand-700'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4">
                <a
                  href={CONTACT_INFO.primaryPhoneHref}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy-900"
                >
                  <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  {CONTACT_INFO.primaryPhone}
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy-900"
                >
                  <Mail className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <span className="break-all">{CONTACT_INFO.email}</span>
                </a>
              </div>
            </Container>
          </div>
        )}
      </header>
    </>
  )
}
