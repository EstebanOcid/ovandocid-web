import { useState, useMemo } from 'react'
import { MapPin, Clock, ExternalLink, Search, Store, Wine, Compass, ArrowRight } from 'lucide-react'
import { STORE_CHANNELS, storeLocations } from '../data/storeLocations'

export default function StoreLocatorSection() {
  const [activeChannel, setActiveChannel] = useState('Todos')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedId, setSelectedId] = useState(storeLocations[0]?.id || '')

  const filteredLocations = useMemo(() => {
    return storeLocations.filter((loc) => {
      const matchesChannel =
        activeChannel === 'Todos' || loc.channel === activeChannel
      const q = searchQuery.trim().toLowerCase()
      const matchesQuery =
        !q ||
        loc.name.toLowerCase().includes(q) ||
        loc.city.toLowerCase().includes(q) ||
        loc.zone.toLowerCase().includes(q) ||
        loc.address.toLowerCase().includes(q)
      return matchesChannel && matchesQuery
    })
  }, [activeChannel, searchQuery])

  // Punto activo mostrado en Google Maps (si el filtro actual no lo contiene, usa el primero visible)
  const activeLocation = useMemo(() => {
    const found = filteredLocations.find((loc) => loc.id === selectedId)
    return found || filteredLocations[0] || storeLocations[0]
  }, [filteredLocations, selectedId])

  const mapEmbedUrl = activeLocation
    ? `https://maps.google.com/maps?q=${encodeURIComponent(
        activeLocation.mapQuery
      )}&t=m&z=${activeLocation.zoom || 15}&output=embed&iwloc=near&hl=es`
    : 'https://maps.google.com/maps?q=Santiago,Chile&t=m&z=11&output=embed&hl=es'

  const externalDirectionsUrl = activeLocation
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        activeLocation.mapQuery
      )}`
    : 'https://www.google.com/maps'

  const getChannelIcon = (channel) => {
    if (channel === 'Botillerías & Tiendas') {
      return <Store className="w-3.5 h-3.5 text-copper shrink-0" strokeWidth={1.6} />
    }
    if (channel === 'Bares & Restaurantes') {
      return <Wine className="w-3.5 h-3.5 text-copper shrink-0" strokeWidth={1.6} />
    }
    return <Compass className="w-3.5 h-3.5 text-copper shrink-0" strokeWidth={1.6} />
  }

  return (
    <section
      id="donde-encontrarnos"
      aria-labelledby="donde-encontrarnos-heading"
      className="relative bg-bone text-graphite py-24 sm:py-32 lg:py-36 border-t border-charcoal/10 editorial-grain"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Encabezado editorial */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14 reveal-up">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-copper" />
              <p className="text-xs uppercase tracking-editorial text-copper font-medium">
                Puntos de Venta &amp; Servicio · Chile
              </p>
            </div>
            <h2
              id="donde-encontrarnos-heading"
              className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal text-graphite leading-[1.1] mb-4"
            >
              ¿Dónde <span className="italic text-copper">Encontrarnos</span>?
            </h2>
            <p className="text-sm sm:text-base text-graphite-muted font-light leading-relaxed">
              Encuentra nuestras etiquetas disponibles en tiendas especializadas, cavas, bares de
              coctelería y mesas seleccionadas. Selecciona cualquier punto para explorarlo en el mapa.
            </p>
          </div>

          {/* Buscador rápido por ciudad, barrio o local */}
          <div className="w-full lg:w-80">
            <label htmlFor="store-search-input" className="sr-only">
              Buscar punto de venta por ciudad, comuna o nombre
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-graphite-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
              />
              <input
                id="store-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar ciudad, barrio o local..."
                className="w-full bg-bone-warm/70 border border-charcoal/20 pl-10 pr-4 py-3 text-xs sm:text-sm text-graphite placeholder:text-graphite-muted/60 focus:outline-none focus:border-copper transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Filtros por tipo de punto de venta */}
        <div
          role="tablist"
          aria-label="Filtrar puntos de venta por canal"
          className="flex flex-wrap items-center gap-2 sm:gap-3 pb-4 mb-10 border-b border-charcoal/12 reveal-up"
        >
          {STORE_CHANNELS.map((channel) => {
            const isSelected = activeChannel === channel
            const count =
              channel === 'Todos'
                ? storeLocations.length
                : storeLocations.filter((s) => s.channel === channel).length

            return (
              <button
                key={channel}
                id={`store-filter-${channel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveChannel(channel)}
                className={`px-4 py-2 text-xs uppercase tracking-wideplus transition-all duration-300 ${
                  isSelected
                    ? 'bg-charcoal text-bone font-semibold'
                    : 'bg-transparent text-graphite-muted hover:text-graphite hover:bg-charcoal/5 font-medium'
                }`}
              >
                <span>{channel}</span>
                <sup className="ml-1 text-[10px] opacity-70">0{count}</sup>
              </button>
            )
          })}
        </div>

        {/* Layout principal: Lista interactiva de locales + Mapa Google Maps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Columna izquierda: Lista de Puntos de Venta */}
          <div className="lg:col-span-5 space-y-3.5 max-h-[600px] overflow-y-auto pr-2 editorial-scroll">
            {filteredLocations.length === 0 ? (
              <div className="border border-charcoal/12 bg-bone-warm/60 p-8 text-center space-y-3">
                <p className="font-serif text-2xl text-graphite">
                  Sin resultados en esta búsqueda
                </p>
                <p className="text-xs text-graphite-muted font-light leading-relaxed">
                  Prueba con otra comuna o escríbenos directamente para coordinar despacho directo en
                  tu ciudad.
                </p>
                <button
                  id="store-reset-filters-btn"
                  type="button"
                  onClick={() => {
                    setActiveChannel('Todos')
                    setSearchQuery('')
                  }}
                  className="inline-block pt-2 text-xs uppercase tracking-wideplus text-copper underline underline-offset-4"
                >
                  Ver todos los puntos de venta
                </button>
              </div>
            ) : (
              filteredLocations.map((location) => {
                const isActive = activeLocation?.id === location.id
                return (
                  <div
                    key={location.id}
                    id={`store-card-${location.id}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(location.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedId(location.id)
                      }
                    }}
                    className={`w-full text-left p-5 sm:p-6 border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-charcoal text-bone border-charcoal shadow-[0_14px_34px_rgba(18,18,18,0.16)]'
                        : 'bg-bone-warm/55 text-graphite border-charcoal/12 hover:border-copper/60 hover:bg-bone-warm'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-editorial font-semibold ${
                          isActive ? 'text-amber-gold' : 'text-copper'
                        }`}
                      >
                        {getChannelIcon(location.channel)}
                        <span>{location.badge}</span>
                      </span>
                      <span
                        className={`text-[10px] uppercase tracking-widest ${
                          isActive ? 'text-bone/60' : 'text-graphite-muted'
                        }`}
                      >
                        {location.city}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl leading-snug mb-1">{location.name}</h3>
                    <p
                      className={`text-xs uppercase tracking-widest mb-3 ${
                        isActive ? 'text-amber-gold/80' : 'text-graphite/65'
                      }`}
                    >
                      {location.zone}
                    </p>

                    <div
                      className={`space-y-1.5 text-xs font-light mb-4 ${
                        isActive ? 'text-bone/75' : 'text-graphite-muted'
                      }`}
                    >
                      <p className="flex items-start gap-2">
                        <MapPin
                          className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                            isActive ? 'text-amber-gold' : 'text-copper'
                          }`}
                          strokeWidth={1.6}
                        />
                        <span>{location.address}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Clock
                          className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                            isActive ? 'text-amber-gold' : 'text-copper'
                          }`}
                          strokeWidth={1.6}
                        />
                        <span>{location.schedule}</span>
                      </p>
                    </div>

                    <div
                      className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${
                        isActive ? 'border-bone/12' : 'border-charcoal/10'
                      }`}
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {location.products.map((prod) => (
                          <span
                            key={prod}
                            className={`text-[10px] px-2.5 py-0.5 border ${
                              isActive
                                ? 'border-amber-gold/35 text-amber-gold bg-obsidian'
                                : 'border-charcoal/15 text-graphite bg-bone'
                            }`}
                          >
                            {prod}
                          </span>
                        ))}
                      </div>

                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          location.mapQuery
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-widest font-medium hover:underline ${
                          isActive ? 'text-bone' : 'text-copper'
                        }`}
                      >
                        <span>Cómo llegar</span>
                        <ExternalLink className="w-3 h-3" strokeWidth={1.6} />
                      </a>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {/* Columna derecha: Marco Editorial con Google Maps Embebido Interactivo */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="border border-charcoal/15 bg-charcoal text-bone shadow-[0_24px_60px_rgba(18,18,18,0.12)] overflow-hidden">
              {/* Barra superior del mapa con ubicación activa y coordenadas */}
              <div className="px-5 sm:px-7 py-4 bg-charcoal border-b border-bone/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-amber-gold" />
                    <p className="text-[11px] uppercase tracking-editorial text-amber-gold font-medium">
                      {activeLocation?.city} · {activeLocation?.coordinatesLabel}
                    </p>
                  </div>
                  <p className="font-serif text-xl sm:text-2xl text-bone mt-0.5">
                    {activeLocation?.name}
                  </p>
                </div>

                <a
                  id="google-maps-external-btn"
                  href={externalDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-amber-gold/45 text-[11px] uppercase tracking-wideplus text-amber-gold hover:bg-amber-gold hover:text-charcoal transition-colors shrink-0"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
                </a>
              </div>

              {/* Iframe oficial de Google Maps */}
              <div className="relative w-full h-[380px] sm:h-[460px] bg-obsidian">
                <iframe
                  id="ovando-google-map-iframe"
                  key={activeLocation?.id || 'default-map'}
                  title={`Mapa Google Maps — ${activeLocation?.name || 'Puntos de Venta Ovando Cid'}`}
                  src={mapEmbedUrl}
                  className="w-full h-full border-0 grayscale-[18%] contrast-[1.02] hover:grayscale-0 transition-all duration-500"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Pie editorial del mapa: invitación a nuevos puntos de venta y compra directa */}
              <div className="px-5 sm:px-7 py-4 bg-obsidian border-t border-bone/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-bone/70 font-light">
                  ¿Quieres sumar <strong className="font-medium text-bone">Pupuya</strong> o futuras
                  etiquetas de <strong className="font-medium text-bone">Ovando Cid</strong> a tu
                  local?
                </p>
                <a
                  id="store-map-join-cta"
                  href="#contacto"
                  className="group inline-flex items-center gap-2 text-xs uppercase tracking-wideplus text-amber-gold font-medium hover:text-bone transition-colors shrink-0"
                >
                  <span>Ser Punto de Venta</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.7}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
