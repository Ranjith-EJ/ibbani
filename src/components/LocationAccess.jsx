import { ExternalLink, MapPin, Navigation, Signal } from 'lucide-react'
import FadeInSection from './FadeInSection'
import { PROPERTY_INFO, TRAVEL_TIPS } from '../data/homestayData'

const TIP_ICONS = {
  Navigation,
  Signal,
  MapPin,
}

export default function LocationAccess() {
  return (
    <section id="location" className="py-20 sm:py-24 bg-mist bg-estate-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest mb-3">
            <span className="w-8 h-[1px] bg-terracotta" />
            <span>Location, Route &amp; Traveller Tips</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-coffee leading-[1.12]">
            Finding Us in the Hills of Bisagnimutt
          </h2>
          <p className="mt-4 text-base text-coffee/75 leading-relaxed">
            Tucked along the scenic hill climb toward Bababudan Giri, our estate rewards mindful travellers with mountain serenity just 18 km above Chikmagalur town.
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Embedded Map */}
          <FadeInSection className="lg:col-span-7">
            <div className="h-full min-h-[360px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-sand shadow-soft bg-white flex flex-col">
              <iframe
                title="Ibbani Heritage Homestay Bisagnimutt Chikmagalur Map"
                src={PROPERTY_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[310px] border-0"
                allowFullScreen
              />
              <div className="p-4 sm:p-5 bg-white border-t border-sand flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-coffee">
                    {PROPERTY_INFO.address}
                  </p>
                </div>
                <a
                  href={PROPERTY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-forest-dark text-white px-5 py-2.5 text-xs sm:text-sm font-semibold shrink-0 transition-colors shadow-sm"
                >
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </FadeInSection>

          {/* Good to Know Travel Cards */}
          <FadeInSection className="lg:col-span-5 flex flex-col justify-between gap-4" delay={120}>
            <div className="bg-forest-deep text-white rounded-3xl p-6 shadow-moss border border-forest-light/25">
              <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta-light font-semibold">
                Before You Arrive
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
                Good to Know Before You Drive Up
              </h3>
              <p className="text-xs sm:text-sm text-sage-mist/85 mt-1.5">
                Practical hill-travel pointers for a smooth arrival at 4,600 ft.
              </p>
            </div>

            {TRAVEL_TIPS.map((tip) => {
              const Icon = TIP_ICONS[tip.icon] || MapPin
              return (
                <div
                  key={tip.id}
                  className="bg-white border border-sand rounded-2xl p-5 shadow-soft flex items-start gap-4 flex-1 hover:border-forest/35 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-sage-soft text-forest border border-sage-mist flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-coffee">
                      {tip.title}
                    </h4>
                    <p className="mt-1 text-sm text-coffee/75 leading-relaxed">
                      {tip.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}
