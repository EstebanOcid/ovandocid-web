import { HOUSE_PILLARS } from '../data/brands'

export default function HouseSection() {
  return (
    <section
      id="la-casa"
      aria-labelledby="la-casa-heading"
      className="relative bg-bone text-graphite py-24 sm:py-32 lg:py-40 editorial-grain"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Bloque superior asimétrico: Narrativa + Fotografía vertical del proyecto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Columna editorial izquierda */}
          <div className="lg:col-span-6 lg:pr-6 reveal-up">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-copper" />
              <p className="text-xs uppercase tracking-editorial text-copper font-medium">
                La Casa · Quiénes Somos
              </p>
            </div>

            <h2
              id="la-casa-heading"
              className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-normal text-graphite leading-[1.12] mb-8"
            >
              Donde la memoria del territorio dialoga con la{' '}
              <span className="italic text-copper">precisión del oficio.</span>
            </h2>

            <div className="space-y-5 text-base text-graphite-muted font-light leading-[1.8]">
              <p>
                <strong className="font-medium text-graphite">Casa Ovando Cid</strong> nace con una
                convicción clara: crear en Chile una casa productora capaz de reunir bajo un mismo
                estándar de excelencia la maceración licorera de autor, la destilación de pequeño
                lote y la elaboración cervecera de guarda.
              </p>
              <p>
                Lejos de las fórmulas estandarizadas, trabajamos cada receta desde el ingrediente
                primario —como el huesillo secado al sol de nuestros valles, hierbas botánicas y
                maltas seleccionadas— respetando los tiempos naturales de extracción, fermentación y
                reposo en barricas de roble.
              </p>
              <p>
                Nuestro portafolio está concebido como una colección viva para mesas, barras de
                coctelería y personas que valoran la autenticidad detrás de cada botella.
              </p>
            </div>

            {/* Sello / cita editorial */}
            <blockquote className="mt-10 pt-8 border-t border-charcoal/10">
              <p className="font-serif italic text-xl sm:text-2xl text-graphite leading-snug mb-3">
                “Destilar y fermentar no es acelerar la naturaleza, sino custodiar su carácter hasta
                el instante exacto en que alcanza armonía.”
              </p>
              <footer className="text-[11px] uppercase tracking-editorial text-graphite-muted">
                Casa Matriz Ovando Cid · Bodega &amp; Laboratorio de Sabores
              </footer>
            </blockquote>
          </div>

          {/* Columna fotográfica derecha: Composición editorial asimétrica */}
          <div className="lg:col-span-6 relative reveal-up reveal-delay-1">
            <div className="relative ml-0 lg:ml-6">
              {/* Fotografía vertical principal: Bodega de barricas de roble */}
              <figure className="relative overflow-hidden bg-charcoal shadow-[0_24px_60px_rgba(18,18,18,0.12)]">
                <img
                  src="./assets/house-oak-barrels.jpg"
                  alt="Sala de barricas de roble con válvulas de fermentación en la bodega de Casa Ovando Cid"
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover object-center transition-transform duration-1000 ease-luxury hover:scale-[1.03]"
                />
                <figcaption className="flex items-center justify-between px-5 py-3.5 bg-charcoal text-bone/75 text-[11px] uppercase tracking-widest border-t border-bone/10">
                  <span>Sala de Guarda · Barricas de Roble</span>
                  <span className="text-amber-gold">Lotes de Bodega</span>
                </figcaption>
              </figure>

              {/* Fotografía secundaria superpuesta: Fundadores y barra de degustación */}
              <div className="mt-6 sm:mt-0 sm:w-72 sm:-mt-20 sm:-ml-8 relative z-10 bg-bone p-2.5 shadow-[0_18px_45px_rgba(18,18,18,0.14)] border border-charcoal/10">
                <img
                  src="./assets/house-founders-bar.jpg"
                  alt="Maestros fundadores de Ovando Cid junto a la torre de tiraje experimental"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                <p className="pt-2.5 pb-1 px-1 text-[10px] uppercase tracking-widest text-graphite-muted">
                  Maestros de Casa · Barra Experimental
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Pilares Clave con numeración editorial */}
        <div className="mt-24 sm:mt-28 pt-14 border-t border-charcoal/12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {HOUSE_PILLARS.map((pillar, index) => (
              <article
                key={pillar.number}
                className={`reveal-up reveal-delay-${index + 1} group relative pt-2`}
              >
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-sans text-xs font-semibold tracking-editorial text-copper">
                    {pillar.number}.
                  </span>
                  <h3 className="font-serif text-3xl text-graphite group-hover:text-copper transition-colors duration-300">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs uppercase tracking-widest text-graphite/70 font-medium mb-3">
                  {pillar.subtitle}
                </p>
                <p className="text-sm text-graphite-muted font-light leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
