import { useState, useEffect, useMemo } from 'react'
import { LANGUAGES, translations } from './translations'
import { getLocalizedBrands } from './brandTranslations'
import { LanguageContext } from './LanguageContext'

// Sincronizado con la misma clave `ovandocid_lang` de ovandocid.com/Pupuya
const SHARED_LANG_KEY = 'ovandocid_lang'
const LEGACY_LANG_KEY = 'ovando_cid_lang_v1'
const SUPPORTED_CODES = LANGUAGES.map((l) => l.code)

function detectInitialLanguage() {
  if (typeof window === 'undefined') return 'es'

  try {
    const urlParams = new URLSearchParams(window.location.search)
    const queryLang = urlParams.get('lang')?.toLowerCase()
    if (queryLang && SUPPORTED_CODES.includes(queryLang)) {
      window.localStorage.setItem(SHARED_LANG_KEY, queryLang)
      window.localStorage.setItem(LEGACY_LANG_KEY, queryLang)
      return queryLang
    }

    const sharedSaved = window.localStorage.getItem(SHARED_LANG_KEY)?.toLowerCase()
    if (sharedSaved && SUPPORTED_CODES.includes(sharedSaved)) {
      return sharedSaved
    }

    const legacySaved = window.localStorage.getItem(LEGACY_LANG_KEY)?.toLowerCase()
    if (legacySaved && SUPPORTED_CODES.includes(legacySaved)) {
      window.localStorage.setItem(SHARED_LANG_KEY, legacySaved)
      return legacySaved
    }
  } catch {
    // Ignorar restricciones de almacenamiento privado
  }

  return 'es'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectInitialLanguage)

  const setLang = (nextLang) => {
    if (!SUPPORTED_CODES.includes(nextLang)) return
    setLangState(nextLang)
    try {
      window.localStorage.setItem(SHARED_LANG_KEY, nextLang)
      window.localStorage.setItem(LEGACY_LANG_KEY, nextLang)
    } catch {
      // Ignorar restricciones de almacenamiento
    }
  }

  useEffect(() => {
    const dict = translations[lang] || translations.es
    document.documentElement.lang = lang
    if (dict.metaTitle) {
      document.title = dict.metaTitle
    }
  }, [lang])

  const value = useMemo(() => {
    const t = translations[lang] || translations.es
    const localizedBrands = getLocalizedBrands(lang)
    return {
      lang,
      setLang,
      t,
      localizedBrands,
      languages: LANGUAGES,
    }
  }, [lang])

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
