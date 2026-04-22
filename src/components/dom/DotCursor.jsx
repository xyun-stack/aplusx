'use client'

import { useEffect, useRef } from 'react'

// Minimal cursor — a small dot that follows the pointer.
// On interactive targets it stays the same size; only a subtle class
// toggle lets CSS apply a minor state change if desired.
export function DotCursor() {
  const ringRef = useRef(null)

  useEffect(() => {
    const ring = ringRef.current
    if (!ring) return

    const SIZE = 6
    const state = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }
    let hoverEl = null
    let raf = 0

    ring.style.width = SIZE + 'px'
    ring.style.height = SIZE + 'px'
    ring.style.borderRadius = SIZE / 2 + 'px'

    const onMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
      const t = e.target
      const hit = t && t.closest && t.closest('a, button, .hit')
      if (hit !== hoverEl) {
        hoverEl = hit
        ring.classList.toggle('is-hover', !!hit)
      }
    }
    const onLeave = () => (ring.style.opacity = '0')
    const onEnter = () => (ring.style.opacity = '1')

    const tick = () => {
      const k = 0.28
      state.x += (target.x - state.x) * k
      state.y += (target.y - state.y) * k
      ring.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(tick)
    }
    tick()

    window.addEventListener('pointermove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return <div ref={ringRef} className='cursor-magnet' aria-hidden />
}
