import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import FadeInSection from './FadeInSection'
import { GALLERY_CATEGORIES, GALLERY_IMAGES } from '../data/homestayData'

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filteredImages =
    selectedCategory === 'All'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === selectedCategory)

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredImages.length) % filteredImages.length
    )
  }, [filteredImages.length])

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    )
  }, [filteredImages.length])

  useEffect(() => {
    if (lightboxIndex === null) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIndex, closeLightbox, showPrev, showNext])

  const activePhoto = lightboxIndex !== null ? filteredImages[lightboxIndex] : null

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-mist bg-estate-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Pills */}
        <FadeInSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest mb-3">
              <span className="w-8 h-[1px] bg-terracotta" />
              <span>Estate Gallery</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-coffee leading-[1.12]">
              Moments Framed in Mist &amp; Teak
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Gallery filter categories">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category)
                  setLightboxIndex(null)
                }}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all border ${
                  selectedCategory === category
                    ? 'bg-forest text-white border-forest shadow-sm'
                    : 'bg-white text-coffee/80 border-sand hover:border-forest/50 hover:text-forest'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </FadeInSection>

        {/* Bento / Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[230px] gap-4 sm:gap-5">
          {filteredImages.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`relative rounded-3xl overflow-hidden border border-sand shadow-soft group text-left focus:outline-none focus:ring-2 focus:ring-forest ${
                selectedCategory === 'All' ? item.span : ''
              }`}
              aria-label={`Open ${item.title} in lightbox`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-mist/90 text-coffee flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <Expand className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block text-[10px] uppercase tracking-[0.18em] font-semibold text-terracotta-light mb-0.5">
                  {item.category}
                </span>
                <p className="font-serif text-lg sm:text-xl font-semibold text-white leading-snug">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] bg-forest-deep/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-coffee rounded-3xl overflow-hidden border border-white/15 shadow-elevated"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-forest-deep/85 hover:bg-terracotta text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-black/45">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="w-full max-h-[72vh] object-contain mx-auto"
              />

              {filteredImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-forest-deep/80 hover:bg-terracotta text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-forest-deep/80 hover:bg-terracotta text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-coffee text-white">
              <div>
                <span className="text-xs uppercase tracking-wider text-terracotta-light font-semibold">
                  {activePhoto.category}
                </span>
                <h3 className="font-serif text-2xl font-semibold mt-0.5">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-mist/80 mt-1">{activePhoto.caption}</p>
              </div>
              <span className="text-xs font-medium text-mist/65 shrink-0">
                {lightboxIndex + 1} / {filteredImages.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
