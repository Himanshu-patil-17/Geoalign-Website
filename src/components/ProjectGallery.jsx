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
      className="flex flex-wrap justify-center gap-2"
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
            className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:min-h-9 sm:px-3.5 sm:py-1.5 ${
              isSelected
                ? 'border-brand-500 bg-brand-500 text-white'
                : 'border-line bg-surface text-navy-900 hover:border-brand-500 hover:text-brand-600'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  ) : null

  return (
    <Section id="projects" tone="white">
      <SectionHeader
        align="center"
        eyebrow="Application gallery"
        title="Representative Inspection Applications"
        description="Filter by inspection category or select any photograph to inspect typical portable CMM and laser tracker setups."
      />

      {filterBar && <div className="mt-7 sm:mt-8">{filterBar}</div>}

      <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {filteredItems.map((item, index) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-200 hover:border-brand-300"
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
                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${item.imagePosition}`}
              />
            </button>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-600">
                {item.category}
              </p>
              <h3 className="mt-1.5 text-lg font-semibold leading-snug text-navy-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-2">{item.caption}</p>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="-ml-3"
                  onClick={() => setActiveIndex(index)}
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  View Photo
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-2 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-navy-900 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-300">
                  {activeItem.category}
                </span>
                <p className="truncate text-sm font-semibold text-white sm:text-base">
                  {activeItem.title}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-xs font-medium text-slate-300">
                  {activeIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 text-white transition-colors hover:bg-white/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Close photograph viewer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-navy-950 p-2 sm:p-4">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="max-h-[58dvh] w-auto max-w-full rounded-lg object-contain sm:max-h-[66vh]"
              />

              <button
                type="button"
                onClick={showPrev}
                className="hidden sm:inline-flex absolute left-4 top-1/2 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-white/25 bg-navy-950/85 text-white transition-colors hover:bg-brand-500 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                className="hidden sm:inline-flex absolute right-4 top-1/2 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-white/25 bg-navy-950/85 text-white transition-colors hover:bg-brand-500 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Next photograph"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-3.5 sm:px-6">
              <p className="text-sm leading-6 text-slate-300">{activeItem.caption}</p>

              <div className="flex items-center justify-between gap-3 sm:hidden">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-3 text-xs font-medium text-white active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-3 text-xs font-medium text-white active:scale-95"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  )
}
