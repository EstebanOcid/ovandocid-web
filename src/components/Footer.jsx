import BrandLogo from './BrandLogo'
import { brands } from '../data/brands'
import { SHOW_STORE_LOCATOR } from '../data/storeLocations'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ onSelectBrand }) {

  return (
    <footer
      id="site-footer"
      className="bg-charcoal text-bone border-t border-amber-gold/20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-bone/10">
          {/* Identidad Casa Matriz con logo oficial adjunto */}
          <div className="lg:col-span-5 space-y-5">
            <a href="#inicio" aria-label="OVANDO CID — Inicio" className="inline-block">
              <BrandLogo variant="light" className="h-12 sm:h-14" />
            </a>
            <p className="text-sm text-bone/65 font-light leading-relaxed max-w-sm">
              Casa productora independiente de licores de autor y cervezas de guarda. Fermentación,
              reposo, maduración en bodega e ingredientes nobles con identidad chilena.
            </p>
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-editorial text-amber-gold/85">
                Navidad, Chile · Casa Matriz
              </p>
              <a
                href="tel:+56962375570"
                className="inline-block text-xs text-bone/70 hover:text-amber-gold transition-colors"
              >
                +56 9 6237 5570
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-editorial text-amber-gold font-semibold mb-5">
              La Casa
            </h3>
            <ul className="space-y-3 text-sm text-bone/70 font-light">
              <li>
                <a href="#inicio" className="hover:text-amber-gold transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#la-casa" className="hover:text-amber-gold transition-colors">
                  Quiénes Somos
                </a>
              </li>
              <li>
                <a href="#nuestras-marcas" className="hover:text-amber-gold transition-colors">
                  Nuestras Marcas
                </a>
              </li>
              {SHOW_STORE_LOCATOR && (
                <li>
                  <a href="#donde-encontrarnos" className="hover:text-amber-gold transition-colors">
                    Dónde Encontrarnos
                  </a>
                </li>
              )}
              <li>
                <a href="#oficio-y-origen" className="hover:text-amber-gold transition-colors">
                  Oficio y Origen
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-amber-gold transition-colors">
                  Contacto &amp; Distribución
                </a>
              </li>
            </ul>
          </div>

          {/* Portafolio directo desde brands.js */}
          <div className="lg:col-span-4">
            <h3 className="text-xs uppercase tracking-editorial text-amber-gold font-semibold mb-5">
              Portafolio de Marcas
            </h3>
            <ul className="space-y-3 text-sm text-bone/70 font-light">
              {brands.map((brand) => (
                <li key={brand.id} className="flex items-center justify-between gap-2">
                  <button
                    id={`footer-brand-${brand.id}`}
                    type="button"
                    onClick={() => onSelectBrand(brand)}
                    className="text-left hover:text-amber-gold transition-colors"
                  >
                    <span className="font-medium text-bone/90">{brand.name}</span>{' '}
                    <span className="text-bone/55">— {brand.subtitle}</span>
                  </button>
                  <span className="text-[10px] uppercase tracking-widest text-amber-gold/75 shrink-0">
                    {brand.statusLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Derechos de autor y aviso legal obligatorio de consumo responsable */}
        <div className="pt-8 flex flex-col gap-5">
          <div className="bg-obsidian border border-bone/10 px-5 py-4 text-center">
            <p className="text-[11px] sm:text-xs uppercase tracking-wideplus text-amber-gold/95 font-medium">
              Disfruta con responsabilidad. Prohibida su venta a menores de 18 años.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-bone/45 font-light">
            <p>© {CURRENT_YEAR} OVANDO CID · Todos los derechos reservados.</p>
            <p>Elaborado en Chile · Consumo exclusivo para mayores de 18 años (Ley N° 19.925).</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
