import { useState } from 'react'
import { ArrowDown, ArrowRight, Calendar, Coffee, Leaf, Mountain, Star, Users } from 'lucide-react'
import { HERO_CONTENT } from '../data/homestayData'
import { addDays, calculateNights } from '../utils/bookingUtils'

export default function Hero({ bookingDraft, todayIso, onQuickInquiry }) {
  const [checkIn, setCheckIn] = useState(bookingDraft.checkIn)
  const [checkOut, setCheckOut] = useState(bookingDraft.checkOut)
  const [guests, setGuests] = useState(bookingDraft.adults + bookingDraft.children)

  const handleCheckInChange = (val) => {
    setCheckIn(val)
    if (!checkOut || val >= checkOut) {
      setCheckOut(addDays(val, 1))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onQuickInquiry({
      checkIn,
      checkOut: checkOut > checkIn ? checkOut : addDays(checkIn, 1),
      adults: Number(guests),
      children: 0,
    })
    const target = document.getElementById('booking')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const nights = calculateNights(checkIn, checkOut)

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between bg-forest-deep text-white pt-28 sm:pt-32 pb-10 sm:pb-14 overflow-hidden"
    >
      {/* Full-bleed widescreen misty hills photography with cinematic directional scrim */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={HERO_CONTENT.scenicBackdrop}
          alt={HERO_CONTENT.scenicBackdropAlt}
          className="w-full h-full object-cover object-center animate-hero-pan"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/92 via-forest-deep/72 to-forest-deep/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-transparent to-forest-deep/92" />
      </div>

      {/* Delicate botanical leaf watermark in top-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        className="absolute -top-12 -right-12 w-80 h-80 text-sage-mist/[0.06] pointer-events-none"
        fill="none"
      >
        <path
          d="M280 40C170 48 86 122 52 254C184 220 264 140 280 40Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M52 254C120 186 196 116 280 40" stroke="currentColor" strokeWidth="1.5" />
        <path d="M126 184L96 124M172 138L142 84M154 156L214 176" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto flex flex-col justify-between flex-1">
        {/* Main Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto py-8 lg:py-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-sage-mist/25 px-4 py-1.5 text-xs sm:text-sm font-medium text-sage-mist mb-6">
              <Mountain className="w-4 h-4 text-terracotta-light" />
              <span>{HERO_CONTENT.eyebrow}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-semibold text-white leading-[1.06] tracking-tight">
              Wake Up to <span className="italic text-terracotta-light font-medium">Morning Dew</span> at 4,600 ft in Chikmagalur
            </h1>

            <p className="mt-5 text-base sm:text-lg text-mist/85 leading-relaxed max-w-2xl">
              {HERO_CONTENT.subheadline}
            </p>

            {/* Estate Highlights Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-mist">
                <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
                <strong className="text-white">4.9★</strong> (650+ Reviews)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-mist">
                <Leaf className="w-4 h-4 text-emerald-300" />
                100% Pure Vegetarian
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-mist">
                <Coffee className="w-4 h-4 text-terracotta-light" />
                Estate Filter Coffee &amp; All Meals
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#stays"
                className="inline-flex items-center gap-2 rounded-full bg-mist text-coffee hover:bg-white px-6 py-3 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Stays &amp; Tariff</span>
                <ArrowRight className="w-4 h-4 text-terracotta" />
              </a>
              <a
                href="#heritage"
                className="inline-flex items-center gap-2 text-sm font-medium text-sage-mist hover:text-white transition-colors px-2 py-2"
              >
                <span>Discover Thotti Mane Living</span>
              </a>
            </div>
          </div>

          {/* Right Framed Estate Collage (Crisp 768x768 real photos) */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="relative max-w-[23.5rem] mx-auto lg:ml-auto lg:mr-0">
              {/* Frosted Glass Bezel + Arched Courtyard Photo */}
              <div className="p-2 rounded-t-[9rem] rounded-b-[1.85rem] bg-white/10 backdrop-blur-md border border-white/25 shadow-elevated">
                <div className="relative rounded-t-[8.5rem] rounded-b-3xl overflow-hidden bg-coffee-dark aspect-square">
                  <img
                    src={HERO_CONTENT.backdropImage}
                    alt={HERO_CONTENT.backdropAlt}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/80 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta-light font-semibold">
                      “Ibbani” • Morning Dew
                    </p>
                    <p className="font-serif text-xl sm:text-2xl font-semibold text-white mt-0.5">
                      Ancestral Malnad Courtyard
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Coffee Trail Inset (bottom-left) */}
              <div className="hidden sm:block absolute -bottom-4 -left-7 w-36 rounded-2xl overflow-hidden border-2 border-mist/90 shadow-elevated bg-forest-deep">
                <img
                  src="/images/ibbani-coffee-walkway.jpg"
                  alt="Coffee bushes flanking the stone walkway at Ibbani Heritage"
                  className="w-full h-24 object-cover"
                />
                <div className="px-2.5 py-1.5 bg-forest-deep text-[11px] font-medium text-sage-mist text-center">
                  Coffee Estate Trails
                </div>
              </div>

              {/* Floating Elevation Badge (top-right) */}
              <div className="hidden sm:flex flex-col items-center justify-center absolute -top-2 -right-3 w-[5.5rem] h-[5.5rem] rounded-full bg-terracotta text-white shadow-elevated border-4 border-forest-deep/90 text-center">
                <span className="font-serif text-2xl font-bold leading-none">4,600</span>
                <span className="text-[10px] uppercase tracking-wider font-semibold mt-0.5">
                  ft ASL
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Quick-Inquiry Bar */}
        <form
          onSubmit={handleSubmit}
          className="bg-mist/98 backdrop-blur-md border border-sand rounded-2xl shadow-elevated p-4 sm:p-5 lg:p-6 text-coffee"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label
                htmlFor="hero-checkin"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-terracotta" />
                Check-in Date
              </label>
              <input
                id="hero-checkin"
                type="date"
                min={todayIso}
                value={checkIn}
                onChange={(e) => handleCheckInChange(e.target.value)}
                required
                className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm font-medium text-coffee focus:outline-none focus:ring-2 focus:ring-forest/40 focus:border-forest"
              />
            </div>

            <div>
              <label
                htmlFor="hero-checkout"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-terracotta" />
                Check-out Date
              </label>
              <input
                id="hero-checkout"
                type="date"
                min={addDays(checkIn, 1)}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
                className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm font-medium text-coffee focus:outline-none focus:ring-2 focus:ring-forest/40 focus:border-forest"
              />
            </div>

            <div>
              <label
                htmlFor="hero-guests"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest mb-1.5"
              >
                <Users className="w-3.5 h-3.5 text-terracotta" />
                Guests
              </label>
              <select
                id="hero-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm font-medium text-coffee focus:outline-none focus:ring-2 focus:ring-forest/40 focus:border-forest"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'Guest' : 'Guests'}
                    {count === 2 ? ' (Couple / Duo)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-forest hover:bg-forest-dark text-white font-semibold py-3 px-5 text-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>
                  Estimate Stay ({nights || 1} {nights === 1 ? 'Night' : 'Nights'})
                </span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
