import { Calendar, CheckCircle2, Mail, MessageCircle, Sparkles, Users } from 'lucide-react'
import FadeInSection from './FadeInSection'
import { PROPERTY_INFO, ROOM_CATEGORIES } from '../data/homestayData'
import {
  addDays,
  buildInquiryMessage,
  buildWhatsAppUrl,
  calculateNights,
  calculateTariffEstimate,
  formatINR,
  formatReadableDate,
} from '../utils/bookingUtils'

const QUICK_NOTES = [
  'Jain food request',
  'Anniversary celebration',
  'Elderly guests (ground access)',
  'Early morning filter coffee',
]

export default function BookingCalculator({ bookingDraft, setBookingDraft, todayIso }) {
  const nights = calculateNights(bookingDraft.checkIn, bookingDraft.checkOut)
  const effectiveNights = Math.max(1, nights)

  const estimate = calculateTariffEstimate({
    nights: effectiveNights,
    adults: bookingDraft.adults,
    children: bookingDraft.children,
    pricingPlan: bookingDraft.pricingPlan,
  })

  const updateField = (patch) => {
    setBookingDraft((prev) => {
      const next = { ...prev, ...patch }
      if (patch.checkIn && (!next.checkOut || next.checkOut <= patch.checkIn)) {
        next.checkOut = addDays(patch.checkIn, 1)
      }
      if ((next.adults !== 2 || next.children > 0) && next.pricingPlan === 'couple') {
        next.pricingPlan = 'standard'
      }
      return next
    })
  }

  const toggleNoteTag = (tag) => {
    const current = bookingDraft.notes.trim()
    if (current.toLowerCase().includes(tag.toLowerCase())) return
    const nextNotes = current ? `${current}, ${tag}` : tag
    updateField({ notes: nextNotes })
  }

  const inquiryMessage = buildInquiryMessage({
    ...bookingDraft,
    nights: effectiveNights,
    estimatedTotal: estimate.total,
  })

  const whatsappHref = buildWhatsAppUrl(inquiryMessage)
  const mailSubject = `Stay Inquiry: ${formatReadableDate(bookingDraft.checkIn)} to ${formatReadableDate(
    bookingDraft.checkOut
  )} (${bookingDraft.adults} Adults)`
  const mailtoHref = `mailto:${PROPERTY_INFO.email}?subject=${encodeURIComponent(
    mailSubject
  )}&body=${encodeURIComponent(inquiryMessage)}`

  const canUseCouplePlan = bookingDraft.adults === 2 && bookingDraft.children === 0

  return (
    <section id="booking" className="py-20 sm:py-24 bg-white border-y border-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest mb-3">
            <span className="w-8 h-[1px] bg-terracotta" />
            <span>Direct Booking &amp; Stay Estimator</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-coffee leading-[1.12]">
            Plan Your Stay with Zero Middleman Fees
          </h2>
          <p className="mt-4 text-base text-coffee/75 leading-relaxed">
            Calculate an instant tariff estimate for your dates and send your inquiry directly to our host family on WhatsApp or Email.
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Form */}
          <FadeInSection className="lg:col-span-7">
            <div className="bg-mist border border-sand rounded-3xl p-6 sm:p-8 shadow-soft space-y-6">
              {/* Dates Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest mb-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-terracotta" />
                    Check-in Date
                  </label>
                  <input
                    id="booking-checkin"
                    type="date"
                    min={todayIso}
                    value={bookingDraft.checkIn}
                    onChange={(e) => updateField({ checkIn: e.target.value })}
                    className="w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm font-medium text-coffee focus:outline-none focus:ring-2 focus:ring-forest/40 focus:border-forest"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-checkout"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest mb-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-terracotta" />
                    Check-out Date
                  </label>
                  <input
                    id="booking-checkout"
                    type="date"
                    min={addDays(bookingDraft.checkIn, 1)}
                    value={bookingDraft.checkOut}
                    onChange={(e) => updateField({ checkOut: e.target.value })}
                    className="w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm font-medium text-coffee focus:outline-none focus:ring-2 focus:ring-forest/40 focus:border-forest"
                  />
                </div>
              </div>

              {/* Guests Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-adults"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest mb-2"
                  >
                    <Users className="w-3.5 h-3.5 text-terracotta" />
                    Adults (13+ yrs)
                  </label>
                  <div className="flex items-center rounded-xl border border-sand bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => updateField({ adults: Math.max(1, bookingDraft.adults - 1) })}
                      aria-label="Decrease adults"
                      className="px-4 py-3 text-coffee font-bold hover:bg-sage-soft transition-colors"
                    >
                      −
                    </button>
                    <input
                      id="booking-adults"
                      type="number"
                      min={1}
                      max={20}
                      value={bookingDraft.adults}
                      onChange={(e) =>
                        updateField({ adults: Math.max(1, Math.min(20, Number(e.target.value) || 1)) })
                      }
                      className="w-full text-center py-3 text-sm font-semibold text-coffee focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => updateField({ adults: Math.min(20, bookingDraft.adults + 1) })}
                      aria-label="Increase adults"
                      className="px-4 py-3 text-coffee font-bold hover:bg-sage-soft transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-children"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest mb-2"
                  >
                    <Users className="w-3.5 h-3.5 text-terracotta" />
                    Children (6–12 yrs)
                  </label>
                  <div className="flex items-center rounded-xl border border-sand bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => updateField({ children: Math.max(0, bookingDraft.children - 1) })}
                      aria-label="Decrease children"
                      className="px-4 py-3 text-coffee font-bold hover:bg-sage-soft transition-colors"
                    >
                      −
                    </button>
                    <input
                      id="booking-children"
                      type="number"
                      min={0}
                      max={12}
                      value={bookingDraft.children}
                      onChange={(e) =>
                        updateField({ children: Math.max(0, Math.min(12, Number(e.target.value) || 0)) })
                      }
                      className="w-full text-center py-3 text-sm font-semibold text-coffee focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => updateField({ children: Math.min(12, bookingDraft.children + 1) })}
                      aria-label="Increase children"
                      className="px-4 py-3 text-coffee font-bold hover:bg-sage-soft transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Room Preference */}
              <div>
                <label
                  htmlFor="booking-room"
                  className="block text-xs font-semibold uppercase tracking-wider text-forest mb-2"
                >
                  Room Preference
                </label>
                <select
                  id="booking-room"
                  value={bookingDraft.roomPreference}
                  onChange={(e) => updateField({ roomPreference: e.target.value })}
                  className="w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm font-medium text-coffee focus:outline-none focus:ring-2 focus:ring-forest/40 focus:border-forest"
                >
                  {ROOM_CATEGORIES.map((r) => (
                    <option key={r.id} value={r.name}>
                      {r.name} ({r.capacity})
                    </option>
                  ))}
                  <option value="Flexible / Host Recommendation">
                    Flexible — Host Recommendation
                  </option>
                </select>
              </div>

              {/* Couple Option Toggle */}
              {canUseCouplePlan && (
                <div className="bg-sage-soft/65 border border-sage-mist rounded-2xl p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-2.5">
                    Select Tariff Package (2 Adults)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => updateField({ pricingPlan: 'standard' })}
                      className={`text-left rounded-xl p-3.5 border transition-all bg-white ${
                        bookingDraft.pricingPlan === 'standard'
                          ? 'border-forest ring-1 ring-forest shadow-sm'
                          : 'border-sand hover:border-forest/40'
                      }`}
                    >
                      <span className="text-sm font-semibold text-coffee block">
                        Standard Per-Person
                      </span>
                      <span className="text-xs text-coffee/70">₹2,500 × 2 = ₹5,000 / night</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateField({ pricingPlan: 'couple' })}
                      className={`text-left rounded-xl p-3.5 border transition-all bg-white ${
                        bookingDraft.pricingPlan === 'couple'
                          ? 'border-forest ring-1 ring-forest shadow-sm'
                          : 'border-sand hover:border-forest/40'
                      }`}
                    >
                      <span className="text-sm font-semibold text-coffee block">
                        Couple Retreat Suite
                      </span>
                      <span className="text-xs text-coffee/70">~₹5,800 / night (customizable)</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Special Notes */}
              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-forest mb-2"
                >
                  Special Notes &amp; Dietary Requests
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={bookingDraft.notes}
                  onChange={(e) => updateField({ notes: e.target.value })}
                  placeholder="E.g. Jain food request, anniversary celebration, elderly guests needing ground access..."
                  className="w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm text-coffee placeholder:text-coffee/45 focus:outline-none focus:ring-2 focus:ring-forest/40 focus:border-forest"
                />
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {QUICK_NOTES.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleNoteTag(tag)}
                      className="text-xs font-medium bg-white border border-sand hover:border-forest/50 text-coffee/80 hover:text-forest rounded-full px-3 py-1 transition-colors"
                    >
                      + {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </FadeInSection>

          {/* Live Summary & Direct Actions */}
          <FadeInSection className="lg:col-span-5" delay={120}>
            <div className="bg-coffee text-white rounded-3xl p-6 sm:p-8 shadow-elevated border border-white/10 sticky top-24">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-light mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live Stay Estimate</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                Your Malnad Retreat Summary
              </h3>

              <div className="mt-6 space-y-3 text-sm border-y border-white/15 py-5">
                <div className="flex justify-between gap-4">
                  <span className="text-mist/75">Stay Dates</span>
                  <span className="font-medium text-right">
                    {formatReadableDate(bookingDraft.checkIn)} →{' '}
                    {formatReadableDate(bookingDraft.checkOut)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-mist/75">Duration</span>
                  <span className="font-medium">
                    {effectiveNights} {effectiveNights === 1 ? 'Night' : 'Nights'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-mist/75">Guests</span>
                  <span className="font-medium">
                    {bookingDraft.adults} {bookingDraft.adults === 1 ? 'Adult' : 'Adults'}
                    {bookingDraft.children > 0
                      ? `, ${bookingDraft.children} ${
                          bookingDraft.children === 1 ? 'Child' : 'Children'
                        }`
                      : ''}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-mist/75">Room Preference</span>
                  <span className="font-medium text-right">{bookingDraft.roomPreference}</span>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs text-mist/70">{estimate.breakdownLabel}</p>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="text-sm font-medium text-mist/90">Approximate Total</span>
                  <span className="font-serif text-4xl sm:text-5xl font-semibold text-white">
                    {formatINR(estimate.total)}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Includes Breakfast, Lunch, Filter Coffee, Dinner &amp; Plantation Walk</span>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white font-semibold py-3.5 px-5 text-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Inquiry via WhatsApp</span>
                </a>

                <a
                  href={mailtoHref}
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-3.5 px-5 text-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Email Inquiry</span>
                </a>
              </div>

              <p className="mt-4 text-[11px] text-center text-mist/65 leading-relaxed">
                Final tariff is confirmed directly by our hosts after checking room availability. No online advance required to send an inquiry.
              </p>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}
