'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { DotCursor } from '@/components/dom/DotCursor'
import { CountUp } from '@/components/dom/CountUp'

const SculptureCanvas = dynamic(() => import('@/components/canvas/SculptureCanvas'), { ssr: false })

const BRANDS = [
  {
    no: '01',
    name: 'PULSAR GAMING GEARS',
    desc: 'Global esports peripherals — ultralight wireless mice, low-latency keyboards, tournament mousepads, and player-signed gear engineered for competitive play.',
    href: 'https://www.pulsar.gg',
  },
  {
    no: '02',
    name: 'PULSAR KOREA',
    desc: 'Regional operator for Korea — domestic distribution, flagship stores, pro-team sponsorship, and community programs for Korean players.',
    href: 'https://www.pulsargg.kr',
  },
]

const STATS = [
  { lbl: 'Founded', num: '2015', sub: 'Seoul' },
  { lbl: 'Reach', num: '80+', sub: 'Territories worldwide' },
  { lbl: 'Shipped', num: '1.2M+', sub: 'Peripherals to date' },
  { lbl: 'Partners', num: '100+', sub: 'Esports teams & pro players' },
]

export default function Page() {
  const [lang, setLang] = useState('en')
  const [statsIn, setStatsIn] = useState(false)
  const scroll = useRef(0)
  const statsRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scroll.current = max > 0 ? window.scrollY / max : 0
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')),
      { threshold: 0.15 },
    )
    document.querySelectorAll('.reveal, .reveal-stagger, .hero-head').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const o = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setStatsIn(true)), {
      threshold: 0.3,
    })
    o.observe(el)
    return () => o.disconnect()
  }, [])

  // Continuous rack-focus: blur rolls from 0 (cursor on "+") to max (far away).
  // 2 s of stillness or leaving the window drifts back to fully defocused.
  useEffect(() => {
    const MAX_BLUR = 6 // px when far / idle
    const MIN_BLUR = 0 // px on the "+"
    const D_MIN = 80 // within this radius = sharp
    const D_MAX = 520 // beyond this = max blur
    const root = document.documentElement
    let idleTimer = null
    const setBlur = (b) => root.style.setProperty('--stage-blur', `${b.toFixed(2)}px`)
    const goIdle = () => setBlur(MAX_BLUR)
    setBlur(MAX_BLUR) // start fully defocused

    const onMove = (e) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      const d = Math.hypot(e.clientX - cx, e.clientY - cy)
      const t = Math.max(0, Math.min(1, (d - D_MIN) / (D_MAX - D_MIN)))
      const eased = t * t * (3 - 2 * t) // smoothstep
      setBlur(MIN_BLUR + (MAX_BLUR - MIN_BLUR) * eased)
      if (idleTimer) clearTimeout(idleTimer)
      idleTimer = setTimeout(goIdle, 2000)
    }
    const onLeave = () => {
      if (idleTimer) clearTimeout(idleTimer)
      goIdle()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      if (idleTimer) clearTimeout(idleTimer)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <>
      <DotCursor />
      <div className='bg-noise' aria-hidden />

      {/* Background sculpture — dedicated local Canvas inside .stage so
          CSS fade/blur actually applies to the canvas DOM element.      */}
      <div className='stage'>
        <SculptureCanvas scrollRef={scroll} />
      </div>

      {/* Wordmark — bold main title, top-left */}
      <a href='#' className='brand-mark hit'>
        A+X
      </a>

      {/* Nav — compact centered pill, links only */}
      <header className='nav'>
        <nav className='nav-links'>
          <a href='#about' className='hit'>
            About
          </a>
          <a href='#overview' className='hit'>
            Overview
          </a>
          <a href='#brands' className='hit'>
            Brands
          </a>
          <a href='#careers' className='hit'>
            Careers
          </a>
          <a href='#contact' className='hit'>
            Contact
          </a>
        </nav>
      </header>

      {/* Language toggle — standalone pill, top-right */}
      <div className='lang-pill' role='group' aria-label='Language'>
        <button className={`hit ${lang === 'ko' ? 'active' : ''}`} onClick={() => setLang('ko')}>
          KO
        </button>
        <span className='sep'>/</span>
        <button className={`hit ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>
          EN
        </button>
      </div>

      <main>
        {/* ═════ HERO — compact top-left, lets 3D breathe ═════ */}
        <section className='section section--hero'>
          <span className='exhibit-label'>
            <span className='bar' /> A+X INC. · SEOUL
          </span>
          <h1 className='hero-head'>
            <span className='line'>
              <span>Precision</span>
            </span>
            <span className='line'>
              <span>Hardware.</span>
            </span>
          </h1>
          <p className='hero-sub'>
            Seoul-based holding company operating <b>Pulsar Gaming Gears</b> — precision peripherals engineered for
            professional esports.
          </p>
          <a href='#about' className='hero-cta hit'>
            About <span className='arr'>→</span>
          </a>
        </section>
        <div className='hero-tag' aria-hidden>
          <span className='dot' /> EST. 2015
        </div>

        {/* ═════ ABOUT — first panel in the connected glass stack ═════ */}
        <section id='about' className='section reveal'>
          <div className='panel'>
            <div className='wall'>
              <span className='no'>01 / ABOUT</span>
              <div>
                <h2>Engineered for precision.</h2>
                <p className='lead'>
                  Founded in Seoul in 2015, A+X designs and operates Pulsar Gaming Gears — a global peripherals brand
                  built for the professional esports scene. Our teams obsess over every component: optical sensor
                  tuning, switch characterization, and chassis weight — so a fraction of a gram or a tenth of a
                  millisecond is never left to chance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════ OVERVIEW ═════ */}
        <section id='overview' className='section reveal'>
          <div className='panel'>
            <div className='wall'>
              <span className='no'>02 / OVERVIEW</span>
              <div>
                <h2>A decade of precision.</h2>
                <p className='lead'>
                  From Seoul to eighty-plus territories — Pulsar Gaming Gears ships mice, keyboards, and mousepads to
                  players, clubs, and tournaments on every continent.
                </p>
              </div>
            </div>
            <div ref={statsRef} className='stats reveal-stagger'>
              {STATS.map((s, i) => (
                <div key={i} className='s'>
                  <div className='lbl'>{s.lbl}</div>
                  <div className='num'>
                    <CountUp to={s.num} start={statsIn} duration={1400 + i * 120} />
                  </div>
                  <div className='sub'>{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════ BRANDS ═════ */}
        <section id='brands' className='section reveal'>
          <div className='panel'>
            <div className='wall'>
              <span className='no'>03 / PORTFOLIO</span>
              <div>
                <h2>Brands, operated.</h2>
                <p className='lead'>
                  A+X owns and runs every brand in its portfolio end-to-end — product engineering, manufacturing,
                  distribution, and player relations. No licenses out, no re-badges.
                </p>
              </div>
            </div>
            <div className='exhibits'>
              {BRANDS.map((b) => (
                <a key={b.no} href={b.href} target='_blank' rel='noreferrer' className='ex hit'>
                  <span className='no'>{b.no}</span>
                  <span className='name'>{b.name}</span>
                  <span className='desc'>{b.desc}</span>
                  <span className='arr'>→</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ═════ CAREERS ═════ */}
        <section id='careers' className='section reveal'>
          <div className='panel'>
            <div className='wall'>
              <span className='no'>04 / CAREERS</span>
              <div>
                <h2>Join the lab.</h2>
                <p className='lead'>
                  Mechanical engineers, firmware developers, sensor specialists, and industrial designers wanted. Work
                  in Seoul alongside the research and pro-team labs shaping Pulsar's next generation of competitive
                  peripherals.
                </p>
              </div>
            </div>
            <div className='exhibits'>
              <a href='mailto:careers@aplusx.kr' className='ex hit'>
                <span className='no'>01</span>
                <span className='name'>OPEN ROLES</span>
                <span className='desc'>
                  Mechanical · Firmware · Sensor · Industrial Design · Quality — apply by email.
                </span>
                <span className='arr'>→</span>
              </a>
            </div>
          </div>
        </section>

        {/* ═════ CONTACT ═════ */}
        <section id='contact' className='section reveal'>
          <div className='panel'>
            <div className='wall'>
              <span className='no'>05 / CONTACT</span>
              <div>
                <h2>Seoul, weekdays.</h2>
                <p className='lead'>
                  Partnership, press, and career inquiries — reach us directly. Team Korea business hours, KST.
                </p>
              </div>
            </div>
            <div className='contact'>
              <div>
                <h3>Direct</h3>
                <a href='mailto:contact@aplusx.kr' className='hit'>
                  contact@aplusx.kr
                </a>
                <a href='mailto:press@aplusx.kr' className='hit'>
                  press@aplusx.kr
                </a>
                <a href='mailto:careers@aplusx.kr' className='hit'>
                  careers@aplusx.kr
                </a>
              </div>
              <div>
                <h3>HQ</h3>
                <address>
                  <b>A+X Inc.</b>
                  Seoul, KR · Weekdays 10:00–19:00 KST
                </address>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className='foot-grid'>
          <div className='foot-brand'>
            <h2>A+X</h2>
            <p>Seoul-based holding company. Designing and manufacturing high-performance gaming hardware since 2015.</p>
          </div>
          <div>
            <h4>Headquarters</h4>
            <a>Seoul, KR</a>
            <a href='mailto:contact@aplusx.kr' className='hit'>
              contact@aplusx.kr
            </a>
          </div>
          <div>
            <h4>Brands</h4>
            <a href='https://www.pulsar.gg' target='_blank' rel='noreferrer' className='hit'>
              Pulsar Gaming Gears ↗
            </a>
            <a href='https://www.pulsargg.kr' target='_blank' rel='noreferrer' className='hit'>
              Pulsar Korea ↗
            </a>
          </div>
          <div>
            <h4>Index</h4>
            <a href='#about' className='hit'>
              About
            </a>
            <a href='#overview' className='hit'>
              Overview
            </a>
            <a href='#brands' className='hit'>
              Brands
            </a>
            <a href='#careers' className='hit'>
              Careers
            </a>
            <a href='#contact' className='hit'>
              Contact
            </a>
          </div>
        </div>
        <div className='foot-legal'>
          <div className='foot-legal-row'>
            <span>COMPANY.</span>
            <b>AplusX Inc.</b>
            <span className='sep'>·</span>
            <span>OWNER.</span>
            <b>Shim Geonhee</b>
          </div>
          <div className='foot-legal-row'>
            <span>TEL.</span>
            <b>070-7797-7471</b>
            <span className='sep'>·</span>
            <span>E-MAIL.</span>
            <b>support@pulsargg.kr</b>
          </div>
          <div className='foot-legal-row'>
            <span>BUSINESS LICENSE.</span>
            <b>353-87-01791</b>
            <span className='sep'>·</span>
            <span>MALL ORDER LICENSE.</span>
            <b>2022-Yongin Giheung-1765</b>
          </div>
          <div className='foot-legal-row'>
            <span>ADDRESS.</span>
            <b>#614, 58-1 Giheung-ro, Giheung-gu, Yongin-si, Gyeonggi-do 16976, Republic of Korea</b>
          </div>
        </div>
        <div className='foot-bot'>
          <span>© 2026 Pulsar Gaming Gears Korea | AplusX Inc. All Rights Reserved.</span>
        </div>
      </footer>
    </>
  )
}
