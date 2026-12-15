import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { cardStagger } from './Ornaments'

const MIN_ZOOM = 0.6

/**
 * Text area of a painted card. If the content from data.js is too long for the card,
 * the whole block shrinks just enough to stay inside the artwork.
 */
export function Card({ active, className = '', children }) {
  const box = useRef(null)
  const inner = useRef(null)

  useLayoutEffect(() => {
    let alive = true
    const fit = () => {
      const outer = box.current
      const el = inner.current
      if (!alive || !outer || !el) return
      let zoom = 1
      el.style.zoom = zoom
      const overflows = () =>
        el.getBoundingClientRect().height > outer.getBoundingClientRect().height + 1 || el.scrollWidth > el.clientWidth + 1
      while (overflows() && zoom > MIN_ZOOM) {
        zoom = Math.max(MIN_ZOOM, zoom - 0.03)
        el.style.zoom = zoom
      }
    }
    fit()
    document.fonts?.ready.then(fit)
    document.fonts?.addEventListener?.('loadingdone', fit)
    window.addEventListener('resize', fit)
    return () => {
      alive = false
      document.fonts?.removeEventListener?.('loadingdone', fit)
      window.removeEventListener('resize', fit)
    }
  }, [children])

  return (
    <motion.div
      ref={box}
      variants={cardStagger}
      initial="hide"
      animate={active ? 'show' : 'hide'}
      className={`absolute flex flex-col items-center text-center ${className}`}
    >
      <div ref={inner} className="flex w-full shrink-0 flex-col items-center">
        {children}
      </div>
    </motion.div>
  )
}
