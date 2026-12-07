import { useEffect } from 'react'

/**
 * Observa elementos con la clase `.reveal-up` y activa `.is-visible`
 * suavemente al entrar en el viewport.
 */
export function useScrollReveal(dependencyKey = '') {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-up')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [dependencyKey])
}
