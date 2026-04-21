'use client'

import { useEffect, useRef } from 'react'

export function CrosshairCursor() {
  const cur = useRef(null)
  const coord = useRef(null)
  useEffect(() => {
    const el = cur.current
    const c = coord.current
    if (!el || !c) return
    let hover = false
    const onMove = (e) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      c.textContent = `X:${String(e.clientX).padStart(4, '0')}  Y:${String(e.clientY).padStart(4, '0')}`
      const t = e.target
      const h = !!(t && t.closest && t.closest('a, button, .hit'))
      if (h !== hover) {
        hover = h
        el.classList.toggle('is-hover', h)
      }
    }
    const onDown = () => el.classList.add('is-down')
    const onUp = () => el.classList.remove('is-down')
    const onLeave = () => (el.style.opacity = '0')
    const onEnter = () => (el.style.opacity = '1')
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])
  return (
    <div ref={cur} className='cx-cursor' aria-hidden>
      <span className='hline' />
      <span className='vline' />
      <span className='ring' />
      <span ref={coord} className='coord'>
        X:0000 Y:0000
      </span>
    </div>
  )
}
