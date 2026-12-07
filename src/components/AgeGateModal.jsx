import { useState, useEffect } from 'react'
import BrandLogo from './BrandLogo'

const STORAGE_KEY = 'ovando_cid_age_verified_v1'

export default function AgeGateModal() {
  const [isVerified, setIsVerified] = useState(() => {
    if (typeof window === 'undefined') return true
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      const sessionSaved = window.sessionStorage.getItem(STORAGE_KEY)
      return saved === 'true' || sessionSaved === 'true'
    } catch {
      return false
    }
  })
  const [isClosing, setIsClosing] = useState(false)
  const [isDenied, setIsDenied] = useState(false)
  const [rememberChoice, setRememberChoice] = useState(true)

  useEffect(() => {
    if (!isVerified) {
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isVerified])

  const handleConfirmAge = () => {
    try {
      if (rememberChoice) {
        window.localStorage.setItem(STORAGE_KEY, 'true')
      } else {
        window.sessionStorage.setItem(STORAGE_KEY, 'true')
      }
    } catch {
      // Ignorar errores de almacenamiento privado
    }

    setIsClosing(true)
    setTimeout(() => {
      setIsVerified(true)
      document.body.style.overflow = ''
    }, 520)
  }

  if (isVerified) return null

  return (
    <div
      id="age-gate-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      className={`fixed inset-0 z-[100] flex items-center justify-center px-5 py-8 transition-opacity duration-500 ease-luxury ${
        isClosing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Fondo atmosférico oscuro con foto de barrica de la casa en baja clave */}
      <div className="absolute inset-0 bg-charcoal">
        <img
          src="./assets/craft-barrel-airlock.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/90 via-charcoal/85 to-charcoal/95" />
      </div>

      {/* Marco editorial */}
      <div
        className={`relative w-full max-w-xl border border-bone/15 bg-charcoal/90 backdrop-blur-md px-7 py-10 sm:px-14 sm:py-14 text-center shadow-2xl transition-transform duration-500 ease-luxury ${
          isClosing ? 'scale-95' : 'scale-100'
        }`}
      >
        {/* Esquinas finas de cobre */}
        <span className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-amber-gold/45" />
        <span className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-amber-gold/45" />
        <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-amber-gold/45" />
        <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-amber-gold/45" />

        <div className="flex justify-center mb-6">
          <BrandLogo variant="light" className="h-14 sm:h-16" />
        </div>

        <p className="text-[11px] uppercase tracking-editorial text-amber-gold/90 mb-5">
          Casa Productora · Licores &amp; Cervezas · Chile
        </p>

        <div className="mx-auto mb-7 h-px w-14 bg-amber-gold/40" />

        {!isDenied ? (
          <>
            <h2
              id="age-gate-title"
              className="font-serif text-3xl sm:text-4xl font-normal text-bone leading-tight mb-4"
            >
              ¿Eres mayor de <span className="italic text-amber-gold">18 años</span>?
            </h2>

            <p className="text-sm text-bone/70 font-light leading-relaxed max-w-md mx-auto mb-8">
              Para acceder al sitio corporativo de <strong className="font-medium text-bone/90">Ovando Cid</strong>,
              debes contar con la edad legal para el consumo de bebidas alcohólicas vigente en Chile.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 mb-7">
              <button
                id="age-gate-confirm-btn"
                type="button"
                onClick={handleConfirmAge}
                className="px-8 py-3.5 bg-amber-gold text-charcoal text-xs uppercase tracking-wideplus font-semibold transition-all duration-300 hover:bg-copper hover:text-bone focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-gold"
              >
                Sí, tengo 18 años o más
              </button>

              <button
                id="age-gate-deny-btn"
                type="button"
                onClick={() => setIsDenied(true)}
                className="px-7 py-3.5 border border-bone/25 text-bone/80 text-xs uppercase tracking-wideplus font-medium transition-all duration-300 hover:border-bone/60 hover:text-bone focus:outline-none focus-visible:ring-2 focus-visible:ring-bone/40"
              >
                No, soy menor
              </button>
            </div>

            <label
              htmlFor="age-gate-remember"
              className="inline-flex items-center gap-2.5 cursor-pointer select-none text-xs text-bone/60 hover:text-bone/80 transition-colors"
            >
              <input
                id="age-gate-remember"
                type="checkbox"
                checked={rememberChoice}
                onChange={(e) => setRememberChoice(e.target.checked)}
                className="h-3.5 w-3.5 accent-copper bg-transparent border-bone/30 rounded-none"
              />
              <span>Recordar mi preferencia en este dispositivo</span>
            </label>
          </>
        ) : (
          <div className="py-3">
            <h2
              id="age-gate-title"
              className="font-serif text-2xl sm:text-3xl text-bone mb-4"
            >
              Acceso reservado a mayores de 18 años
            </h2>
            <p className="text-sm text-bone/70 font-light leading-relaxed max-w-md mx-auto mb-7">
              En Casa Ovando Cid promovemos una cultura gastronómica consciente y responsable.
              El ingreso a este sitio está restringido exclusivamente a mayores de edad según la legislación chilena (Ley N° 19.925).
            </p>
            <button
              id="age-gate-back-btn"
              type="button"
              onClick={() => setIsDenied(false)}
              className="text-xs uppercase tracking-wideplus text-amber-gold underline underline-offset-8 hover:text-bone transition-colors"
            >
              Volver a verificar
            </button>
          </div>
        )}

        <p className="mt-8 pt-6 border-t border-bone/10 text-[10px] uppercase tracking-widest text-bone/45">
          Disfruta con responsabilidad · Prohibida su venta a menores de 18 años
        </p>
      </div>
    </div>
  )
}
