import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { SHOW_STORE_LOCATOR } from '../data/storeLocations'

const NAV_LINKS = [
  { id: 'nav-link-la-casa', label: 'La Casa', href: '#la-casa' },
  { id: 'nav-link-marcas', label: 'Nuestras Marcas', href: '#nuestras-marcas' },
  ...(SHOW_STORE_LOCATOR
    ? [{ id: 'nav-link-donde', label: 'Dónde Encontrarnos', href: '#donde-encontrarnos' }]
    : []),
  { id: 'nav-link-oficio', label: 'Oficio y Origen', href: '#oficio-y-origen' },
  { id: 'nav-link-contacto', label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 44)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else if (!document.getElementById('age-gate-modal')) {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const closeMobile = () => setMobileMenuOpen(false)

  return (
    <>
      <header
        id="site-navbar"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-luxury ${
          isScrolled
            ? 'bg-bone/95 backdrop-blur-md border-b border-charcoal/10 py-3.5 shadow-[0_4px_24px_rgba(18,18,18,0.04)]'
            : 'bg-transparent border-b border-bone/10 py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex items-center justify-between">
          {/* Logo principal adjunto a la izquierda */}
          <a
            id="nav-brand-logo"
            href="#inicio"
            aria-label="Ir al inicio — OVANDO CID"
            className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            <BrandLogo
              variant={isScrolled ? 'dark' : 'light'}
              className={`transition-all duration-500 ${
                isScrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-12'
              }`}
            />
          </a>

          {/* Navegación escritorio */}
          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-6 lg:gap-9">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                id={link.id}
                href={link.href}
                className={`editorial-link text-xs uppercase tracking-wideplus font-medium transition-colors duration-300 ${
                  isScrolled
                    ? 'text-graphite/85 hover:text-copper'
                    : 'text-bone/90 hover:text-amber-gold'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Acción editorial derecha + botón menú móvil */}
          <div className="flex items-center gap-4">
            <a
              id="nav-trade-cta"
              href="#contacto"
              className={`hidden lg:inline-flex items-center gap-1.5 px-5 py-2.5 text-[11px] uppercase tracking-wideplus font-medium border transition-all duration-300 ${
                isScrolled
                  ? 'border-charcoal/25 text-graphite hover:border-copper hover:bg-copper hover:text-bone'
                  : 'border-bone/30 text-bone hover:border-amber-gold hover:bg-amber-gold hover:text-charcoal'
              }`}
            >
              <span>Distribución</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </a>

            <button
              id="nav-mobile-toggle"
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className={`md:hidden p-2 transition-colors ${
                isScrolled ? 'text-graphite' : 'text-bone'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil pantalla completa de estilo editorial */}
      <div
        id="mobile-nav-drawer"
        className={`fixed inset-0 z-40 bg-charcoal text-bone transition-all duration-500 ease-luxury md:hidden flex flex-col justify-between px-8 pt-28 pb-10 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="space-y-6">
          <p className="text-[10px] uppercase tracking-editorial text-amber-gold/80">
            Navegación · Casa Ovando Cid
          </p>
          <div className="h-px w-full bg-bone/10" />
          <nav aria-label="Menú móvil" className="flex flex-col space-y-5 pt-2">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.id}
                href={link.href}
                onClick={closeMobile}
                className="group flex items-baseline gap-4 font-serif text-3xl text-bone hover:text-amber-gold transition-colors"
              >
                <span className="font-sans text-xs tracking-widest text-amber-gold/70">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-6 border-t border-bone/10 pt-6">
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-widest text-bone/50 mb-1">
              Consultas Comerciales &amp; Distribución
            </p>
            <a
              href="tel:+56962375570"
              className="block text-sm text-bone hover:text-amber-gold transition-colors"
            >
              +56 9 6237 5570
            </a>
            <a
              href="#contacto"
              onClick={closeMobile}
              className="block text-sm text-amber-gold hover:underline"
            >
              comercial@ovandocid.cl
            </a>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-bone/40">
            Chile · Disfruta con responsabilidad (+18)
          </p>
        </div>
      </div>
    </>
  )
}
