import { ArrowRight, Check, Clock, Eye, ShieldAlert, Sparkles, Users } from 'lucide-react'
import FadeInSection from './FadeInSection'
import { ROOM_CATEGORIES, TARIFF_DETAILS } from '../data/homestayData'

export default function StaysTariff({ onSelectRoom }) {
  const handleChooseRoom = (roomName) => {
    onSelectRoom(roomName)
    const target = document.getElementById('booking')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="stays" className="py-20 sm:py-24 bg-white border-y border-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeInSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest mb-3">
              <span className="w-8 h-[1px] bg-terracotta" />
              <span>Stays &amp; Transparent Tariff</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-coffee leading-[1.12]">
              Rest in Warm Timber &amp; Wake to Mountain Mist
            </h2>
          </div>
          <p className="text-sm sm:text-base text-coffee/75 leading-relaxed max-w-md">
            Honest all-inclusive pricing with zero middleman fees—covering your heritage stay, four home-cooked Malnad meals, and guided coffee trail walk.
          </p>
        </FadeInSection>

        {/* Room Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {ROOM_CATEGORIES.map((room, index) => (
            <FadeInSection key={room.id} delay={index * 100}>
              <article className="h-full flex flex-col bg-mist border border-sand rounded-3xl overflow-hidden shadow-soft group transition-all duration-300 hover:border-forest/35">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/55 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-forest-deep/85 backdrop-blur-sm text-white text-xs font-medium px-3.5 py-1.5 border border-white/15">
                    <Users className="w-3.5 h-3.5 text-terracotta-light" />
                    <span>{room.capacity}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-mist/95 text-coffee text-xs font-semibold px-3.5 py-1.5 shadow-sm">
                    <Eye className="w-3.5 h-3.5 text-forest" />
                    <span>{room.view}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                      {room.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-coffee mt-1.5">
                      {room.name}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-coffee/75 leading-relaxed">
                      {room.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {room.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm text-coffee/85"
                        >
                          <Check className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-sand flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-coffee/60 block font-semibold">
                        All-Inclusive Package
                      </span>
                      <span className="font-serif text-2xl font-semibold text-coffee">
                        ₹2,500{' '}
                        <span className="text-xs font-sans font-normal text-coffee/70">
                          / person / night
                        </span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleChooseRoom(room.name)}
                      className="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-dark text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all shadow-sm hover:-translate-y-0.5"
                    >
                      <span>Select Room</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </FadeInSection>
          ))}
        </div>

        {/* Transparent Tariff + House Guidelines */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Deep Estate Green Pricing Card */}
          <FadeInSection className="lg:col-span-7">
            <div className="h-full bg-forest-deep text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-moss relative overflow-hidden flex flex-col justify-between">
              <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-forest-light/25 blur-2xl pointer-events-none" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage-mist mb-5">
                  <Sparkles className="w-3.5 h-3.5 text-terracotta-light" />
                  <span>All-Inclusive Hospitality</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-white/15">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-sage-mist/80">
                      Standard Package
                    </p>
                    <p className="font-serif text-4xl sm:text-5xl font-semibold mt-1 text-white">
                      {TARIFF_DETAILS.standardLabel}
                    </p>
                    <p className="text-sm text-sage-mist/90 mt-1">
                      {TARIFF_DETAILS.standardUnit}
                    </p>
                  </div>

                  <div className="sm:border-l sm:border-white/15 sm:pl-6">
                    <p className="text-xs uppercase tracking-wider text-sage-mist/80">
                      Couple Retreat Option
                    </p>
                    <p className="font-serif text-4xl sm:text-5xl font-semibold mt-1 text-terracotta-light">
                      {TARIFF_DETAILS.coupleLabel}
                    </p>
                    <p className="text-sm text-sage-mist/90 mt-1">
                      {TARIFF_DETAILS.coupleUnit}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-sm font-semibold text-white mb-4">
                    Your tariff includes everything during your stay:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {TARIFF_DETAILS.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-sm text-mist/90">
                        <span className="w-5 h-5 rounded-full bg-terracotta/25 text-terracotta-light flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="relative z-10 mt-7 pt-4 border-t border-white/15 text-xs text-sage-mist/80 leading-relaxed">
                Children aged 6–12 years are ₹1,500/night; children under 5 stay complimentary with parents. Seasonal group &amp; extended-stay customizations available directly on WhatsApp.
              </p>
            </div>
          </FadeInSection>

          {/* Warm Heritage House Guidelines */}
          <FadeInSection className="lg:col-span-5" delay={120}>
            <div className="h-full bg-sage-soft/75 border border-sage-mist rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-terracotta/15 text-terracotta flex items-center justify-center border border-terracotta/20">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta block">
                      Estate Etiquette
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-coffee">
                      House Guidelines
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-coffee/75 leading-relaxed mb-5">
                  To preserve the peaceful, family-friendly sanctity of our heritage estate and kitchen, we kindly request every guest to observe:
                </p>

                <ul className="space-y-3">
                  {TARIFF_DETAILS.houseGuidelines.map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-3 bg-white border border-sand rounded-xl p-3.5 text-sm font-medium text-coffee shadow-sm"
                    >
                      <span className="w-2 h-2 rounded-full bg-forest shrink-0 mt-2" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center gap-2.5 text-xs font-medium text-forest bg-white border border-sage-mist rounded-xl px-4 py-3">
                <Clock className="w-4 h-4 shrink-0 text-terracotta" />
                <span>Early check-in or late check-out can be requested subject to availability.</span>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}
