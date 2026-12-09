import { useState, useCallback } from 'react'
import AgeGateModal from './components/AgeGateModal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HouseSection from './components/HouseSection'
import CrestValuesSection from './components/CrestValuesSection'
import BrandsSection from './components/BrandsSection'
import BrandModal from './components/BrandModal'
import StoreLocatorSection from './components/StoreLocatorSection'
import CraftVisionSection from './components/CraftVisionSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { useScrollReveal } from './hooks/useScrollReveal'
import { SHOW_STORE_LOCATOR } from './data/storeLocations'
import { useLanguage } from './i18n/LanguageContext'

export default function App() {
  const { lang, localizedBrands } = useLanguage()
  const [selectedBrandId, setSelectedBrandId] = useState(null)
  const [inquiryState, setInquiryState] = useState({ brandId: null, count: 0 })

  useScrollReveal(`${lang}-${inquiryState.count}`)

  const selectedBrand = selectedBrandId
    ? localizedBrands.find((b) => b.id === selectedBrandId) || null
    : null

  const inquiredBrand = inquiryState.brandId
    ? localizedBrands.find((b) => b.id === inquiryState.brandId) || null
    : null

  const handleSelectBrand = useCallback((brand) => {
    setSelectedBrandId(brand ? brand.id : null)
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedBrandId(null)
  }, [])

  const handleInquireBrand = useCallback((brand) => {
    setSelectedBrandId(null)
    setInquiryState((prev) => ({
      brandId: brand ? brand.id : null,
      count: prev.count + 1,
    }))
    setTimeout(() => {
      const contactEl = document.getElementById('contacto')
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' })
      }
    }, 80)
  }, [])

  const handleLocateStores = useCallback(() => {
    setSelectedBrandId(null)
    setTimeout(() => {
      const mapEl = document.getElementById('donde-encontrarnos')
      if (mapEl) {
        mapEl.scrollIntoView({ behavior: 'smooth' })
      }
    }, 80)
  }, [])

  return (
    <div className="min-h-screen bg-bone text-graphite flex flex-col">
      {/* 1. Verificación de Edad (+18) con preferencia en localStorage y selector de idioma */}
      <AgeGateModal />

      {/* 2. Barra de Navegación fija y minimalista con selector ES / EN / PT / RU */}
      <Navbar />

      {/* Contenido Principal */}
      <main className="flex-1">
        {/* 3. Portada Hero a pantalla completa */}
        <Hero />

        {/* 4. La Casa — Quiénes somos y 3 pilares numerados */}
        <HouseSection />

        {/* 4B. El Emblema Original — Conceptos interactivos */}
        <CrestValuesSection />

        {/* 5. Nuestras Marcas — Portafolio escalable con filtro y ficha Pupuya */}
        <BrandsSection
          onSelectBrand={handleSelectBrand}
          onInquireBrand={handleInquireBrand}
        />

        {/* 6. Dónde Encontrarnos — Oculto temporalmente mientras SHOW_STORE_LOCATOR === false */}
        {SHOW_STORE_LOCATOR && <StoreLocatorSection />}

        {/* 7. Oficio y Futuro — Laboratorio vivo de sabores */}
        <CraftVisionSection />

        {/* 8. Contacto Comercial, Distribución y Prensa */}
        <ContactSection
          key={`contact-${inquiryState.count}`}
          preselectedBrand={inquiredBrand}
        />
      </main>

      {/* 9. Footer Corporativo y aviso de consumo responsable */}
      <Footer onSelectBrand={handleSelectBrand} />

      {/* Modal interactivo de detalle de marca (Ficha Técnica, Cata, Coctelería) */}
      <BrandModal
        key={selectedBrand?.id || 'modal-closed'}
        brand={selectedBrand}
        onClose={handleCloseModal}
        onInquire={handleInquireBrand}
        onLocateStores={SHOW_STORE_LOCATOR ? handleLocateStores : undefined}
      />
    </div>
  )
}
