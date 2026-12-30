import { Instagram, Leaf, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { NAV_LINKS, PROPERTY_INFO } from '../data/homestayData'
import { buildGeneralWhatsAppUrl } from '../utils/bookingUtils'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-forest-deep text-mist border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-white/10 border border-white/15 text-sage-mist flex items-center justify-center shrink-0">
                <Leaf className="w-4 h-4" />
              </span>
              <div>
                <h2 className="font-serif text-3xl font-semibold text-white leading-none">
                  {PROPERTY_INFO.fullName}
                </h2>
                <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta-light mt-1.5 font-medium">
                  {PROPERTY_INFO.tagline} • {PROPERTY_INFO.elevation}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm text-sage-mist/85 leading-relaxed max-w-md">
              Traditional Malnad Thotti Mane courtyard living surrounded by shaded Chikmagalur coffee estates. Pure-vegetarian family hospitality and peaceful digital detox near Bababudan Giri.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-white px-5 py-2.5 text-xs font-semibold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={PROPERTY_INFO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white px-5 py-2.5 text-xs font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>{PROPERTY_INFO.instagram.handle}</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-mist/70 mb-4">
              Explore Estate
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-mist/85 hover:text-terracotta-light transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="text-mist/85 hover:text-terracotta-light transition-colors"
                >
                  Stay Estimator &amp; Booking
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-mist/70 mb-4">
              Direct Reservations &amp; Address
            </h3>
            <ul className="space-y-3.5 text-sm text-mist/85">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-terracotta-light shrink-0 mt-1" />
                <span>{PROPERTY_INFO.address}</span>
              </li>

              {PROPERTY_INFO.phones.map((phone) => (
                <li key={phone.label} className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-terracotta-light shrink-0" />
                  <a
                    href={phone.href}
                    className="hover:text-white transition-colors font-medium"
                  >
                    {phone.label}
                  </a>
                </li>
              ))}

              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-terracotta-light shrink-0" />
                <a
                  href={`mailto:${PROPERTY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {PROPERTY_INFO.email}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-terracotta-light shrink-0" />
                <a
                  href={PROPERTY_INFO.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {PROPERTY_INFO.instagram.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sage-mist/70">
          <p>
            © {currentYear} {PROPERTY_INFO.fullName}. All rights reserved.
          </p>
          <p>
            100% Pure Vegetarian • Family-Friendly • No Alcohol &amp; No Smoking
          </p>
        </div>
      </div>
    </footer>
  )
}
