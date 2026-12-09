import { useState } from 'react'
import { Mail, MapPin, ArrowUpRight, CheckCircle2, Phone } from 'lucide-react'
import { brands, CONTACT_INQUIRY_TYPES } from '../data/brands'

function InstagramIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export default function ContactSection({ preselectedBrand }) {
  const [formData, setFormData] = useState(() => ({
    name: '',
    company: '',
    email: '',
    phone: '',
    inquiryType: preselectedBrand
      ? preselectedBrand.status === 'available'
        ? 'Compra Directa — Pupuya'
        : 'Bar / Restaurante / Hotel (Canal On-Trade)'
      : CONTACT_INQUIRY_TYPES[0],
    brandInterest: preselectedBrand
      ? `${preselectedBrand.name} — ${preselectedBrand.subtitle}`
      : 'Portafolio Completo Ovando Cid',
    message: '',
  }))
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="relative bg-bone text-graphite py-24 sm:py-32 lg:py-36 border-t border-charcoal/10 editorial-grain"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Columna izquierda: Canales comerciales, distribución y prensa */}
          <div className="lg:col-span-5 reveal-up">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-copper" />
              <p className="text-xs uppercase tracking-editorial text-copper font-medium">
                Contacto &amp; Distribución
              </p>
            </div>

            <h2
              id="contacto-heading"
              className="font-serif text-3xl sm:text-5xl font-normal text-graphite leading-[1.12] mb-6"
            >
              Conversemos sobre <span className="italic text-copper">distribución</span>, barras y
              colaboraciones.
            </h2>

            <p className="text-sm sm:text-base text-graphite-muted font-light leading-relaxed mb-10">
              Atendemos directamente consultas comerciales de bares, restaurantes, hoteles,
              botillerías especializadas, distribuidores regionales y medios de prensa gastronómica.
            </p>

            {/* Tarjetas sobrias de contacto directo */}
            <div className="space-y-6 border-t border-charcoal/12 pt-8">
              <div className="flex items-start gap-4">
                <Mail className="w-4 h-4 text-copper mt-1 shrink-0" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] uppercase tracking-editorial text-graphite-muted mb-1">
                    Dirección Comercial &amp; Ventas
                  </p>
                  <a
                    href="mailto:comercial@ovandocid.cl"
                    className="text-base text-graphite font-medium hover:text-copper transition-colors"
                  >
                    comercial@ovandocid.cl
                  </a>
                  <p className="text-xs text-graphite-muted font-light mt-0.5">
                    Prensa &amp; RR.PP.: prensa@ovandocid.cl
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-4 h-4 text-copper mt-1 shrink-0" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] uppercase tracking-editorial text-graphite-muted mb-1">
                    Atención Horeca &amp; Pedidos
                  </p>
                  <a
                    id="contact-phone-link"
                    href="tel:+56962375570"
                    className="text-base text-graphite font-medium hover:text-copper transition-colors"
                  >
                    +56 9 6237 5570
                  </a>
                  <p className="text-xs text-graphite-muted font-light mt-0.5">
                    <a
                      id="contact-whatsapp-link"
                      href="https://wa.me/56962375570"
                      target="_blank"
                      rel="noreferrer"
                      className="text-copper hover:underline font-normal"
                    >
                      Escribir por WhatsApp
                    </a>{' '}
                    · Lunes a viernes · 09:30 a 18:30 hrs
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-4 h-4 text-copper mt-1 shrink-0" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] uppercase tracking-editorial text-graphite-muted mb-1">
                    Origen &amp; Despacho
                  </p>
                  <p className="text-base text-graphite font-medium">Chile</p>
                  <p className="text-xs text-graphite-muted font-light mt-0.5">
                    Distribución nacional a cuentas seleccionadas On-Trade y Off-Trade
                  </p>
                </div>
              </div>
            </div>

            {/* Redes Sociales */}
            <div className="mt-10 pt-8 border-t border-charcoal/12">
              <p className="text-[11px] uppercase tracking-editorial text-graphite-muted mb-4">
                Canales Oficiales
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  id="social-instagram-ovando"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-charcoal/20 text-xs uppercase tracking-widest text-graphite hover:border-copper hover:text-copper transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>@ovandocid</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-65" strokeWidth={1.6} />
                </a>
                <a
                  id="social-instagram-pupuya"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-charcoal/20 text-xs uppercase tracking-widest text-graphite hover:border-copper hover:text-copper transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>@pupuya.cl</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-65" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </div>

          {/* Columna derecha: Formulario comercial limpio */}
          <div className="lg:col-span-7 reveal-up reveal-delay-1">
            <div className="bg-bone-warm/60 border border-charcoal/12 p-7 sm:p-11 lg:p-12">
              {submitted ? (
                <div
                  id="contact-success-state"
                  className="py-12 text-center max-w-md mx-auto space-y-5"
                >
                  <div className="mx-auto w-12 h-12 rounded-full border border-copper/40 flex items-center justify-center text-copper">
                    <CheckCircle2 className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <p className="text-xs uppercase tracking-editorial text-copper font-semibold">
                    Solicitud Recibida
                  </p>
                  <h3 className="font-serif text-3xl text-graphite">
                    Gracias por contactar a Casa Ovando Cid.
                  </h3>
                  <p className="text-sm text-graphite-muted font-light leading-relaxed">
                    Hemos registrado tu consulta sobre{' '}
                    <strong className="font-medium text-graphite">{formData.brandInterest}</strong>.
                    Nuestro equipo comercial responderá a{' '}
                    <span className="underline">{formData.email}</span> dentro de las próximas 24 a
                    48 horas hábiles.
                  </p>
                  <button
                    id="contact-reset-btn"
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData((prev) => ({ ...prev, message: '' }))
                    }}
                    className="mt-4 inline-flex items-center justify-center px-6 py-3 border border-charcoal/25 text-xs uppercase tracking-wideplus text-graphite hover:bg-charcoal hover:text-bone transition-colors"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form id="commercial-contact-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-charcoal/10 pb-4 mb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl text-graphite">
                      Formulario Comercial &amp; Prensa
                    </h3>
                    <span className="text-[11px] uppercase tracking-widest text-graphite-muted">
                      Respuesta personalizada
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] uppercase tracking-widest text-graphite mb-2 font-medium"
                      >
                        Nombre y Apellido *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ej. Martín Rojas"
                        className="w-full bg-bone border border-charcoal/20 px-4 py-3 text-sm text-graphite placeholder:text-graphite-muted/45 focus:outline-none focus:border-copper transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-[11px] uppercase tracking-widest text-graphite mb-2 font-medium"
                      >
                        Bar / Empresa / Medio
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Nombre del establecimiento (opcional)"
                        className="w-full bg-bone border border-charcoal/20 px-4 py-3 text-sm text-graphite placeholder:text-graphite-muted/45 focus:outline-none focus:border-copper transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] uppercase tracking-widest text-graphite mb-2 font-medium"
                      >
                        Correo Electrónico *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="nombre@empresa.cl"
                        className="w-full bg-bone border border-charcoal/20 px-4 py-3 text-sm text-graphite placeholder:text-graphite-muted/45 focus:outline-none focus:border-copper transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] uppercase tracking-widest text-graphite mb-2 font-medium"
                      >
                        Teléfono / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+56 9 ..."
                        className="w-full bg-bone border border-charcoal/20 px-4 py-3 text-sm text-graphite placeholder:text-graphite-muted/45 focus:outline-none focus:border-copper transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-inquiry-type"
                        className="block text-[11px] uppercase tracking-widest text-graphite mb-2 font-medium"
                      >
                        Perfil de Consulta *
                      </label>
                      <select
                        id="contact-inquiry-type"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        className="w-full bg-bone border border-charcoal/20 px-4 py-3 text-sm text-graphite focus:outline-none focus:border-copper transition-colors"
                      >
                        {CONTACT_INQUIRY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-brand-interest"
                        className="block text-[11px] uppercase tracking-widest text-graphite mb-2 font-medium"
                      >
                        Marca o Línea de Interés
                      </label>
                      <select
                        id="contact-brand-interest"
                        name="brandInterest"
                        value={formData.brandInterest}
                        onChange={handleChange}
                        className="w-full bg-bone border border-charcoal/20 px-4 py-3 text-sm text-graphite focus:outline-none focus:border-copper transition-colors"
                      >
                        <option value="Portafolio Completo Ovando Cid">
                          Portafolio Completo Ovando Cid
                        </option>
                        {brands.map((b) => (
                          <option key={b.id} value={`${b.name} — ${b.subtitle}`}>
                            {b.name} — {b.subtitle} ({b.statusLabel})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] uppercase tracking-widest text-graphite mb-2 font-medium"
                    >
                      Mensaje / Requerimiento *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Cuéntanos ciudad, volumen estimado, interés de catálogo o propuesta..."
                      className="w-full bg-bone border border-charcoal/20 px-4 py-3 text-sm text-graphite placeholder:text-graphite-muted/45 focus:outline-none focus:border-copper transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[11px] text-graphite-muted font-light">
                      Al enviar confirmas ser mayor de 18 años.
                    </p>
                    <button
                      id="contact-submit-btn"
                      type="submit"
                      className="px-9 py-4 bg-charcoal text-bone text-xs uppercase tracking-wideplus font-semibold transition-all duration-300 hover:bg-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                    >
                      Enviar Consulta Comercial
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
