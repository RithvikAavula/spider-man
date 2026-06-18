import { useEffect, useRef, useState, forwardRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import styles from './SpiderVerse.module.css'

gsap.registerPlugin(ScrollTrigger, SplitText)

const HEROES = [
  {
    name: 'Peter Parker',
    actor: 'Tobey Maguire',
    alias: 'The Amazing Spider-Man',
    universe: 'Earth-96283',
    year: '2002',
    side: 'left',
    color: '#E23636',
    accent: '#ff6b6b',
    theme: 'classic',
    img: '/Maguire spiderman.jpg',
    tagline: 'With great power comes great responsibility.',
    role: 'The Original',
  },
  {
    name: 'Peter Parker',
    actor: 'Andrew Garfield',
    alias: 'The Amazing Spider-Man',
    universe: 'Earth-120703',
    year: '2012',
    side: 'right',
    color: '#3b82f6',
    accent: '#60a5fa',
    theme: 'electric',
    img: '/Andrew-Garfield.avif',
    tagline: "I'm done trying to make it work.",
    role: 'The Amazing One',
  },
  {
    name: 'Peter Parker',
    actor: 'Tom Holland',
    alias: 'Friendly Neighborhood Spider-Man',
    universe: 'Earth-199999',
    year: '2016',
    side: 'left',
    color: '#E23636',
    accent: '#fbbf24',
    theme: 'stark',
    img: '/peter parker.jpg',
    tagline: "I'm Spider-Man... and I'm from Queens.",
    role: 'The Avenger',
  },
  {
    name: 'Miles Morales',
    actor: 'Miles Morales',
    alias: 'Spider-Man',
    universe: 'Earth-1610',
    year: '2018',
    side: 'right',
    color: '#a855f7',
    accent: '#c084fc',
    theme: 'miles',
    img: '/miles-morales.avif',
    tagline: 'Anyone can wear the mask.',
    role: 'The Legend',
  },
]

const Card = forwardRef(function Card({ hero, arrived }, ref) {
  const imgRef = useRef(null)

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 12
    const y = ((e.clientY - r.top) / r.height - 0.5) * -12
    gsap.to(ref.current, { rotateY: x, rotateX: y, scale: 1.04, z: 60, duration: 0.4, ease: 'power2.out', transformPerspective: 1200 })
    gsap.to(imgRef.current, { scale: 1.09, duration: 0.6, ease: 'power2.out' })
  }

  const onLeave = () => {
    gsap.to(ref.current, { rotateY: 0, rotateX: 0, scale: 1, z: 0, duration: 0.7, ease: 'power3.out' })
    gsap.to(imgRef.current, { scale: 1, duration: 0.7, ease: 'power3.out' })
  }

  return (
    <div
      className={`${styles.card} ${styles[`theme_${hero.theme}`]}`}
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ '--c': hero.color, '--a': hero.accent }}
    >
      <div className={styles.cardGlowBorder} />
      <div className={styles.cardSpotlight} />

      <div className={styles.imgWrap}>
        <img ref={imgRef} src={hero.img} alt={hero.actor} className={styles.img} />
        <div className={styles.imgGradient} />
        <div className={styles.imgColorWash} />
      </div>

      {hero.theme === 'miles' && (
        <div className={styles.milesParticles}>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className={styles.milesParticle} style={{ '--i': i }} />
          ))}
        </div>
      )}

      <div className={styles.badge}>{hero.universe}</div>

      <div className={styles.content}>
        <div className={styles.role}>{hero.role}</div>
        <h3 className={`${styles.name} ${arrived ? styles.nameReveal : ''}`}>{hero.name}</h3>
        <div className={styles.actor}>{hero.actor}</div>
        <div className={styles.tagline}>"{hero.tagline}"</div>
        <div className={styles.year}>{hero.year}</div>
        <div className={styles.line} />
      </div>

      <div className={styles.cornerGlow} />
      <div className={styles.shine} />
      <div className={styles.reflectionLine} />
    </div>
  )
})

export default function SpiderVerse() {
  const sectionRef  = useRef(null)
  const logoRef     = useRef(null)
  const pulseRef    = useRef(null)
  const headingRef  = useRef(null)
  const cardRefs    = useRef([])

  // Ensure 4 slots
  if (cardRefs.current.length === 0) {
    cardRefs.current = [null, null, null, null]
  }

  const [arrived, setArrived] = useState(false)
  const arrivedRef = useRef(false)

  useEffect(() => {
    const section = sectionRef.current
    const cards   = cardRefs.current

    // Cards start off-screen, slide in once on scroll entry
    const vw = window.innerWidth
    HEROES.forEach((hero, i) => {
      gsap.set(cards[i], { x: hero.side === 'left' ? -vw * 1.1 : vw * 1.1, opacity: 0 })
    })

    // Phase 1: slide in — fires once, lands cards at x:0
    ScrollTrigger.create({
      trigger: section,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        HEROES.forEach((hero, i) => {
          gsap.to(cards[i], {
            x: 0, opacity: 1,
            duration: 1, ease: 'power3.out',
            delay: i * 0.12,
            onComplete: i === HEROES.length - 1 ? () => {
              arrivedRef.current = true
              setArrived(true)
              fireEnergyPulse()
            } : undefined,
          })
        })
      },
    })

    // Heading reveal
    const split = new SplitText(headingRef.current, { type: 'chars,words' })
    gsap.fromTo(split.chars,
      { opacity: 0, y: 50, rotateX: -90 },
      {
        opacity: 1, y: 0, rotateX: 0,
        stagger: 0.03, duration: 0.7, ease: 'back.out(2)',
        scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        onComplete: () => split.revert(),
      }
    )

    // Logo slow pulse
    gsap.to(logoRef.current, {
      filter: 'brightness(1.5) drop-shadow(0 0 70px rgba(226,54,54,0.95))',
      duration: 2.5, ease: 'sine.inOut', repeat: -1, yoyo: true,
    })

    // Phase 2: spider push — cards spread only when Spider-Man physically overlaps section
    const onSpiderScroll = ({ detail: { y, vh } }) => {
      const rect     = section.getBoundingClientRect()
      const sectionH = section.offsetHeight

      // Spider-Man figure top edge enters section when y >= rect.top
      // Spider-Man figure bottom edge exits section when y >= rect.bottom
      // Use a tight window: only push when figure is visually inside the section
      const enterY = rect.top        // spider enters section top
      const exitY  = rect.bottom     // spider exits section bottom

      const inSection = y >= enterY && y <= exitY
      if (!inSection) {
        // Snap back to x:0 only if cards have arrived and something moved them
        if (arrivedRef.current) {
          HEROES.forEach((_, i) => {
            gsap.to(cards[i], { x: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' })
          })
        }
        return
      }

      // Bell curve: 0 at enterY, peak at mid-section, 0 at exitY
      const spiderRelative = (y - enterY) / (exitY - enterY)
      const bell = Math.sin(spiderRelative * Math.PI)
      const push = bell * 220

      HEROES.forEach((hero, i) => {
        const dir = hero.side === 'left' ? -1 : 1
        gsap.to(cards[i], { x: dir * push, duration: 0.3, ease: 'power2.out', overwrite: 'auto' })
      })
    }

    window.addEventListener('spiderScroll', onSpiderScroll, { passive: true })
    return () => window.removeEventListener('spiderScroll', onSpiderScroll)
  }, [])

  const fireEnergyPulse = () => {
    const pulse = pulseRef.current
    gsap.fromTo(pulse,
      { scale: 0, opacity: 1 },
      { scale: 5, opacity: 0, duration: 2, ease: 'power2.out' }
    )
    gsap.fromTo(logoRef.current,
      { filter: 'brightness(4) drop-shadow(0 0 140px rgba(226,54,54,1))' },
      { filter: 'brightness(1.2) drop-shadow(0 0 40px rgba(226,54,54,0.6))', duration: 2, ease: 'power3.out' }
    )
  }

  return (
    <section className={styles.section} ref={sectionRef} id="spider-verse">

      {/* Giant centered spider logo */}
      <div className={styles.logoWrap}>
        <img ref={logoRef} src="/s1.jpg" alt="" className={styles.spiderLogo} aria-hidden="true" />
        <div className={styles.energyRing1} />
        <div className={styles.energyRing2} />
        <div className={styles.energyRing3} />
        <div className={styles.fog} />
      </div>

      {/* Energy pulse circle */}
      <div className={styles.pulseOrigin} ref={pulseRef} />

      {/* Ambient floating particles */}
      <div className={styles.particles} aria-hidden="true">
        {Array.from({ length: 28 }).map((_, i) => (
          <div
            key={i}
            className={styles.particle}
            style={{
              left: `${(i * 3.7 + 5) % 100}%`,
              top:  `${(i * 7.3 + 8) % 100}%`,
              '--dur': `${4 + (i % 5)}s`,
              '--del': `${(i * 0.4) % 4}s`,
              width:  `${1 + (i % 3)}px`,
              height: `${1 + (i % 3)}px`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.tag}>✦ THE MULTIVERSE ✦</div>
        <h2 className={styles.heading} ref={headingRef}>
          Into The <span className={styles.grad}>Spider‑Verse</span>
        </h2>
        <p className={styles.sub}>Four dimensions. Four legends. One unbreakable thread.</p>
      </div>

      {/* 2×2 grid */}
      <div className={styles.grid}>
        {HEROES.map((hero, i) => (
          <Card
            key={i}
            hero={hero}
            arrived={arrived}
            ref={el => { cardRefs.current[i] = el }}
          />
        ))}
      </div>
    </section>
  )
}
