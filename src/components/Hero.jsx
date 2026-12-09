import { useState, useEffect } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const HERO_MEDIA = [
  {
    id: '01',
    src: './assets/hero-goblet-chiaroscuro.jpg',
    objectPosition: 'object-center',
  },
  {
    id: '02',
    src: './assets/craft-barrel-airlock.jpg',
    objectPosition: 'object-[center_42%]',
  },
  {
    id: '03',
    src: './assets/pupuya-coastal-sunset.jpg',
    objectPosition: 'object-[center_52%]',
  },
]

export default function Hero() {
  const { t } = useLanguage()
  const [activeSlide, setActiveSlide] = useState(0)
  const [scrollY, setScrollY] = useState(0)

  const chapters = HERO_MEDIA.map((media, idx) => ({
    ...media,
    ...(t.hero.chapters[idx] || {}),
  }))

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_MEDIA.length)
    }, 6800)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 1.2) {
        setScrollY(window.scrollY)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const parallaxOffset = Math.min(scrollY * 0.24, 150)

  return (
    <section
      id="inicio"
      aria-label={t.hero.sectionAria}
      className="relative min-h-screen w-full overflow-hidden bg-charcoal text-bone flex flex-col justify-between"
    >
      {/* Fotografías atmosféricas del proyecto con parallax sutil */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxOffset}px, 0)` }}
      >
        {chapters.map((chapter, index) => {
          const isActive = index === activeSlide
          return (
            <div
              key={chapter.id}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-luxury ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={chapter.src}
                alt={chapter.alt}
                className={`h-[112%] w-full object-cover ${chapter.objectPosition} transition-transform duration-[8000ms] ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>
          )
        })}

        {/* Overlays oscuros editoriales para máxima legibilidad y atmósfera Campari */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/65 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/55" />
      </div>

      {/* Espaciador superior para navbar */}
      <div className="h-24 sm:h-28" />

      {/* Contenido central editorial */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4 mb-7">
            <span className="h-px w-10 bg-amber-gold" />
            <p className="text-[11px] sm:text-xs uppercase tracking-editorial text-amber-gold font-medium">
              {t.hero.kicker}
            </p>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-bone leading-[1.06] mb-7">
            {t.hero.titleStart}{' '}
            <span className="italic text-amber-gold">{t.hero.titleOrigin}</span>{' '}
            {t.hero.titleConjunction}{' '}
            <span className="italic">{t.hero.titleCharacter}</span>
          </h1>

          <p className="text-base sm:text-lg text-bone/80 font-light leading-relaxed max-w-xl mb-10">
            <strong className="font-medium text-bone">{t.hero.subtitleBrand}</strong>{' '}
            {t.hero.subtitleRest}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6">
            <a
              id="hero-cta-portfolio"
              href="#nuestras-marcas"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-amber-gold text-charcoal text-xs uppercase tracking-wideplus font-semibold transition-all duration-300 hover:bg-copper hover:text-bone focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-gold"
            >
              <span>{t.hero.ctaPortfolio}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </a>

            <a
              id="hero-cta-house"
              href="#la-casa"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-bone/30 text-bone text-xs uppercase tracking-wideplus font-medium transition-all duration-300 hover:border-bone hover:bg-bone/10"
            >
              <span>{t.hero.ctaHouse}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Barra inferior editorial: selector de capítulos atmosféricos + indicador de scroll */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-12 pb-8 sm:pb-10">
        <div className="border-t border-bone/15 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-x-5 sm:gap-x-8 gap-y-2">
            {chapters.map((chapter, index) => {
              const isActive = index === activeSlide
              return (
                <button
                  key={chapter.id}
                  id={`hero-chapter-${chapter.id}`}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`group text-left flex items-center gap-2.5 py-1 transition-colors ${
                    isActive ? 'text-bone' : 'text-bone/45 hover:text-bone/75'
                  }`}
                >
                  <span
                    className={`text-[11px] font-medium tracking-widest ${
                      isActive ? 'text-amber-gold' : 'text-bone/40'
                    }`}
                  >
                    {chapter.id}
                  </span>
                  <span className="text-[11px] uppercase tracking-widest whitespace-nowrap">
                    {chapter.label}
                  </span>
                  <span
                    className={`h-px transition-all duration-500 ${
                      isActive ? 'w-7 bg-amber-gold' : 'w-0 bg-bone/30'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          <a
            href="#la-casa"
            aria-label={t.hero.scrollAria}
            className="hidden sm:inline-flex items-center gap-2.5 text-[11px] uppercase tracking-editorial text-bone/65 hover:text-amber-gold transition-colors"
          >
            <span>{t.hero.discover}</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  )
}
