'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { DotCursor } from '@/components/dom/DotCursor'
import { CountUp } from '@/components/dom/CountUp'
import { ShootingStars } from '@/components/dom/ShootingStars'
import {
  LANGS,
  LANG_LABELS,
  detectLang,
  saveLang,
  T,
  COMPANY_LEAD,
  STATS as I18N_STATS,
  LABS as I18N_LABS,
  BRANDS as I18N_BRANDS,
  HERO_INTRO,
} from '@/lib/i18n'

const SculptureCanvas = dynamic(() => import('@/components/canvas/SculptureCanvas'), { ssr: false })

// Marquee credentials — kept in English because the strings are brand /
// award names that don't translate meaningfully.
const MARQUEE = [
  'Six iF Design Awards 2026',
  'Pulsar Gaming Gears',
  'VCT Pacific · Official Partner',
  'VCT Americas · Official Partner',
  'Precision Peripherals',
  'Yongin, Korea · Est. 2020',
  'Built to Win',
  'Engineered in Korea',
  'Hall Effect Switches',
  'Superglide3 Glass Mousepads',
]

export default function Page() {
  // Default to 'en' for SSR; client effect re-detects from browser/storage.
  const [lang, setLang] = useState('en')
  const [statsIn, setStatsIn] = useState(false)
  const [progress, setProgress] = useState(0)
  const scroll = useRef(0)
  const statsRef = useRef(null)

  // Auto-detect on mount — runs only on client so SSR output stays stable.
  useEffect(() => {
    setLang(detectLang())
  }, [])

  const changeLang = (l) => {
    setLang(l)
    saveLang(l)
  }

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      scroll.current = p
      setProgress(p)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')),
      { threshold: 0.18 },
    )
    document.querySelectorAll('.reveal, .hero-head').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const o = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setStatsIn(true)), {
      threshold: 0.4,
    })
    o.observe(el)
    return () => o.disconnect()
  }, [])

  const stats = I18N_STATS[lang] || I18N_STATS.en
  const labs = I18N_LABS[lang] || I18N_LABS.en
  const brands = I18N_BRANDS[lang] || I18N_BRANDS.en
  const intro = HERO_INTRO[lang] || HERO_INTRO.en
  const legal = T.footer.legal

  return (
    <>
      <DotCursor />
      <div className='bg-noise' aria-hidden />
      <ShootingStars />

      {/* Scroll progress — hairline at the very top of the viewport */}
      <div className='scroll-progress' aria-hidden>
        <div className='scroll-progress-fill' style={{ transform: `scaleX(${progress})` }} />
      </div>

      {/* Background sculpture — blurs progressively as user scrolls */}
      <div className='stage' style={{ filter: `blur(${Math.min(14, progress * 18).toFixed(2)}px)` }}>
        <SculptureCanvas scrollRef={scroll} />
      </div>

      {/* Brand logo */}
      <a href='#' className='brand-mark hit' aria-label='A+X'>
        <img src='/aplusx-logo.avif' alt='' />
      </a>

      {/* Nav */}
      <header className='nav'>
        <nav className='nav-links'>
          <a href='#company' className='hit'>{T.nav.company[lang]}</a>
          <a href='#labs' className='hit'>{T.nav.labs[lang]}</a>
          <a href='#brands' className='hit'>{T.nav.brands[lang]}</a>
          <a href='#contact' className='hit'>{T.nav.contact[lang]}</a>
        </nav>
      </header>

      {/* Language toggle — 4 languages with auto-detect + localStorage override */}
      <div className='lang-pill' role='group' aria-label='Language'>
        {LANGS.map((l, i) => (
          <span key={l} style={{ display: 'contents' }}>
            {i > 0 && <span className='sep' aria-hidden />}
            <button className={`hit ${lang === l ? 'active' : ''}`} onClick={() => changeLang(l)}>
              {LANG_LABELS[l]}
            </button>
          </span>
        ))}
      </div>

      <main>
        {/* ═════ HERO ═════ */}
        <section className='hero'>
          <span className='meta'>
            <span className='bar' /> {T.meta[lang]}
          </span>
          <h1 className='hero-head'>
            <span className='line'>
              <span>{T.hero.line1[lang]}</span>
            </span>
            <span className='line'>
              <span>{T.hero.line2[lang]}</span>
            </span>
          </h1>
          <div className='hero-intro'>
            <p>
              <b>{intro.bold}</b>
              {intro.rest}
            </p>
          </div>
          <div className='hero-actions'>
            <a href='#company' className='btn btn--primary hit'>
              <span>{T.hero.btnCompany[lang]}</span>
            </a>
            <a href='https://www.pulsar.gg' target='_blank' rel='noreferrer' className='btn btn--ghost hit'>
              <span>{T.hero.btnPulsar[lang]}</span>
            </a>
          </div>
          <div className='hero-tag' aria-hidden>
            <span className='dot' /> {T.hero.est[lang]}
          </div>
        </section>

        {/* ═════ MARQUEE ═════ */}
        <div className='marquee' aria-hidden>
          <div className='marquee-track'>
            {[...MARQUEE, ...MARQUEE, ...MARQUEE].map((t, i) => (
              <span key={i} className='marquee-item'>
                <span className='dot' />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* ═════ COMPANY ═════ */}
        <section id='company' className='block reveal'>
          <div className='block-head'>
            <span className='block-no'>01</span>
            <span className='block-label'>{T.blockLabel.company[lang]}</span>
          </div>
          <div className='block-body'>
            <h2 className='block-title'>{T.companyTitle[lang]}</h2>
            <p className='block-lead'>{COMPANY_LEAD[lang]}</p>
          </div>
        </section>

        {/* ═════ METRICS ═════ */}
        <section id='metrics' className='block reveal'>
          <div className='block-head'>
            <span className='block-no'>02</span>
            <span className='block-label'>{T.blockLabel.metrics[lang]}</span>
          </div>
          <div ref={statsRef} className='metrics'>
            {stats.map((s, i) => (
              <div key={i} className='metric'>
                <div className='metric-num'>
                  <CountUp to={s.num} start={statsIn} duration={1200 + i * 120} />
                </div>
                <div className='metric-lbl'>{s.lbl}</div>
                <div className='metric-sub'>{s.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ═════ LABS ═════ */}
        <section id='labs' className='block reveal'>
          <div className='block-head'>
            <span className='block-no'>03</span>
            <span className='block-label'>{T.blockLabel.labs[lang]}</span>
          </div>
          <div className='block-body'>
            <h2 className='block-title'>{T.labsTitle[lang]}</h2>
            <p className='block-lead'>{T.labsLead[lang]}</p>
          </div>
          <ul className='list'>
            {labs.map((l) => (
              <li key={l.no} className='list-row'>
                <span className='list-no'>{l.no}</span>
                <span className='list-name'>{l.name}</span>
                <span className='list-desc'>{l.desc}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ═════ BRANDS ═════ */}
        <section id='brands' className='block reveal'>
          <div className='block-head'>
            <span className='block-no'>04</span>
            <span className='block-label'>{T.blockLabel.brands[lang]}</span>
          </div>
          <div className='block-body'>
            <h2 className='block-title'>{T.brandsTitle[lang]}</h2>
            <p className='block-lead'>{T.brandsLead[lang]}</p>
          </div>
          <ul className='list list--solo'>
            {brands.map((b) => (
              <li key={b.no}>
                <a
                  href={b.href}
                  target='_blank'
                  rel='noreferrer'
                  className='list-row list-row--link list-row--solo hit'
                >
                  <span className='list-no'>{b.no}</span>
                  <span className='list-name'>{b.name}</span>
                  <span className='list-desc'>{b.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ═════ CONTACT ═════ */}
        <section id='contact' className='block reveal'>
          <div className='block-head'>
            <span className='block-no'>05</span>
            <span className='block-label'>{T.blockLabel.contact[lang]}</span>
          </div>
          <div className='contact-grid'>
            <div className='contact-col'>
              <h3>{T.contactDirect[lang]}</h3>
              <a href='mailto:contact@aplusx.kr' className='hit contact-primary'>
                contact@aplusx.kr
              </a>
            </div>
            <div className='contact-col'>
              <h3>{T.contactHQ[lang]}</h3>
              <p>
                <b>A+X Inc.</b>
                {T.contactAddress[lang]}
                <br />
                {T.contactHours[lang]}
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className='foot-brand'>
          <h2>A+X</h2>
          <p>{T.footer.tagline[lang]}</p>
        </div>
        <div className='foot-links'>
          <div className='foot-group'>
            <h4>{T.footer.hq[lang]}</h4>
            <div className='foot-items'>
              <span className='foot-static'>{T.footer.location[lang]}</span>
              <span className='foot-dot'>·</span>
              <a href='mailto:contact@aplusx.kr' className='hit'>contact@aplusx.kr</a>
            </div>
          </div>
          <div className='foot-group'>
            <h4>{T.footer.brand[lang]}</h4>
            <div className='foot-items'>
              <a href='https://www.pulsar.gg' target='_blank' rel='noreferrer' className='hit'>
                Pulsar Gaming Gears
              </a>
            </div>
          </div>
          <div className='foot-group'>
            <h4>{T.footer.index[lang]}</h4>
            <div className='foot-items'>
              <a href='#company' className='hit'>{T.nav.company[lang]}</a>
              <span className='foot-dot'>·</span>
              <a href='#labs' className='hit'>{T.nav.labs[lang]}</a>
              <span className='foot-dot'>·</span>
              <a href='#brands' className='hit'>{T.nav.brands[lang]}</a>
              <span className='foot-dot'>·</span>
              <a href='#contact' className='hit'>{T.nav.contact[lang]}</a>
            </div>
          </div>
        </div>
        <div className='foot-legal'>
          <div className='foot-legal-row'>
            <span>{legal.company[lang]}</span>
            <b>AplusX Inc.</b>
            <span className='sep'>·</span>
            <span>{legal.owner[lang]}</span>
            <b>Shim Geonhee</b>
            <span className='sep'>·</span>
            <span>{legal.tel[lang]}</span>
            <b>070-7797-7471</b>
          </div>
          <div className='foot-legal-row'>
            <span>{legal.license[lang]}</span>
            <b>353-87-01791</b>
            <span className='sep'>·</span>
            <span>{legal.mail[lang]}</span>
            <b>2022-Yongin Giheung-1765</b>
          </div>
          <div className='foot-legal-row'>
            <span>{legal.address[lang]}</span>
            <b>{T.footer.addressFull[lang]}</b>
          </div>
        </div>
        <div className='foot-bot'>
          <span>© 2026 AplusX Inc. · Pulsar Gaming Gears Korea</span>
          <span>{T.footer.rights[lang]}</span>
        </div>
      </footer>
    </>
  )
}
