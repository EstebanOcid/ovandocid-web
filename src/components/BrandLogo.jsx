/**
 * Renderiza el logotipo oficial adjunto de OVANDO CID respetando sus proporciones
 * originales y alternando suavemente entre las versiones de alto contraste
 * para fondos claros (#F8F7F4) y fondos oscuros (#121212) sin parpadeo de carga.
 */
export default function BrandLogo({ variant = 'dark', className = 'h-10' }) {
  const isLight = variant === 'light'

  return (
    <span className={`relative inline-flex items-center select-none ${className}`}>
      <img
        src="./assets/logo-ovando-cid-dark.png"
        alt="OVANDO CID — Casa Productora de Licores y Cervezas"
        width="814"
        height="260"
        className={`h-full w-auto object-contain transition-opacity duration-300 ${
          isLight ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <img
        src="./assets/logo-ovando-cid-light.png"
        alt=""
        aria-hidden="true"
        width="814"
        height="260"
        className={`absolute inset-0 h-full w-auto object-contain transition-opacity duration-300 ${
          isLight ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  )
}
