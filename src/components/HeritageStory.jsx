import { CheckCircle2, Leaf, Mountain, Star, WifiOff } from 'lucide-react'
import FadeInSection from './FadeInSection'
import { HERITAGE_STORY, PROPERTY_INFO, TRUST_BADGES } from '../data/homestayData'

const BADGE_ICONS = {
  Star,
  Mountain,
  Leaf,
  WifiOff,
}

export default function HeritageStory() {
  return (
    <section id="heritage" className="py-20 sm:py-24 bg-mist bg-estate-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Architectural Trust Ledger */}
        <FadeInSection>
          <div className="bg-white/90 backdrop-blur-sm border border-sand rounded-3xl shadow-soft grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-sand mb-16 sm:mb-20 overflow-hidden">
            {TRUST_BADGES.map((badge) => {
              const Icon = BADGE_ICONS[badge.icon] || Star
              return (
                <div
                  key={badge.id}
                  className="p-6 sm:p-7 flex items-start gap-4 hover:bg-sage-soft/50 transition-colors"
                >
                  <div className="w-11 h-11 rounded-full bg-sage-soft text-forest border border-sage-mist flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-coffee leading-none">
                      {badge.value}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-terracotta mt-1.5">
                      {badge.label}
                    </p>
                    <p className="text-xs text-coffee/65 mt-0.5">{badge.detail}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </FadeInSection>

        {/* Story Asymmetric Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial Copy */}
          <FadeInSection className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest mb-3">
              <span className="w-8 h-[1px] bg-terracotta" />
              <span>{HERITAGE_STORY.eyebrow}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-coffee leading-[1.12]">
              {HERITAGE_STORY.title}
            </h2>

            <p className="mt-3 text-sm italic text-forest font-medium flex items-center gap-2">
              <Leaf className="w-4 h-4 text-terracotta" />
              <span>{PROPERTY_INFO.meaningNote}</span>
            </p>

            <p className="mt-5 text-base sm:text-lg text-coffee/90 leading-relaxed font-medium">
              {HERITAGE_STORY.lead}
            </p>

            <div className="mt-4 space-y-4 text-sm sm:text-base text-coffee/75 leading-relaxed">
              {HERITAGE_STORY.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HERITAGE_STORY.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-coffee/85 bg-sage-soft/65 border border-sage-mist rounded-xl p-3.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeInSection>

          {/* Botanical Arched Collage */}
          <FadeInSection className="lg:col-span-6" delay={120}>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-7 relative rounded-t-[7rem] rounded-b-2xl overflow-hidden border border-sand shadow-soft group bg-coffee">
                <img
                  src={HERITAGE_STORY.images[0].src}
                  alt={HERITAGE_STORY.images[0].alt}
                  loading="lazy"
                  className="w-full h-80 sm:h-[28rem] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-coffee-dark/85 via-coffee-dark/35 to-transparent p-5">
                  <p className="text-xs sm:text-sm text-white font-medium">
                    {HERITAGE_STORY.images[0].caption}
                  </p>
                </div>
              </div>

              <div className="sm:col-span-5 flex flex-col gap-5">
                <div className="relative rounded-2xl overflow-hidden border border-sand shadow-soft flex-1 group">
                  <img
                    src={HERITAGE_STORY.images[1].src}
                    alt={HERITAGE_STORY.images[1].alt}
                    loading="lazy"
                    className="w-full h-56 sm:h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-coffee-dark/85 via-coffee-dark/30 to-transparent p-4">
                    <p className="text-xs text-white font-medium">
                      {HERITAGE_STORY.images[1].caption}
                    </p>
                  </div>
                </div>

                <div className="bg-forest-deep text-white rounded-2xl p-6 shadow-moss border border-forest-light/30 relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-terracotta/20 blur-xl" />
                  <p className="text-[10px] uppercase tracking-[0.2em] text-terracotta-light font-semibold">
                    Estate Philosophy
                  </p>
                  <p className="font-serif text-2xl font-semibold mt-1">
                    Unplugged by Design
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-sage-mist/90 leading-relaxed">
                    No televisions in guest rooms—just evening campfires, rustling silver oaks, and unhurried family conversations.
                  </p>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}
