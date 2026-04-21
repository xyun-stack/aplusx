'use client'

import { useEffect, useRef } from 'react'

// Magnetic cursor — a thin outline that normally floats as a small circle
// and, when over an interactive target, smoothly snaps to match the
// target's bounding box (width, height, border-radius).  Reads as the
// cursor "attaching" to links/buttons.  Clean, impactful, minimal.
export function DotCursor() {
  const ringRef = useRef(null)

  useEffect(() => {
    const ring = ringRef.current
    if (!ring) return

    const state = { x: 0, y: 0, w: 18, h: 18, r: 9 }
    const target = { x: 0, y: 0, w: 18, h: 18, r: 9 }
    let hoverEl = null
    let raf = 0

    const measure = (el) => {
      const rect = el.getBoundingClientRect()
      const pad = 10
      target.x = rect.left + rect.width / 2
      target.y = rect.top + rect.height / 2
      target.w = rect.width + pad * 2
      target.h = rect.height + pad * 2
      target.r = Math.min(target.w, target.h) / 2 + 2
    }

    const resetToCursor = (x, y) => {
      target.x = x
      target.y = y
      target.w = 18
      target.h = 18
      target.r = 9
    }

    const onMove = (e) => {
      const t = e.target
      const hit = t && t.closest && t.closest('a, button, .hit')
      if (hit !== hoverEl) {
        hoverEl = hit
        ring.classList.toggle('is-hover', !!hit)
      }
      if (hit) measure(hit)
      else resetToCursor(e.clientX, e.clientY)
    }
    const onLeave = () => (ring.style.opacity = '0')
    const onEnter = () => (ring.style.opacity = '1')

    const tick = () => {
      const k = 0.22
      state.x += (target.x - state.x) * k
      state.y += (target.y - state.y) * k
      state.w += (target.w - state.w) * k
      state.h += (target.h - state.h) * k
      state.r += (target.r - state.r) * k
      const radius = Math.min(state.r, state.w / 2, state.h / 2)
      ring.style.width = state.w.toFixed(1) + 'px'
      ring.style.height = state.h.toFixed(1) + 'px'
      ring.style.borderRadius = radius.toFixed(1) + 'px'
      ring.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(tick)
    }
    tick()

    window.addEventListener('pointermove', onMove)
    // Re-measure hovered element on scroll / resize so magnet stays attached
    const onScroll = () => {
      if (hoverEl) measure(hoverEl)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return <div ref={ringRef} className='cursor-magnet' aria-hidden />
}
