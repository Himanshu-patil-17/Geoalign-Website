import { useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'

export default function Layout() {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  const requestQuote = (options = {}) => {
    navigate('/contact', { state: { quoteTopic: options.subject || '' } })
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-ink-2">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar onRequestQuote={requestQuote} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet context={{ requestQuote }} />
      </main>

      <Footer />

      <WhatsAppButton />
    </div>
  )
}
