import { duration, ease } from './config'
import { ensureGsap } from './gsap-client'
import { prefersReducedMotion } from './reduced-motion'

interface StaggerGridOptions {
  /** 'wipe': clip-path desde abajo (default). 'organic': fade+scale con offset Y variable por item. */
  variant?: 'wipe' | 'organic'
  /** Rotación inicial en grados, se asienta en 0 (Problemas cards). */
  rotateFrom?: number
  /** Override de duración por item — secciones "calmadas" (ej. equipo/valores) piden más pausa que un grid de datos. */
  itemDuration?: number
  /** Override del espaciado entre items del batch. */
  itemStagger?: number
  /** Punto del viewport donde dispara la entrada. Default 'top 88%'; 'top bottom' revela en cuanto el item asoma. */
  start?: string
}

/**
 * Anima una grilla de elementos repetidos (cards, logos, icons) en batch:
 * agrupa las entradas al scroll en un único ScrollTrigger.batch en vez de uno
 * por item, más barato en secciones con muchos elementos.
 */
export function staggerGrid(items: Element[] | NodeListOf<Element>, options: StaggerGridOptions = {}) {
  const { variant = 'wipe', rotateFrom = 0, itemDuration = duration.gridItem, itemStagger = duration.cardStagger, start = 'top 88%' } = options
  const list = Array.from(items)
  if (list.length === 0)
    return

  const { gsap, ScrollTrigger } = ensureGsap()

  if (prefersReducedMotion()) {
    gsap.fromTo(list, { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.05 })
    return
  }

  const from: gsap.TweenVars
    = variant === 'wipe'
      ? { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0, y: 44, scale: 0.96, rotate: rotateFrom }
      : { opacity: 0, scale: 0.9, y: () => gsap.utils.random(18, 44) }

  const to: gsap.TweenVars
    = variant === 'wipe'
      ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0, scale: 1, rotate: 0, duration: itemDuration, ease: ease.out }
      : { opacity: 1, scale: 1, y: 0, duration: itemDuration, ease: ease.out }

  // Oculta todo YA, en cuanto carga la página — no recién al cruzar el
  // trigger. Si no, el elemento se ve normal mientras el usuario scrollea
  // hacia él y "salta" al estado oculto justo al entrar (glitch visible).
  gsap.set(list, from)

  ScrollTrigger.batch(list, {
    start,
    // Reveal de entrada: pasa una sola vez por elemento, no se repite al
    // volver a scrollear sobre la sección (ver reveal.ts / headline.ts, que
    // ya son single-shot por defecto de GSAP).
    once: true,
    onEnter: (batch: Element[]) =>
      gsap.to(batch, { ...to, stagger: itemStagger, overwrite: true }),
  })
}
