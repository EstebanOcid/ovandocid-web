import { useState, useMemo } from 'react'
import { ArrowUpRight, Sparkles, Clock } from 'lucide-react'
import { BRAND_CATEGORIES, brands } from '../data/brands'
import { SHOW_STORE_LOCATOR } from '../data/storeLocations'

/**
 * Placeholder oscuro, sobrio y minimalista para lanzamientos "Próximamente"
 * que aún no cuentan con fotografía de botella adjunta (ej. Noctua).
 */
function MinimalDarkPlaceholder({ brand }) {
  return (
    <div className="relative h-full w-full bg-gradient-to-b from-[#1A1816] via-charcoal to-[#0C0B0A] flex flex-col items-center justify-between p-8 text-center select-none overflow-hidden">
      {/* Marco arquitectónico interior sutil */}
      <div className="pointer-events-none absolute inset-4 border border-amber-gold/15" />

      <span className="relative z-10 text-[10px] uppercase tracking-editorial text-amber-gold/65">
        {brand.placeholderCode || 'RESERVA DE BODEGA'}
      </span>

      {/* Monograma editorial sobrio */}
      <div className="relative z-10 my-auto flex flex-col items-center">
        <div className="w-24 h-24 rounded-full border border-amber-gold/30 flex items-center justify-center mb-5 transition-transform duration-700 group-hover:scale-105">
          <span className="font-serif italic text-5xl text-amber-gold/85">
            {brand.placeholderMonogram || brand.name.charAt(0)}
          </span>
        </div>
        <p className="font-serif text-2xl tracking-wide text-bone/90">{brand.name}</p>
        <div className="my-2.5 h-px w-10 bg-amber-gold/40" />
        <p className="text-[10px] uppercase tracking-editorial text-bone/50">
          {brand.subtitle}
        </p>
      </div>

      <span className="relative z-10 text-[10px] uppercase tracking-widest text-bone/35">
        Ovando Cid · Chile
      </span>
    </div>
  )
}

export default function BrandsSection({ onSelectBrand, onInquireBrand }) {
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filteredBrands = useMemo(() => {
    if (activeCategory === 'Todos') return brands
    return brands.filter((b) => b.category === activeCategory)
  }, [activeCategory])

  // Tarjeta destacada principal (En producción y venta) vs resto del portafolio
  const featuredBrand = filteredBrands.find((b) => b.status === 'available' && b.featured)
  const gridBrands = filteredBrands.filter((b) => b.id !== featuredBrand?.id)

  const getCategoryCount = (category) => {
    if (category === 'Todos') return brands.length
    return brands.filter((b) => b.category === category).length
  }

  return (
    <section
      id="nuestras-marcas"
      aria-labelledby="marcas-heading"
      className="relative bg-bone-warm text-graphite py-24 sm:py-32 lg:py-36 border-t border-charcoal/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Encabezado y filtro modular por categoría */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16 reveal-up">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-copper" />
              <p className="text-xs uppercase tracking-editorial text-copper font-medium">
                Portafolio de Casa Matriz
              </p>
            </div>
            <h2
              id="marcas-heading"
              className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal text-graphite leading-[1.1]"
            >
              Nuestras <span className="italic">Marcas</span> &amp; Creaciones
            </h2>
          </div>

          {/* Barra de filtros por categoría */}
          <div
            role="tablist"
            aria-label="Filtrar marcas por categoría"
            className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-charcoal/12 pb-3"
          >
            {BRAND_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category
              const count = getCategoryCount(category)
              return (
                <button
                  key={category}
                  id={`filter-tab-${category.toLowerCase()}`}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs uppercase tracking-wideplus transition-all duration-300 ${
                    isSelected
                      ? 'bg-charcoal text-bone font-semibold'
                      : 'bg-transparent text-graphite-muted hover:text-graphite hover:bg-charcoal/5 font-medium'
                  }`}
                >
                  <span>{category}</span>
                  <sup className="ml-1 text-[10px] opacity-70">0{count}</sup>
                </button>
              )
            })}
          </div>
        </div>

        {/* 1. TARJETA DESTACADA EN PRODUCCIÓN Y VENTA (ej. PUPUYA) */}
        {featuredBrand && (
          <article
            id={`brand-featured-${featuredBrand.id}`}
            className="mb-14 sm:mb-16 bg-bone border border-charcoal/12 shadow-[0_24px_64px_rgba(18,18,18,0.07)] overflow-hidden transition-all duration-500"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Galería dual de producto (Botella con duraznos + vista costera en hover) */}
              <div
                onClick={() => onSelectBrand(featuredBrand)}
                className="lg:col-span-6 relative group cursor-pointer overflow-hidden bg-charcoal min-h-[400px] sm:min-h-[500px]"
              >
                <img
                  src={featuredBrand.image}
                  alt={`${featuredBrand.name} — ${featuredBrand.subtitle}`}
                  className="h-full w-full object-cover object-center transition-all duration-1000 ease-luxury group-hover:scale-105"
                />
                {featuredBrand.secondaryImage && (
                  <img
                    src={featuredBrand.secondaryImage}
                    alt={`${featuredBrand.name} servicio de aperitivo`}
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-700 ease-luxury group-hover:opacity-100"
                  />
                )}

                {/* Etiqueta visual "Disponible" */}
                <div className="absolute top-5 left-5 z-10 inline-flex items-center gap-2 bg-charcoal/90 backdrop-blur-sm text-bone px-4 py-2 border border-amber-gold/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-gold" />
                  <span className="text-[11px] uppercase tracking-editorial font-medium text-amber-gold">
                    {featuredBrand.statusLabel}
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 z-10 bg-charcoal/80 backdrop-blur-sm px-3.5 py-1.5 text-[10px] uppercase tracking-widest text-bone/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Ver ficha completa
                </div>
              </div>

              {/* Contenido editorial de Pupuya */}
              <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b border-charcoal/10">
                    <span className="text-[11px] uppercase tracking-editorial text-copper font-semibold">
                      {featuredBrand.category} · En Producción y Venta
                    </span>
                    <span className="text-xs tracking-widest uppercase text-graphite-muted font-medium">
                      {featuredBrand.volume} · {featuredBrand.abv} · {featuredBrand.origin}
                    </span>
                  </div>

                  {/* Logotipo caligráfico oficial de Pupuya + título accesible */}
                  {featuredBrand.brandLogo && (
                    <div className="mb-4">
                      <img
                        src={featuredBrand.brandLogo}
                        alt={`Logotipo oficial ${featuredBrand.name}`}
                        className="h-14 sm:h-16 w-auto object-contain"
                      />
                    </div>
                  )}

                  <h3 className="font-serif text-3xl sm:text-4xl text-graphite mb-2">
                    {featuredBrand.name}{' '}
                    <span className="italic font-normal text-copper">
                      — {featuredBrand.subtitle}
                    </span>
                  </h3>

                  <p className="font-serif italic text-lg text-graphite/80 mb-5">
                    {featuredBrand.tagline}
                  </p>

                  <p className="text-sm sm:text-base text-graphite-muted font-light leading-relaxed mb-8">
                    {featuredBrand.description}
                  </p>

                  {/* Resumen rápido de Notas de Cata */}
                  {featuredBrand.tastingNotes && (
                    <div className="bg-bone-warm/80 border border-charcoal/10 p-5 mb-8 space-y-2.5">
                      <p className="text-[10px] uppercase tracking-editorial text-copper font-semibold flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
                        <span>Perfil Sensorial &amp; Notas de Cata</span>
                      </p>
                      <p className="text-xs sm:text-sm text-graphite leading-relaxed">
                        <strong className="font-medium">Nariz:</strong> {featuredBrand.tastingNotes.nose}
                      </p>
                      <p className="text-xs sm:text-sm text-graphite leading-relaxed">
                        <strong className="font-medium">Boca:</strong> {featuredBrand.tastingNotes.palate}
                      </p>
                    </div>
                  )}
                </div>

                {/* Botones de acción */}
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                  <button
                    id={`btn-conocer-${featuredBrand.id}`}
                    type="button"
                    onClick={() => onSelectBrand(featuredBrand)}
                    className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-charcoal text-bone text-xs uppercase tracking-wideplus font-semibold transition-all duration-300 hover:bg-obsidian-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                  >
                    <span>Conocer Pupuya</span>
                  </button>

                  {featuredBrand.websiteUrl && (
                    <a
                      id={`btn-visitar-web-${featuredBrand.id}`}
                      href={featuredBrand.websiteUrl}
                      className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-copper text-bone text-xs uppercase tracking-wideplus font-semibold transition-all duration-300 hover:bg-copper-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                    >
                      <span>{featuredBrand.websiteLabel || 'Visitar Web'}</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                      />
                    </a>
                  )}

                  {SHOW_STORE_LOCATOR ? (
                    <a
                      id={`btn-donde-comprar-${featuredBrand.id}`}
                      href="#donde-encontrarnos"
                      className="inline-flex items-center justify-center px-6 py-4 border border-charcoal/25 text-graphite text-xs uppercase tracking-wideplus font-medium transition-all duration-300 hover:border-charcoal hover:bg-charcoal/5"
                    >
                      Ver Puntos de Venta (Mapa)
                    </a>
                  ) : (
                    <button
                      id={`btn-comercial-${featuredBrand.id}`}
                      type="button"
                      onClick={() => onInquireBrand(featuredBrand)}
                      className="inline-flex items-center justify-center px-6 py-4 border border-charcoal/25 text-graphite text-xs uppercase tracking-wideplus font-medium transition-all duration-300 hover:border-charcoal hover:bg-charcoal/5"
                    >
                      Distribución
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>
        )}

        {/* 2. GRILLA MODULAR ESCALABLE (Próximos lanzamientos y futuras etiquetas) */}
        {gridBrands.length > 0 && (
          <div>
            {activeCategory === 'Todos' && (
              <div className="flex items-center justify-between mb-8 pb-3 border-b border-charcoal/10">
                <p className="text-xs uppercase tracking-editorial text-graphite-muted font-medium">
                  Próximos Lanzamientos &amp; Desarrollos de Bodega
                </p>
                <span className="hidden sm:inline text-[11px] uppercase tracking-widest text-graphite-muted/75">
                  Ediciones Limitadas · Casa Ovando Cid
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gridBrands.map((brand) => {
                const isAvailable = brand.status === 'available'
                return (
                  <article
                    key={brand.id}
                    id={`brand-card-${brand.id}`}
                    onClick={() => onSelectBrand(brand)}
                    className={`group cursor-pointer flex flex-col justify-between overflow-hidden border transition-all duration-500 hover:-translate-y-1.5 ${
                      isAvailable
                        ? 'bg-bone text-graphite border-charcoal/12 shadow-lg'
                        : 'bg-charcoal text-bone border-bone/10 shadow-[0_20px_50px_rgba(18,18,18,0.22)]'
                    }`}
                  >
                    {/* Imagen o Placeholder oscuro minimalista */}
                    <div>
                      <div className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian">
                        {brand.image ? (
                          <>
                            <img
                              src={brand.image}
                              alt={`${brand.name} — ${brand.subtitle}`}
                              loading="lazy"
                              className={`h-full w-full object-cover object-center transition-all duration-1000 ease-luxury group-hover:scale-105 ${
                                isAvailable ? '' : 'brightness-90 contrast-105'
                              }`}
                            />
                            {brand.secondaryImage && (
                              <img
                                src={brand.secondaryImage}
                                alt={`${brand.name} vista alternativa`}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-700 group-hover:opacity-90"
                              />
                            )}
                            {!isAvailable && (
                              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-charcoal/35" />
                            )}
                          </>
                        ) : (
                          <MinimalDarkPlaceholder brand={brand} />
                        )}

                        {/* Etiqueta de estado ("Próximamente" / "En desarrollo" / "Disponible") */}
                        <div className="absolute top-4 left-4 z-10">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[10px] uppercase tracking-editorial font-medium backdrop-blur-sm border ${
                              isAvailable
                                ? 'bg-charcoal/90 text-amber-gold border-amber-gold/40'
                                : 'bg-charcoal/85 text-bone/85 border-bone/20'
                            }`}
                          >
                            {!isAvailable && <Clock className="w-3 h-3 text-amber-gold" strokeWidth={1.6} />}
                            <span>{brand.statusLabel}</span>
                          </span>
                        </div>

                        {/* Categoría arriba a la derecha */}
                        <div className="absolute top-4 right-4 z-10">
                          <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 bg-charcoal/70 backdrop-blur-sm text-amber-gold/90">
                            {brand.category}
                          </span>
                        </div>
                      </div>

                      {/* Cuerpo editorial de la tarjeta */}
                      <div className="p-7 sm:p-8">
                        <div className="flex items-center justify-between text-[11px] uppercase tracking-widest mb-3 opacity-65">
                          <span>{brand.abv}</span>
                          <span>{brand.volume}</span>
                        </div>

                        <h3 className="font-serif text-2xl sm:text-[1.75rem] leading-snug mb-1.5 group-hover:text-amber-gold transition-colors">
                          {brand.name}
                        </h3>
                        <p
                          className={`text-xs uppercase tracking-widest mb-4 ${
                            isAvailable ? 'text-copper' : 'text-amber-gold/85'
                          }`}
                        >
                          {brand.subtitle}
                        </p>

                        <p
                          className={`text-sm font-light leading-relaxed ${
                            isAvailable ? 'text-graphite-muted' : 'text-bone/70'
                          }`}
                        >
                          {brand.description}
                        </p>
                      </div>
                    </div>

                    {/* Pie interactivo de tarjeta */}
                    <div
                      className={`px-7 sm:px-8 py-4 border-t flex items-center justify-between text-xs uppercase tracking-wideplus font-medium transition-colors ${
                        isAvailable
                          ? 'border-charcoal/10 text-graphite group-hover:text-copper'
                          : 'border-bone/10 text-bone/80 group-hover:text-amber-gold'
                      }`}
                    >
                      <span>{isAvailable ? `Conocer ${brand.name}` : 'Explorar Avance & Ficha'}</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.6}
                      />
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
