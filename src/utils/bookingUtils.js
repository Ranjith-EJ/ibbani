import { PROPERTY_INFO, TARIFF_DETAILS } from '../data/homestayData.js'

export function toIsoDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addDays(isoDate, days) {
  if (!isoDate) return ''
  const [y, m, d] = isoDate.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  date.setDate(date.getDate() + days)
  return toIsoDate(date)
}

export function getDefaultStayDates() {
  const today = new Date()
  const checkIn = new Date(today)
  checkIn.setDate(today.getDate() + 7)
  const checkOut = new Date(checkIn)
  checkOut.setDate(checkIn.getDate() + 2)
  return {
    todayIso: toIsoDate(today),
    checkIn: toIsoDate(checkIn),
    checkOut: toIsoDate(checkOut),
  }
}

export function calculateNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0
  const start = new Date(`${checkIn}T00:00:00`)
  const end = new Date(`${checkOut}T00:00:00`)
  const diffMs = end.getTime() - start.getTime()
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24))
  return nights > 0 ? nights : 0
}

export function formatReadableDate(isoDate) {
  if (!isoDate) return 'Flexible'
  const date = new Date(`${isoDate}T00:00:00`)
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function calculateTariffEstimate({ nights, adults, children, pricingPlan }) {
  const safeNights = Math.max(1, nights || 1)
  const safeAdults = Math.max(1, adults || 1)
  const safeChildren = Math.max(0, children || 0)

  if (pricingPlan === 'couple' && safeAdults === 2 && safeChildren === 0) {
    const nightlyRate = TARIFF_DETAILS.couplePackageNightRate
    return {
      nightlyRate,
      total: nightlyRate * safeNights,
      breakdownLabel: `Couple Package (~₹5,800/night × ${safeNights} ${safeNights === 1 ? 'night' : 'nights'})`,
    }
  }

  const adultNightly = safeAdults * TARIFF_DETAILS.perPersonRate
  const childNightly = safeChildren * TARIFF_DETAILS.childRate
  const nightlyRate = adultNightly + childNightly

  return {
    nightlyRate,
    total: nightlyRate * safeNights,
    breakdownLabel: `${safeAdults} ${safeAdults === 1 ? 'Adult' : 'Adults'} × ₹${TARIFF_DETAILS.perPersonRate.toLocaleString('en-IN')}${
      safeChildren > 0
        ? ` + ${safeChildren} ${safeChildren === 1 ? 'Child' : 'Children'} × ₹${TARIFF_DETAILS.childRate.toLocaleString('en-IN')}`
        : ''
    } × ${safeNights} ${safeNights === 1 ? 'night' : 'nights'}`,
  }
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${PROPERTY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildGeneralWhatsAppUrl() {
  return buildWhatsAppUrl(
    `Namaste Ibbani Heritage Homestay! I would like to inquire about stay availability and pure-veg Malnad hospitality at Bisagnimutt, Chikmagalur.`
  )
}

export function buildInquiryMessage(details) {
  const {
    checkIn,
    checkOut,
    nights,
    adults,
    children,
    roomPreference,
    pricingPlan,
    notes,
    estimatedTotal,
  } = details

  const lines = [
    'Namaste Ibbani Heritage Homestay,',
    'I would like to request availability for a stay:',
    '',
    `• Check-in: ${formatReadableDate(checkIn)}`,
    `• Check-out: ${formatReadableDate(checkOut)} (${nights} ${nights === 1 ? 'Night' : 'Nights'})`,
    `• Guests: ${adults} ${adults === 1 ? 'Adult' : 'Adults'}${children > 0 ? `, ${children} ${children === 1 ? 'Child' : 'Children'} (6–12 yrs)` : ''}`,
    `• Room Preference: ${roomPreference}`,
    `• Tariff Option: ${pricingPlan === 'couple' && adults === 2 && children === 0 ? 'Couple Package (~₹5,800/night)' : 'Standard All-Inclusive (₹2,500/person/night)'}`,
    `• Estimated Total: ${formatINR(estimatedTotal)} (includes all 4 meals & plantation walk)`,
  ]

  if (notes?.trim()) {
    lines.push(`• Special Notes: ${notes.trim()}`)
  }

  lines.push('', 'Kindly confirm room availability and next steps. Thank you!')
  return lines.join('\n')
}
