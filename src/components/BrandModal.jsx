import { useState, useEffect } from 'react'
import { X, Wine, FileText, Utensils, ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function BrandModal({ brand, onClose, onInquire, onLocateStores }) {
  const { lang, t } = useLanguage()
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [activeTab, setActiveTab] = useState('cata')

  useEffect(() => {
    if (!brand) return
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (!document.getElementById('age-gate-modal')) {
        document.body.style.overflow = ''
      }
    }
  }, [brand, onClose])

  if (!brand) return null

  const isAvailable = brand.status === 'available'
  const hasTargetProfileOnly = Boolean(brand.targetProfile && !brand.tastingNotes)
  const translatedCategory =
    t.brandsSection.categories[brand.category] || brand.category

  const galleryItems =
    brand.gallery && brand.gallery.length > 0
      ? brand.gallery
      : brand.image
        ? [{ src: brand.image, caption: `${brand.name} — ${brand.subtitle}` }]
        : []

  const currentMedia = galleryItems[activeImageIdx] || null

  return (
    <div
      id="brand-detail-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brand-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 lg:p-10 bg-charcoal/85 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className={`relative w-full max-w-6xl max-h-[92vh] overflow-y-auto border shadow-2xl ${
          isAvailable
            ? 'bg-bone text-graphite border-charcoal/15'
            : 'bg-charcoal text-bone border-bone/15'
        }`}
      >
        <button
          id="brand-modal-close"
          type="button"
          onClick={onClose}
          aria-label={t.brandModal.closeAria}
          className={`fixed sm:absolute top-5 right-5 z-30 p-2.5 border transition-colors ${
            isAvailable
              ? 'bg-bone/90 border-charcoal/20 text-graphite hover:bg-charcoal hover:text-bone'
              : 'bg-charcoal/90 border-bone/25 text-bone hover:bg-amber-gold hover:text-charcoal'
          }`}
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Columna izquierda: Galería fotográfica */}
          <div className="lg:col-span-5 bg-obsidian text-bone flex flex-col justify-between">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal">
              {currentMedia ? (
                <>
                  <img
                    src={currentMedia.src}
                    alt={currentMedia.caption}
                    className="h-full w-full object-cover object-center transition-all duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent p-5">
                    <p className="text-xs text-bone/85 font-light">{currentMedia.caption}</p>
                  </div>
                </>
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-b from-obsidian to-charcoal">
                  <div className="w-24 h-24 rounded-full border border-amber-gold/35 flex items-center justify-center mb-5">
                    <span className="font-serif italic text-5xl text-amber-gold">
                      {brand.placeholderMonogram || brand.name.charAt(0)}
                    </span>
                  </div>
                  <p className="font-serif text-3xl text-bone mb-2">{brand.name}</p>
                  <p className="text-xs uppercase tracking-editorial text-amber-gold/80">
                    {brand.placeholderCode || t.brandModal.restingInCellar}
                  </p>
                </div>
              )}

              <div className="absolute top-4 left-4 bg-charcoal/90 border border-amber-gold/40 px-3.5 py-1.5 text-[10px] uppercase tracking-editorial text-amber-gold">
                {brand.statusLabel}
              </div>
            </div>

            {galleryItems.length > 1 && (
              <div className="p-4 bg-charcoal border-t border-bone/10 grid grid-cols-5 gap-2.5">
                {galleryItems.map((item, idx) => (
                  <button
                    key={item.src}
                    id={`modal-gallery-thumb-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative aspect-square overflow-hidden border transition-all ${
                      activeImageIdx === idx
                        ? 'border-amber-gold opacity-100 ring-1 ring-amber-gold'
                        : 'border-bone/15 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Columna derecha: Dossier técnico, notas de cata / perfil buscado y coctelería */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4 pr-10">
                <span
                  className={`text-[11px] uppercase tracking-editorial font-semibold ${
                    isAvailable ? 'text-copper' : 'text-amber-gold'
                  }`}
                >
                  {translatedCategory} · {brand.origin}
                </span>
                <span className="opacity-35">|</span>
                <span className="text-xs uppercase tracking-widest opacity-75">
                  {brand.volume} · {brand.abv}
                </span>
              </div>

              {brand.brandLogo && (
                <div className="mb-3">
                  <img
                    src={isAvailable ? brand.brandLogo : brand.brandLogoLight || brand.brandLogo}
                    alt={brand.name}
                    className="h-12 w-auto object-contain"
                  />
                </div>
              )}

              <h3 id="brand-modal-title" className="font-serif text-3xl sm:text-4xl mb-1.5">
                {brand.name}{' '}
                <span className={`italic font-normal ${isAvailable ? 'text-copper' : 'text-amber-gold'}`}>
                  — {brand.subtitle}
                </span>
              </h3>

              <p className="text-xs uppercase tracking-widest opacity-65 mb-5">
                {brand.denomination}
              </p>

              <p
                className={`text-sm sm:text-base font-light leading-relaxed mb-7 ${
                  isAvailable ? 'text-graphite-muted' : 'text-bone/75'
                }`}
              >
                {brand.story || brand.description}
              </p>

              {/* Pestañas internas */}
              <div
                className={`flex flex-wrap gap-2 border-b pb-3 mb-7 ${
                  isAvailable ? 'border-charcoal/12' : 'border-bone/15'
                }`}
              >
                <button
                  id="modal-tab-cata"
                  type="button"
                  onClick={() => setActiveTab('cata')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wideplus font-medium transition-colors ${
                    activeTab === 'cata'
                      ? isAvailable
                        ? 'bg-charcoal text-bone'
                        : 'bg-amber-gold text-charcoal font-semibold'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <Wine className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>
                    {hasTargetProfileOnly
                      ? t.brandModal.tabTargetProfile
                      : t.brandModal.tabTasting}
                  </span>
                </button>

                <button
                  id="modal-tab-ficha"
                  type="button"
                  onClick={() => setActiveTab('ficha')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wideplus font-medium transition-colors ${
                    activeTab === 'ficha'
                      ? isAvailable
                        ? 'bg-charcoal text-bone'
                        : 'bg-amber-gold text-charcoal font-semibold'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>{t.brandModal.tabTech}</span>
                </button>

                {brand.perfectServe && (
                  <button
                    id="modal-tab-cocteleria"
                    type="button"
                    onClick={() => setActiveTab('cocteleria')}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wideplus font-medium transition-colors ${
                      activeTab === 'cocteleria'
                        ? isAvailable
                          ? 'bg-charcoal text-bone'
                          : 'bg-amber-gold text-charcoal font-semibold'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <Utensils className="w-3.5 h-3.5" strokeWidth={1.6} />
                    <span>{t.brandModal.tabCocktails}</span>
                  </button>
                )}
              </div>

              {/* Productos disponibles: 4 bloques de Notas de Cata */}
              {activeTab === 'cata' && brand.tastingNotes && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                  {[
                    { label: t.brandModal.colorLabel, value: brand.tastingNotes.color },
                    { label: t.brandModal.noseLabel, value: brand.tastingNotes.nose },
                    { label: t.brandModal.palateLabel, value: brand.tastingNotes.palate },
                    { label: t.brandModal.finishLabel, value: brand.tastingNotes.finish },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className={`p-4 border ${
                        isAvailable
                          ? 'bg-bone-warm/70 border-charcoal/10'
                          : 'bg-obsidian border-bone/10'
                      }`}
                    >
                      <p
                        className={`text-[10px] uppercase tracking-editorial font-semibold mb-1.5 ${
                          isAvailable ? 'text-copper' : 'text-amber-gold'
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="text-sm font-light leading-relaxed opacity-90">{item.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Productos en desarrollo: único bloque limpio "Perfil buscado" */}
              {activeTab === 'cata' && hasTargetProfileOnly && (
                <div
                  id="modal-target-profile-block"
                  className={`p-6 border mb-8 ${
                    isAvailable
                      ? 'bg-bone-warm/70 border-charcoal/10'
                      : 'bg-obsidian border-bone/12'
                  }`}
                >
                  <p
                    className={`text-[10px] uppercase tracking-editorial font-semibold mb-2.5 ${
                      isAvailable ? 'text-copper' : 'text-amber-gold'
                    }`}
                  >
                    {t.brandModal.targetProfileLabel}
                  </p>
                  <p className="text-sm sm:text-base font-light leading-relaxed opacity-90">
                    {brand.targetProfile}
                  </p>
                </div>
              )}

              {activeTab === 'ficha' && brand.technicalSheet && (
                <div className="mb-8 divide-y divide-current/10 border-t border-b border-current/10">
                  {brand.technicalSheet.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                    >
                      <span className="text-xs uppercase tracking-widest opacity-65">
                        {row.label}
                      </span>
                      <span className="font-medium sm:text-right">{row.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'cocteleria' && brand.perfectServe && (
                <div className="space-y-6 mb-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {brand.perfectServe.map((serve) => (
                      <div
                        key={serve.name}
                        className="border border-charcoal/12 bg-bone-warm/60 overflow-hidden"
                      >
                        {serve.image && (
                          <div className="h-44 overflow-hidden bg-charcoal">
                            <img
                              src={serve.image}
                              alt={serve.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="p-4">
                          <p className="text-[10px] uppercase tracking-editorial text-copper font-semibold mb-1">
                            {serve.subtitle}
                          </p>
                          <h4 className="font-serif text-xl text-graphite mb-2">{serve.name}</h4>
                          <p className="text-xs text-graphite-muted italic mb-3">
                            {t.brandModal.glasswarePrefix} {serve.glassware}
                          </p>
                          <ul className="space-y-1 text-xs text-graphite leading-relaxed">
                            {serve.recipe.map((step) => (
                              <li key={step} className="flex items-start gap-1.5">
                                <span className="text-copper mt-0.5">•</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>

                  {brand.pairings && (
                    <div className="p-5 border border-charcoal/12 bg-bone">
                      <p className="text-[10px] uppercase tracking-editorial text-copper font-semibold mb-3">
                        {t.brandModal.pairingTitle}
                      </p>
                      <ul className="space-y-2 text-xs sm:text-sm text-graphite-muted font-light">
                        {brand.pairings.map((pairing) => (
                          <li key={pairing} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-copper shrink-0 mt-0.5"
                              strokeWidth={1.6}
                            />
                            <span>{pairing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* CTA Web Oficial + Contacto Comercial */}
            <div
              className={`pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isAvailable ? 'border-charcoal/12' : 'border-bone/15'
              }`}
            >
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full justify-end">
                {isAvailable && onLocateStores && (
                  <button
                    id="modal-cta-ver-mapa"
                    type="button"
                    onClick={onLocateStores}
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 border border-charcoal/25 text-graphite text-xs uppercase tracking-wideplus font-medium transition-all duration-300 hover:border-copper hover:text-copper"
                  >
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.7} />
                    <span>{t.brandModal.storesMapBtn}</span>
                  </button>
                )}

                <button
                  id="modal-cta-comprar-contacto"
                  type="button"
                  onClick={() => onInquire(brand)}
                  className={`group inline-flex items-center justify-center gap-2.5 px-6 py-4 text-xs uppercase tracking-wideplus font-semibold transition-all duration-300 shrink-0 ${
                    brand.websiteUrl
                      ? 'border border-charcoal/25 text-graphite hover:border-charcoal hover:bg-charcoal hover:text-bone'
                      : isAvailable
                        ? 'bg-copper text-bone hover:bg-charcoal'
                        : 'bg-amber-gold text-charcoal hover:bg-copper hover:text-bone'
                  }`}
                >
                  <span>
                    {isAvailable
                      ? t.brandModal.commercialContactBtn
                      : t.brandModal.launchInfoBtn}
                  </span>
                  {!brand.websiteUrl && (
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  )}
                </button>

                {brand.websiteUrl && (
                  <a
                    id="modal-cta-visitar-web"
                    href={`${brand.websiteUrl}?lang=${lang}`}
                    className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-copper text-bone text-xs uppercase tracking-wideplus font-semibold transition-all duration-300 hover:bg-charcoal shrink-0"
                  >
                    <span>{brand.websiteLabel || t.brandModal.visitWebBtn}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
