import { Coffee, Leaf, UtensilsCrossed } from 'lucide-react'
import FadeInSection from './FadeInSection'
import { MALNAD_DINING } from '../data/homestayData'

export default function MalnadDining() {
  return (
    <section id="dining" className="py-20 sm:py-24 bg-mist-warm bg-estate-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Coffee Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-16">
          <FadeInSection className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-forest text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
              <Leaf className="w-3.5 h-3.5 text-emerald-300" />
              <span>{MALNAD_DINING.eyebrow}</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-coffee leading-[1.12]">
              {MALNAD_DINING.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-coffee/75 leading-relaxed max-w-2xl">
              {MALNAD_DINING.description}
            </p>
          </FadeInSection>

          {/* Roasted Coffee Spotlight Card */}
          <FadeInSection className="lg:col-span-5" delay={100}>
            <div className="bg-coffee text-white rounded-3xl p-5 sm:p-6 shadow-elevated border border-white/10 flex items-center gap-4 sm:gap-5">
              <img
                src={MALNAD_DINING.coffeeCallout.image}
                alt={MALNAD_DINING.coffeeCallout.imageAlt}
                loading="lazy"
                className="w-24 h-24 rounded-2xl object-cover shrink-0 border border-white/20"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 text-terracotta-light text-[11px] font-semibold uppercase tracking-[0.18em]">
                  <Coffee className="w-3.5 h-3.5" />
                  <span>Freshly Dripped Daily</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold mt-1 leading-snug">
                  {MALNAD_DINING.coffeeCallout.title}
                </h3>
                <p className="text-xs sm:text-sm text-mist/80 mt-1.5 leading-relaxed">
                  {MALNAD_DINING.coffeeCallout.description}
                </p>
              </div>
            </div>
          </FadeInSection>
        </div>

        {/* Photographic Strip */}
        <FadeInSection className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {MALNAD_DINING.galleryStrip.map((photo) => (
            <div
              key={photo.label}
              className="relative rounded-3xl overflow-hidden border border-sand shadow-soft group h-64"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/85 via-coffee-dark/15 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                <span className="font-serif text-2xl font-semibold text-white">
                  {photo.label}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold bg-forest text-white px-3 py-1 rounded-full border border-white/15">
                  Pure Veg
                </span>
              </div>
            </div>
          ))}
        </FadeInSection>

        {/* Editorial Menu Ledger */}
        <FadeInSection>
          <div className="bg-white border border-sand rounded-3xl p-6 sm:p-10 shadow-soft">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-sand mb-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                  From Our Estate Kitchen
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-coffee mt-1">
                  Signature Malnad Vegetarian Spread
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-forest bg-sage-soft px-3.5 py-2 rounded-full">
                <UtensilsCrossed className="w-3.5 h-3.5" />
                <span>Prepared fresh for every meal</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {MALNAD_DINING.dishes.map((dish, idx) => (
                <div
                  key={dish.name}
                  className="flex flex-col justify-between pb-6 border-b border-sand/80 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 md:[&:nth-last-child(-n+2)]:pb-0"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-serif text-2xl font-semibold text-coffee flex items-center gap-2.5">
                        <span className="text-xs font-sans font-semibold text-forest/50">
                          0{idx + 1}
                        </span>
                        <span>{dish.name}</span>
                      </h4>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-terracotta bg-terracotta/10 px-2.5 py-0.5 rounded-full shrink-0">
                        {dish.tag}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm text-coffee/75 leading-relaxed pl-6">
                      {dish.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
