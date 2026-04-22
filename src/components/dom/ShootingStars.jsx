'use client'

import { useEffect, useRef } from 'react'

// Simple, modern shooting stars — dark diagonal streaks falling top-right
// to bottom-left across the viewport. Canvas overlay, transparent clear
// each frame (no trail smearing), gradient-tail per star.
export function ShootingStars() {
  const canvasRef = useRef(null)
  const starsRef = useRef([])
  const rafRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = 0,
      h = 0
    const DPR = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2)

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * DPR)
      canvas.height = Math.floor(h * DPR)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    // Diagonal: heading down-left (≈ 200° from +x axis)
    const THETA = Math.PI * 1.12
    const VX = Math.cos(THETA)
    const VY = Math.sin(THETA) * -1 + 1.0 // push downward component
    const DIR_LEN = Math.hypot(VX, VY)
    const DIR = { x: VX / DIR_LEN, y: VY / DIR_LEN }

    const spawn = () => {
      const speed = 340 + Math.random() * 260 // px/s
      const length = 90 + Math.random() * 70
      // Start anywhere along the top / top-right edge
      const fromTop = Math.random() < 0.65
      const x = fromTop ? Math.random() * w * 0.9 + w * 0.1 : w + 40
      const y = fromTop ? -40 : Math.random() * h * 0.4
      return {
        x,
        y,
        vx: DIR.x * speed,
        vy: DIR.y * speed,
        length,
        alpha: 0.35 + Math.random() * 0.4,
      }
    }

    // start with two
    starsRef.current.push(spawn(), spawn())

    let lastT = performance.now()
    let nextSpawnT = lastT + 800

    const tick = (now) => {
      const dt = Math.min(0.033, (now - lastT) / 1000)
      lastT = now

      ctx.clearRect(0, 0, w, h)

      // Spawn pacing — max 4 concurrent
      if (now > nextSpawnT && starsRef.current.length < 4) {
        starsRef.current.push(spawn())
        nextSpawnT = now + 1200 + Math.random() * 2400
      }

      const next = []
      for (const s of starsRef.current) {
        s.x += s.vx * dt
        s.y += s.vy * dt
        // Cull when offscreen (left or bottom)
        if (s.x < -200 || s.y > h + 200) continue

        // Tail direction (opposite of motion)
        const len = s.length
        const tx = s.x - DIR.x * len
        const ty = s.y - DIR.y * len

        const grad = ctx.createLinearGradient(s.x, s.y, tx, ty)
        grad.addColorStop(0, `rgba(10, 10, 10, ${s.alpha})`)
        grad.addColorStop(0.55, `rgba(10, 10, 10, ${s.alpha * 0.28})`)
        grad.addColorStop(1, 'rgba(10, 10, 10, 0)')
        ctx.strokeStyle = grad
        ctx.lineWidth = 1
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(tx, ty)
        ctx.stroke()

        // Tiny head dot
        ctx.fillStyle = `rgba(10, 10, 10, ${Math.min(1, s.alpha + 0.15)})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, 1.25, 0, Math.PI * 2)
        ctx.fill()

        next.push(s)
      }
      starsRef.current = next

      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className='shooting-stars' aria-hidden />
}
