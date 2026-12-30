import { useState } from 'react'
import { Compass, Flame, MapPin, Trees } from 'lucide-react'
import FadeInSection from './FadeInSection'
import { EXPERIENCES } from '../data/homestayData'

export default function Experiences() {
  const [activeTab, setActiveTab] = useState('estate')

  const items = activeTab === 'estate' ? EXPERIENCES.estate : EXPERIENCES.nearby

  return (
    <section
      id="experiences"
      className="py-20 sm:py-24 bg-forest-deep text-white relative overflow-hidden"
    >
      {/* Subtle misty botanical glow */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-forest-light/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-terracotta/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Tab Controls */}
        <FadeInSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-light mb-3">
              <span className="w-8 h-[1px] bg-terracotta-light" />
              <span>Experiences &amp; Sightseeing</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.12]">
              Slow Estate Rhythms &amp; Western Ghats Peaks
            </h2>
            <p className="mt-4 text-base text-sage-mist/85 leading-relaxed">
              Spend unhurried hours walking beneath silver oaks and coffee berries, or set out from Bisagnimutt to Chikmagalur’s highest peaks and waterfalls.
            </p>
          </div>

          {/* Interactive Tabs */}
          <div
            role="tablist"
            aria-label="Experience categories"
            className="inline-flex bg-white/10 backdrop-blur-md border border-white/15 rounded-full p-1.5 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'estate'}
              onClick={() => setActiveTab('estate')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                activeTab === 'estate'
                  ? 'bg-mist text-coffee shadow-sm'
                  : 'text-sage-mist hover:text-white'
              }`}
            >
              <Trees className="w-4 h-4" />
              <span>At the Estate ({EXPERIENCES.estate.length})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'nearby'}
              onClick={() => setActiveTab('nearby')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                activeTab === 'nearby'
                  ? 'bg-mist text-coffee shadow-sm'
                  : 'text-sage-mist hover:text-white'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Nearby Gems ({EXPERIENCES.nearby.length})</span>
            </button>
          </div>
        </FadeInSection>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-forest/55 backdrop-blur-sm border border-white/15 rounded-3xl overflow-hidden shadow-moss flex flex-col group transition-all duration-300 hover:-translate-y-1 hover:border-terracotta-light/45"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  {activeTab === 'estate' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-mist/95 text-coffee text-xs font-semibold px-3.5 py-1.5 shadow-sm">
                      <Flame className="w-3.5 h-3.5 text-terracotta" />
                      {item.timing}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-mist/95 text-coffee text-xs font-semibold px-3.5 py-1.5 shadow-sm">
                      <MapPin className="w-3.5 h-3.5 text-terracotta" />
                      {item.distance} • {item.driveTime}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-sage-mist/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
