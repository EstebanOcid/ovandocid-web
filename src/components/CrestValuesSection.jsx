import { useState } from 'react'
import { MousePointerClick, Pin } from 'lucide-react'
import { CREST_VALUES } from '../data/brands'

const CX = 281
const CY = 439

function polarToCartesian(cx, cy, radius, angleInDegrees) {
  const rad = (angleInDegrees * Math.PI) / 180
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  }
}

function describeAnnularSector(cx, cy, innerR, outerR, startAngle, endAngle) {
  const outerStart = polarToCartesian(cx, cy, outerR, startAngle)
  const outerEnd = polarToCartesian(cx, cy, outerR, endAngle)
  const innerEnd = polarToCartesian(cx, cy, innerR, endAngle)
  const innerStart = polarToCartesian(cx, cy, innerR, startAngle)
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1'

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z',
  ].join(' ')
}

function describeArc(cx, cy, radius, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, radius, startAngle)
  const end = polarToCartesian(cx, cy, radius, endAngle)
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1'
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`
}

export default function CrestValuesSection() {
  // `pinnedId` guarda el concepto que queda fijo al hacer clic;
  // `hoveredId` muestra al instante el concepto por donde pasa el cursor.
  const [pinnedId, setPinnedId] = useState(CREST_VALUES[0].id)
  const [hoveredId, setHoveredId] = useState(null)

  const displayedId = hoveredId || pinnedId
  const activeConcept =
    CREST_VALUES.find((item) => item.id === displayedId) || CREST_VALUES[0]

  return (
    <section
      id="emblema-ovando-cid"
      aria-labelledby="emblema-heading"
      className="relative bg-charcoal text-bone py-24 sm:py-32 lg:py-36 border-t border-amber-gold/15 overflow-hidden"
    >
      {/* Resplandor radial sutil detrás del escudo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-amber-gold/[0.045] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Columna izquierda: Escudo Original Completo e Interactivo */}
          <div className="lg:col-span-5 flex flex-col items-center reveal-up">
            <div className="relative w-full max-w-[360px] sm:max-w-[410px] mx-auto select-none">
              <img
                src="./assets/logo-completo-crest.png"
                alt="Emblema completo de Casa Ovando Cid — Navidad, Chile: Respeto, Innovación, Paciencia y Constancia"
                width="568"
                height="832"
                className="w-full h-auto block pointer-events-none"
              />

              {/* Capa SVG interactiva calibrada exactamente sobre los 4 conceptos del anillo */}
              <svg
                viewBox="0 0 568 832"
                className="absolute inset-0 w-full h-full"
                aria-label="Conceptos interactivos del emblema Ovando Cid"
              >
                {CREST_VALUES.map((concept) => {
                  const isDisplayed = concept.id === displayedId
                  const isPinned = concept.id === pinnedId
                  const midAngle = (concept.startAngle + concept.endAngle) / 2
                  const beacon = polarToCartesian(CX, CY, 182, midAngle)
                  const sectorPath = describeAnnularSector(
                    CX,
                    CY,
                    133,
                    168,
                    concept.startAngle,
                    concept.endAngle
                  )
                  const hitPath = describeAnnularSector(
                    CX,
                    CY,
                    116,
                    190,
                    concept.startAngle - 5,
                    concept.endAngle + 5
                  )
                  const outerGuideArc = describeArc(
                    CX,
                    CY,
                    175,
                    concept.startAngle + 2,
                    concept.endAngle - 2
                  )

                  return (
                    <g
                      key={concept.id}
                      id={`crest-hotspot-${concept.id}`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isPinned}
                      aria-label={`${concept.name} — pasa el cursor para explorar o haz clic para fijar`}
                      onClick={() => setPinnedId(concept.id)}
                      onMouseEnter={() => setHoveredId(concept.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(concept.id)}
                      onBlur={() => setHoveredId(null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setPinnedId(concept.id)
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <title>{`${concept.name} — Pasa el mouse para leer o haz clic para dejar fijo`}</title>

                      {/* Resaltado ámbar/cobre sobre la palabra en el anillo del escudo */}
                      <path
                        d={sectorPath}
                        fill={
                          isDisplayed
                            ? 'rgba(197, 155, 95, 0.27)'
                            : isPinned
                              ? 'rgba(197, 155, 95, 0.10)'
                              : 'rgba(197, 155, 95, 0)'
                        }
                        stroke={
                          isDisplayed
                            ? '#C59B5F'
                            : isPinned
                              ? 'rgba(197, 155, 95, 0.45)'
                              : 'transparent'
                        }
                        strokeWidth={isDisplayed ? '2.2' : '1.3'}
                        className="transition-all duration-200"
                      />

                      {/* Arco guía exterior fino */}
                      <path
                        d={outerGuideArc}
                        fill="none"
                        stroke={
                          isDisplayed
                            ? '#C59B5F'
                            : 'rgba(197, 155, 95, 0.34)'
                        }
                        strokeWidth={isDisplayed ? '2.5' : '1.2'}
                        strokeDasharray={isDisplayed ? 'none' : '3 4'}
                        className="transition-all duration-200"
                      />

                      {/* Punto indicador exterior */}
                      <circle
                        cx={beacon.x}
                        cy={beacon.y}
                        r={isDisplayed ? 5.5 : 3.2}
                        fill={isDisplayed || isPinned ? '#C59B5F' : '#181715'}
                        stroke="#C59B5F"
                        strokeWidth="1.6"
                        className="transition-all duration-200"
                      />

                      {/* Área sensible amplia para hover fluido y clic cómodo */}
                      <path d={hitPath} fill="transparent" />
                    </g>
                  )
                })}
              </svg>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-amber-gold/80 text-center">
              <MousePointerClick className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
              <span>Pasa el cursor por cada concepto o haz clic para fijarlo</span>
            </p>
          </div>

          {/* Columna derecha: Filosofía del Emblema + Definición Interactiva */}
          <div className="lg:col-span-7 reveal-up reveal-delay-1">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-amber-gold" />
              <p className="text-xs uppercase tracking-editorial text-amber-gold font-medium">
                El Emblema de la Casa · Navidad, Chile
              </p>
            </div>

            <h2
              id="emblema-heading"
              className="font-serif text-3xl sm:text-5xl font-normal text-bone leading-[1.12] mb-5"
            >
              Cuatro principios grabados en nuestro{' '}
              <span className="italic text-amber-gold">sello de origen.</span>
            </h2>

            <p className="text-sm sm:text-base text-bone/70 font-light leading-relaxed max-w-2xl mb-9">
              Nuestro escudo reúne los símbolos que custodian el oficio de{' '}
              <strong className="font-medium text-bone">Ovando Cid</strong>: la mirada nocturna del
              búho en bodega, las espigas de grano, las flores de lúpulo y los cuatro valores que
              rigen cada creación nacida en Navidad, Chile.
            </p>

            {/* Botonera sincronizada de los 4 conceptos (también responde a hover + clic) */}
            <div
              role="tablist"
              aria-label="Valores del emblema Ovando Cid"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-8"
            >
              {CREST_VALUES.map((concept) => {
                const isDisplayed = concept.id === displayedId
                const isPinned = concept.id === pinnedId
                return (
                  <button
                    key={concept.id}
                    id={`crest-tab-${concept.id}`}
                    role="tab"
                    aria-selected={isDisplayed}
                    type="button"
                    onClick={() => setPinnedId(concept.id)}
                    onMouseEnter={() => setHoveredId(concept.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(concept.id)}
                    onBlur={() => setHoveredId(null)}
                    className={`relative px-4 py-3.5 border text-left transition-all duration-200 ${
                      isDisplayed
                        ? 'bg-amber-gold text-charcoal border-amber-gold shadow-[0_10px_28px_rgba(197,155,95,0.18)]'
                        : isPinned
                          ? 'bg-obsidian text-bone border-amber-gold/45'
                          : 'bg-obsidian/80 text-bone/80 border-bone/15 hover:border-amber-gold/55 hover:text-bone'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-[10px] tracking-editorial uppercase ${
                          isDisplayed ? 'text-charcoal/75 font-semibold' : 'text-amber-gold/80'
                        }`}
                      >
                        {concept.number}
                      </span>
                      {isPinned && (
                        <Pin
                          className={`w-3 h-3 ${
                            isDisplayed ? 'text-charcoal/80' : 'text-amber-gold/80'
                          }`}
                          strokeWidth={1.8}
                        />
                      )}
                    </div>
                    <span className="block font-serif text-xl leading-none font-medium">
                      {concept.name}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Contenedor de altura 100% fija mediante superposición CSS Grid (toma siempre el alto del texto más extenso sin mover un solo píxel) */}
            <div
              id="crest-active-definition"
              aria-live="polite"
              className="grid grid-cols-1 grid-rows-1 border border-amber-gold/30 bg-obsidian shadow-2xl"
            >
              {CREST_VALUES.map((concept) => {
                const isCurrent = concept.id === activeConcept.id
                const isConceptPinned = concept.id === pinnedId
                return (
                  <article
                    key={concept.id}
                    aria-hidden={!isCurrent}
                    className={`col-start-1 row-start-1 relative p-7 sm:p-10 flex flex-col justify-between transition-opacity duration-200 ease-out ${
                      isCurrent
                        ? 'opacity-100 z-10 pointer-events-auto'
                        : 'opacity-0 z-0 pointer-events-none select-none'
                    }`}
                  >
                    <div>
                      <span className="pointer-events-none absolute top-3 right-4 font-serif italic text-5xl sm:text-6xl text-amber-gold/15 select-none">
                        {concept.number}
                      </span>

                      <div className="flex flex-wrap items-center gap-3 mb-2 pr-14">
                        <p className="text-[11px] uppercase tracking-editorial text-amber-gold font-semibold">
                          {concept.subtitle}
                        </p>
                        <span className="text-[10px] uppercase tracking-widest text-bone/40">
                          {isConceptPinned ? '· Fijado' : '· Haz clic para fijar'}
                        </span>
                      </div>

                      <h3 className="font-serif text-3xl sm:text-4xl text-bone mb-5">
                        {concept.name}
                      </h3>

                      <p className="text-base sm:text-[1.05rem] text-bone/85 font-light leading-[1.8] mb-7">
                        {concept.definition}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-bone/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-editorial text-amber-gold/80">
                        Compromiso en Bodega
                      </span>
                      <span className="text-xs sm:text-sm text-bone/70 italic font-serif">
                        “{concept.commitment}”
                      </span>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
