'use client'

import { useEffect, useRef, useState } from 'react'

// Parses "1.2M+", "80+", "2015", "100+" → { value, prefix, suffix, decimals }
function parse(str) {
  const m = String(str).match(/^([^\d-]*)(-?\d+(?:\.\d+)?)([^\d]*)$/)
  if (!m) return null
  const decimals = (m[2].split('.')[1] || '').length
  return { prefix: m[1], value: parseFloat(m[2]), suffix: m[3], decimals }
}

export function CountUp({ to, duration = 1400, start = false }) {
  const parsed = parse(to)
  const [txt, setTxt] = useState(parsed ? `${parsed.prefix}0${parsed.suffix}` : to)
  const raf = useRef(0)

  useEffect(() => {
    if (!parsed || !start) return
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3) // easeOutCubic
      const cur = parsed.value * eased
      setTxt(`${parsed.prefix}${cur.toFixed(parsed.decimals)}${parsed.suffix}`)
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [start, to, duration])

  return <>{txt}</>
}
