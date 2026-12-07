import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import Button from './ui/Button'
import Section from './ui/Section'
import SectionHeader from './ui/SectionHeader'
import { GALLERY_ITEMS } from '../data/siteData'

const CATEGORIES = ['All', ...Array.from(new Set(GALLERY_ITEMS.map((item) => item.category)))]

export default function ProjectGallery({ enableFilter = false, onRequestQuote }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)

  const filteredItems =
    enableFilter && selectedCategory !== 'All'
      ? GALLERY_ITEMS.filter((item) => item.category === selectedCategory)
      : GALLERY_ITEMS

  const closeLightbox = useCallback(() => setActiveIndex(null), [])

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    )
  }, [filteredItems.length])

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length))
  }, [filteredItems.length])

  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowLeft') showPrev()
      if (event.key === 'ArrowRight') showNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, closeLightbox, showPrev, showNext])

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null

  const filterBar = enableFilter ? (
    <div
      role="tablist"
      aria-label="Filter photographs by inspection activity"
      className="flex flex-wrap gap-2"
    >
      {CATEGORIES.map((category) => {
        const isSelected = selectedCategory === category
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => {
              setActiveIndex(null)
              setSelectedCategory(category)
            }}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              isSelected
                ? 'border-navy-900 bg-navy-900 text-white'
                : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-navy-900'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  ) : null

  return (
    <Section id="projects" tone="surface">
      <SectionHeader
        eyebrow="Field inspection archive"
        title="On-site metrology activities."
        description="Inspection setups across automotive welding lines, checking fixtures and heavy engineering bays. Open any photograph to view the full frame."
      />

      {filterBar && <div className="mt-8">{filterBar}</div>}

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, index) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-navy-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-400"
              aria-label={`View ${item.title} photograph`}
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                loading={index < 3 ? 'eager' : 'lazy'}
                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${item.imagePosition}`}
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent"
              />

              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy-900 shadow-sm backdrop-blur">
                {item.category}
              </span>

              <span
                aria-hidden="true"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-navy-950/60 text-white transition-colors duration-200 group-hover:border-white/50 group-hover:bg-brand-500"
              >
                <Expand className="h-4 w-4" />
              </span>
            </button>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold leading-snug text-navy-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.caption}</p>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveIndex(index)}
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  View photo
                </Button>

                {onRequestQuote && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRequestQuote({ subject: item.title })}
                  >
                    Enquire
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-900 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-300">
                  {activeItem.category}
                </span>
                <p className="truncate text-sm font-semibold text-white sm:text-base">
                  {activeItem.title}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-xs text-slate-400">
                  {activeIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Close photograph viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-navy-950 p-2 sm:p-4">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="max-h-[66vh] w-auto max-w-full rounded-lg object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                className="absolute left-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg border border-white/25 bg-navy-950/80 text-white transition-colors hover:bg-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-3 sm:h-10 sm:w-10"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg border border-white/25 bg-navy-950/80 text-white transition-colors hover:bg-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-3 sm:h-10 sm:w-10"
                aria-label="Next photograph"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="border-t border-white/10 px-4 py-3.5 sm:px-6">
              <p className="text-sm leading-6 text-slate-300">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </Section>
  )
}
