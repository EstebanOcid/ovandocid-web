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

export default function App() {
  const [selectedBrand, setSelectedBrand] = useState(null)
  const [inquiryState, setInquiryState] = useState({ brand: null, count: 0 })

  useScrollReveal(inquiryState.count)

  const handleCloseModal = useCallback(() => {
    setSelectedBrand(null)
  }, [])

  const handleInquireBrand = useCallback((brand) => {
    setSelectedBrand(null)
    setInquiryState((prev) => ({ brand, count: prev.count + 1 }))
    setTimeout(() => {
      const contactEl = document.getElementById('contacto')
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' })
      }
    }, 80)
  }, [])

  const handleLocateStores = useCallback(() => {
    setSelectedBrand(null)
    setTimeout(() => {
      const mapEl = document.getElementById('donde-encontrarnos')
      if (mapEl) {
        mapEl.scrollIntoView({ behavior: 'smooth' })
      }
    }, 80)
  }, [])

  return (
    <div className="min-h-screen bg-bone text-graphite flex flex-col">
      {/* 1. Verificación de Edad (+18 Chile) con preferencia en localStorage */}
      <AgeGateModal />

      {/* 2. Barra de Navegación fija y minimalista */}
      <Navbar />

      {/* Contenido Principal */}
      <main className="flex-1">
        {/* 3. Portada Hero a pantalla completa */}
        <Hero />

        {/* 4. La Casa — Quiénes somos y 3 pilares numerados */}
        <HouseSection />

        {/* 4B. El Emblema Original — Conceptos interactivos: Respeto, Innovación, Paciencia y Constancia */}
        <CrestValuesSection />

        {/* 5. Nuestras Marcas — Portafolio escalable con filtro y ficha Pupuya */}
        <BrandsSection
          onSelectBrand={setSelectedBrand}
          onInquireBrand={handleInquireBrand}
        />

        {/* 6. Dónde Encontrarnos — Oculto temporalmente mientras SHOW_STORE_LOCATOR === false */}
        {SHOW_STORE_LOCATOR && <StoreLocatorSection />}

        {/* 7. Oficio y Futuro — Laboratorio vivo de sabores */}
        <CraftVisionSection />

        {/* 8. Contacto Comercial, Distribución y Prensa */}
        <ContactSection
          key={`contact-${inquiryState.count}`}
          preselectedBrand={inquiryState.brand}
        />
      </main>

      {/* 9. Footer Corporativo y aviso de consumo responsable */}
      <Footer onSelectBrand={setSelectedBrand} />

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
