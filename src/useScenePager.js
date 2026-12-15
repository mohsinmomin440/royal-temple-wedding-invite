import { useCallback, useEffect, useRef } from 'react'
import { animate } from 'framer-motion'
import { motionSpeed } from './data'

const EASE = [0.4, 0.05, 0.25, 1]
const SWIPE_PX = 36 // shorter drags spring back
const WHEEL_GAP_MS = 160 // a pause this long means a new wheel / trackpad gesture

/**
 * Moves `t` (0 = first scene, 1 = second, ...) exactly one scene per swipe, wheel gesture or key press,
 * at a fixed pace, so a hard flick on a phone can never rush through or skip scenes.
 */
export function useScenePager(t, count) {
  const last = count - 1
  const target = useRef(Math.round(t.get()))
  const anim = useRef(null)

  const goTo = useCallback(
    (index) => {
      const to = Math.min(last, Math.max(0, index))
      const from = t.get()
      const distance = Math.abs(to - from)
      target.current = to
      anim.current?.stop()
      if (distance < 0.001) return

      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const doors = Math.min(from, to) < 0.5 // the temple doors need a little longer
      const full = doors ? motionSpeed.doorSeconds : motionSpeed.sceneSeconds
      const duration = calm ? 0.4 : distance <= 1 ? Math.max(0.45, full * Math.sqrt(distance)) : full + (distance - 1) * 0.6
      anim.current = animate(t, to, { duration, ease: EASE })
    },
    [t, last]
  )

  const step = useCallback(
    (dir) => {
      const ahead = (target.current - t.get()) * dir
      // Ignore repeated swipes until the current transition has nearly arrived; reversing is always allowed
      if (ahead > 0.12) return
      goTo(target.current + dir)
    },
    [t, goTo]
  )

  useEffect(() => {
    let touch = null
    const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.01

    const onStart = (e) => {
      if (e.touches.length !== 1 || zoomed()) {
        if (touch?.drag) goTo(target.current)
        touch = null
        return
      }
      const p = e.touches[0]
      touch = { x: p.clientX, y: p.clientY, dx: 0, dy: 0, drag: Math.abs(t.get() - target.current) < 0.01 }
    }
    const onMove = (e) => {
      if (!touch) return
      if (e.cancelable) e.preventDefault()
      touch.dx = touch.x - e.touches[0].clientX
      touch.dy = touch.y - e.touches[0].clientY
      if (!touch.drag) return
      // The scene follows the finger slightly so the swipe feels connected
      const pull = Math.max(-0.14, Math.min(0.14, (touch.dy / window.innerHeight) * 0.4))
      t.set(Math.min(last, Math.max(0, target.current + pull)))
    }
    const onEnd = () => {
      if (!touch) return
      const { dx, dy, drag } = touch
      touch = null
      if (Math.abs(dy) >= SWIPE_PX && Math.abs(dy) > Math.abs(dx)) step(Math.sign(dy))
      else if (drag) goTo(target.current)
    }
    const onCancel = () => {
      if (touch?.drag) goTo(target.current)
      touch = null
    }

    let wheelAt = 0
    let wheelUsed = false
    const onWheel = (e) => {
      if (e.ctrlKey || zoomed()) return
      e.preventDefault()
      const now = performance.now()
      if (now - wheelAt > WHEEL_GAP_MS) wheelUsed = false
      wheelAt = now
      if (wheelUsed || Math.abs(e.deltaY) < 4) return
      wheelUsed = true
      step(Math.sign(e.deltaY))
    }

    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === ' ' && e.target.closest?.('button, a')) return
      const action = {
        ArrowDown: () => step(1),
        PageDown: () => step(1),
        ' ': () => step(e.shiftKey ? -1 : 1),
        ArrowUp: () => step(-1),
        PageUp: () => step(-1),
        Home: () => goTo(0),
        End: () => goTo(last),
      }[e.key]
      if (!action) return
      e.preventDefault()
      action()
    }

    window.addEventListener('touchstart', onStart, { passive: true })
    window.addEventListener('touchmove', onMove, { passive: false })
    window.addEventListener('touchend', onEnd)
    window.addEventListener('touchcancel', onCancel)
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onEnd)
      window.removeEventListener('touchcancel', onCancel)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
    }
  }, [t, last, goTo, step])

  return goTo
}
