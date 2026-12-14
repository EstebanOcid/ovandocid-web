import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function CraftVisionSection() {
  const { t } = useLanguage()

  return (
    <section
      id="oficio-y-origen"
      aria-labelledby="oficio-heading"
      className="relative bg-charcoal text-bone py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Textura fotográfica atmosférica lateral sutil */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-1/2 opacity-20">
        <img
          src="./assets/craft-barrel-airlock.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Narrativa de Visión: Laboratorio Vivo */}
          <div className="lg:col-span-7 reveal-up">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-amber-gold" />
              <p className="text-xs uppercase tracking-editorial text-amber-gold font-medium">
                {t.craft.kicker}
              </p>
            </div>

            <h2
              id="oficio-heading"
              className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-normal text-bone leading-[1.1] mb-8"
            >
              {t.craft.titleStart}{' '}
              <span className="italic text-amber-gold">{t.craft.titleHighlight}</span>
              {t.craft.titleEnd ? ` ${t.craft.titleEnd}` : ''}
            </h2>

            <p className="text-base sm:text-lg text-bone/75 font-light leading-relaxed max-w-2xl mb-10">
              {t.craft.bodyStart}{' '}
              <strong className="font-medium text-bone">{t.craft.bodyBrand}</strong>{' '}
              {t.craft.bodyEnd}
            </p>

            {/* Disciplinas de la casa */}
            <div className="space-y-6 border-t border-bone/12 pt-8 mb-11">
              {t.craft.disciplines.map((item) => (
                <div key={item.code} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span className="font-serif italic text-amber-gold text-lg">{item.code}.</span>
                    <h3 className="text-xs uppercase tracking-widest text-bone font-semibold">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm text-bone/65 font-light leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Invitación a alianzas comerciales */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <a
                id="craft-cta-partner"
                href="#contacto"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-amber-gold text-charcoal text-xs uppercase tracking-wideplus font-semibold transition-all duration-300 hover:bg-copper hover:text-bone"
              >
                <span>{t.craft.ctaPartner}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </a>
              <span className="text-xs uppercase tracking-widest text-bone/50">
                {t.craft.partnerChannels}
              </span>
            </div>
          </div>

          {/* Mosaico editorial derecho */}
          <div className="lg:col-span-5 space-y-6 reveal-up reveal-delay-1">
            <figure className="border border-bone/12 bg-obsidian overflow-hidden">
              <img
                src="./assets/beers-trio-goblets.jpg"
                alt={t.craft.gobletsAlt}
                loading="lazy"
                className="w-full aspect-[3/2] object-cover transition-transform duration-1000 ease-luxury hover:scale-105"
              />
              <figcaption className="px-5 py-3.5 text-[11px] uppercase tracking-widest text-bone/65 flex items-center justify-between border-t border-bone/10">
                <span>{t.craft.gobletsCaptionLeft}</span>
                <span className="text-amber-gold">{t.craft.gobletsCaptionRight}</span>
              </figcaption>
            </figure>

            <div className="grid grid-cols-2 gap-6">
              <figure className="border border-bone/12 bg-obsidian overflow-hidden">
                <img
                  src="./assets/pupuya-neon-bar.jpg"
                  alt={t.craft.neonAlt}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover transition-transform duration-1000 ease-luxury hover:scale-105"
                />
              </figure>
              <div className="border border-amber-gold/25 bg-obsidian/90 p-6 flex flex-col justify-between">
                <span className="text-[10px] uppercase tracking-editorial text-amber-gold">
                  {t.craft.onTradeKicker}
                </span>
                <div>
                  <p className="font-serif text-2xl text-bone leading-snug mb-2">
                    {t.craft.onTradeTitle}
                  </p>
                  <p className="text-xs text-bone/65 font-light leading-relaxed">
                    {t.craft.onTradeBody}
                  </p>
                </div>
                <span className="h-px w-8 bg-amber-gold/50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
