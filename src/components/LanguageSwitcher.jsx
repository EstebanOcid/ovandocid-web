import { Globe } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * Selector minimalista editorial de idiomas (ES · EN · PT · RU)
 * inspirado en sitios corporativos internacionales de lujo (Campari Group).
 */
export default function LanguageSwitcher({
  tone = 'dark', // 'dark' (sobre fondo oscuro) | 'light' (sobre fondo hueso #F8F7F4)
  idPrefix = 'lang-switch',
  showIcon = true,
}) {
  const { lang, setLang, languages, t } = useLanguage()
  const isOnLight = tone === 'light'

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="inline-flex items-center gap-1.5"
    >
      {showIcon && (
        <Globe
          className={`w-3.5 h-3.5 mr-0.5 shrink-0 ${
            isOnLight ? 'text-copper' : 'text-amber-gold/85'
          }`}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
      <div className="inline-flex items-center">
        {languages.map((item, index) => {
          const isActive = item.code === lang
          return (
            <span key={item.code} className="inline-flex items-center">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={`mx-1 text-[10px] select-none ${
                    isOnLight ? 'text-charcoal/20' : 'text-bone/20'
                  }`}
                >
                  /
                </span>
              )}
              <button
                id={`${idPrefix}-${item.code}`}
                type="button"
                onClick={() => setLang(item.code)}
                title={item.name}
                aria-pressed={isActive}
                className={`px-1 py-0.5 text-[11px] uppercase tracking-widest transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-copper ${
                  isActive
                    ? isOnLight
                      ? 'text-copper font-semibold underline underline-offset-4'
                      : 'text-amber-gold font-semibold underline underline-offset-4'
                    : isOnLight
                      ? 'text-graphite/60 hover:text-graphite font-normal'
                      : 'text-bone/55 hover:text-bone font-normal'
                }`}
              >
                {item.label}
              </button>
            </span>
          )
        })}
      </div>
    </div>
  )
}
