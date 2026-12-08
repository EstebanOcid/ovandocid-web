import { ArrowRight } from 'lucide-react'

const LAB_DISCIPLINES = [
  {
    code: 'I',
    title: 'Maceración Botánica & Frutal',
    detail:
      'Extracciones lentas en frío y a temperatura controlada que preservan intactos los aceites esenciales, aromas primarios y carácter natural de cada cosecha.',
  },
  {
    code: 'II',
    title: 'Fermentación de Autor',
    detail:
      'Procesos fermentativos cuidados en lotes acotados, seleccionando levaduras, maltas y materias primas nobles para construir estructura, complejidad aromática y perfil gastronómico.',
  },
  {
    code: 'III',
    title: 'Reposo & Maduración en Roble',
    detail:
      'Guarda paciente en bodega y crianza en barricas seleccionadas donde el tiempo redondea perfiles, integra aromas y aporta profundidad a nuestros licores y cervezas.',
  },
]

export default function CraftVisionSection() {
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
                Oficio, Origen y Futuro
              </p>
            </div>

            <h2
              id="oficio-heading"
              className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-normal text-bone leading-[1.1] mb-8"
            >
              Un <span className="italic text-amber-gold">laboratorio vivo</span> de sabores en
              constante evolución.
            </h2>

            <p className="text-base sm:text-lg text-bone/75 font-light leading-relaxed max-w-2xl mb-10">
              Más que una etiqueta aislada, <strong className="font-medium text-bone">Ovando Cid</strong>{' '}
              opera como una casa creativa de bebidas de autor. Investigamos ingredientes chilenos,
              ensayamos fermentaciones mixtas y afinamos barricas para entregar a las mejores barras,
              hoteles, tiendas especializadas y restaurantes propuestas con relato y excelencia técnica.
            </p>

            {/* Disciplinas de la casa */}
            <div className="space-y-6 border-t border-bone/12 pt-8 mb-11">
              {LAB_DISCIPLINES.map((item) => (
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
                <span>Conectar para Alianzas &amp; Horeca</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </a>
              <span className="text-xs uppercase tracking-widest text-bone/50">
                Distribuidores · Bares de Autor · Restaurantes
              </span>
            </div>
          </div>

          {/* Mosaico editorial derecho con fotografías reales de oficio y sala */}
          <div className="lg:col-span-5 space-y-6 reveal-up reveal-delay-1">
            <figure className="border border-bone/12 bg-obsidian overflow-hidden">
              <img
                src="./assets/beers-trio-goblets.jpg"
                alt="Copas grabadas de Casa Ovando Cid con distintas expresiones cerveceras de bodega"
                loading="lazy"
                className="w-full aspect-[3/2] object-cover transition-transform duration-1000 ease-luxury hover:scale-105"
              />
              <figcaption className="px-5 py-3.5 text-[11px] uppercase tracking-widest text-bone/65 flex items-center justify-between border-t border-bone/10">
                <span>Cristalería &amp; Pruebas de Copa</span>
                <span className="text-amber-gold">I+D Cervecero</span>
              </figcaption>
            </figure>

            <div className="grid grid-cols-2 gap-6">
              <figure className="border border-bone/12 bg-obsidian overflow-hidden">
                <img
                  src="./assets/pupuya-neon-bar.jpg"
                  alt="Ambiente nocturno de barra con sello luminoso Pupuya"
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover transition-transform duration-1000 ease-luxury hover:scale-105"
                />
              </figure>
              <div className="border border-amber-gold/25 bg-obsidian/90 p-6 flex flex-col justify-between">
                <span className="text-[10px] uppercase tracking-editorial text-amber-gold">
                  Programa On-Trade
                </span>
                <div>
                  <p className="font-serif text-2xl text-bone leading-snug mb-2">
                     Experiencias en barra y carta.
                  </p>
                  <p className="text-xs text-bone/65 font-light leading-relaxed">
                    Acompañamos a bares y restaurantes con fichas de servicio, capacitación y
                    coctelería de autor.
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
