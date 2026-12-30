import { useEffect, useState } from 'react'
import { Leaf, Menu, MessageCircle, X } from 'lucide-react'
import { NAV_LINKS, PROPERTY_INFO } from '../data/homestayData'
import { buildGeneralWhatsAppUrl } from '../utils/bookingUtils'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const whatsappHref = buildGeneralWhatsAppUrl()

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-mist/92 backdrop-blur-lg border-b border-sand shadow-soft'
          : 'bg-forest-deep/70 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand with Botanical Emblem */}
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Ibbani Heritage Homestay Home"
          >
            <span
              className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors shrink-0 ${
                scrolled
                  ? 'bg-forest text-mist border-forest'
                  : 'bg-white/10 text-sage-mist border-white/20'
              }`}
            >
              <Leaf className="w-4 h-4" />
            </span>
            <span className="flex flex-col">
              <span
                className={`font-serif text-2xl sm:text-[1.65rem] font-semibold tracking-tight leading-none transition-colors ${
                  scrolled ? 'text-coffee' : 'text-white'
                }`}
              >
                {PROPERTY_INFO.name}
              </span>
              <span
                className={`text-[10px] sm:text-[11px] uppercase tracking-[0.22em] mt-1 font-medium transition-colors ${
                  scrolled ? 'text-forest' : 'text-sage-mist/90'
                }`}
              >
                {PROPERTY_INFO.tagline}
              </span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-terracotta after:transition-all hover:after:w-full ${
                  scrolled
                    ? 'text-coffee/85 hover:text-forest'
                    : 'text-mist/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden p-2 rounded-xl transition-colors ${
                scrolled
                  ? 'text-coffee hover:bg-sage-soft'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-mist border-b border-sand shadow-elevated">
          <nav className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-coffee font-medium py-2.5 px-3.5 rounded-xl hover:bg-sage-soft hover:text-forest transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-white px-5 py-3 text-sm font-semibold shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
