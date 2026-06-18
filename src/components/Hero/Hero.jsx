import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import styles from './Hero.module.css'

gsap.registerPlugin(SplitText)

export default function Hero() {
  const heroRef = useRef(null)
  const cloudsRef = useRef(null)
  const rainRef = useRef(null)
  const cityRef = useRef(null)
  const logoRef = useRef(null)
  const contentRef = useRef(null)
  const mouseX = useRef(0)
  const mouseY = useRef(0)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    tl.fromTo(cityRef.current, { scale: 1.1, opacity: 0 }, { scale: 1, opacity: 1, duration: 2, ease: 'power2.out' })
    tl.fromTo(logoRef.current, { scale: 0.6, opacity: 0, rotateY: -30 }, { scale: 1, opacity: 1, rotateY: 0, duration: 1.5, ease: 'elastic.out(1, 0.6)' }, '-=1')

    // Cinematic title reveal
    const titleEl = contentRef.current?.querySelector(`.${styles.heroTitle}`)
    if (titleEl) {
      const split = new SplitText(titleEl, { type: 'chars' })
      tl.fromTo(split.chars,
        { opacity: 0, y: 80, rotateX: -90, transformOrigin: '50% 50% -30px' },
        { opacity: 1, y: 0, rotateX: 0, stagger: 0.04, duration: 0.8, ease: 'back.out(1.5)' },
        '-=0.5'
      )
    }
    tl.fromTo(contentRef.current?.querySelector(`.${styles.heroTag}`),
      { opacity: 0, letterSpacing: '16px' },
      { opacity: 1, letterSpacing: '6px', duration: 0.8, ease: 'power3.out' },
      '-=0.8'
    )
    tl.fromTo(contentRef.current?.querySelector(`.${styles.heroSub}`),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    )
    tl.fromTo(contentRef.current?.querySelector(`.${styles.scrollHint}`),
      { opacity: 0 },
      { opacity: 1, duration: 0.6 },
      '-=0.2'
    )

    const handleMouse = (e) => {
      mouseX.current = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY.current = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const parallaxLoop = () => {
      if (heroRef.current) {
        gsap.to(cityRef.current, { x: mouseX.current * -20, y: mouseY.current * -10, duration: 1.5, ease: 'power1.out' })
        gsap.to(logoRef.current, { x: mouseX.current * 15, y: mouseY.current * 10, duration: 1.2, ease: 'power1.out' })
        gsap.to(cloudsRef.current, { x: mouseX.current * -40, duration: 2, ease: 'power1.out' })
      }
      rafId = requestAnimationFrame(parallaxLoop)
    }

    window.addEventListener('mousemove', handleMouse)
    let rafId = requestAnimationFrame(parallaxLoop)

    // Animate clouds
    gsap.to('.cloud-1', { x: '+=120', duration: 30, repeat: -1, yoyo: true, ease: 'none' })
    gsap.to('.cloud-2', { x: '-=80', duration: 22, repeat: -1, yoyo: true, ease: 'none' })
    gsap.to('.cloud-3', { x: '+=60', duration: 18, repeat: -1, yoyo: true, ease: 'none' })

    // Split content apart as Spider-Man descends into hero section
    const onSpiderProgress = ({ detail: { progress } }) => {
      const heroProgress = Math.min(progress / 0.12, 1)
      const shift = heroProgress * 160
      if (contentRef.current) {
        const children = Array.from(contentRef.current.children)
        // Alternate children left/right for a splitting effect
        children.forEach((el, i) => {
          const dir = i % 2 === 0 ? -1 : 1
          gsap.to(el, { x: dir * shift * 0.5, opacity: 1 - heroProgress * 0.3, duration: 0.5, ease: 'power2.out' })
        })
      }
    }

    window.addEventListener('spiderProgress', onSpiderProgress)

    return () => {
      window.removeEventListener('mousemove', handleMouse)
      window.removeEventListener('spiderProgress', onSpiderProgress)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section className={styles.hero} ref={heroRef} id="hero">
      {/* Animated city background */}
      <div className={styles.cityBg} ref={cityRef}>
        <div className={styles.skyGradient} />
        <div className={styles.cityLights} />
        {/* Buildings silhouette */}
        <svg className={styles.buildings} viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice">
          <rect x="0" y="200" width="80" height="200" fill="#0a0a0a" />
          <rect x="60" y="150" width="60" height="250" fill="#0d0d0d" />
          <rect x="100" y="180" width="100" height="220" fill="#080808" />
          <rect x="180" y="120" width="70" height="280" fill="#0a0a0a" />
          <rect x="230" y="160" width="50" height="240" fill="#0d0d0d" />
          <rect x="270" y="100" width="90" height="300" fill="#090909" />
          <rect x="340" y="140" width="60" height="260" fill="#0b0b0b" />
          <rect x="380" y="80" width="110" height="320" fill="#080808" />
          <rect x="470" y="130" width="80" height="270" fill="#0a0a0a" />
          <rect x="530" y="170" width="60" height="230" fill="#0c0c0c" />
          <rect x="570" y="90" width="100" height="310" fill="#090909" />
          <rect x="650" y="150" width="70" height="250" fill="#0b0b0b" />
          <rect x="700" y="110" width="90" height="290" fill="#080808" />
          <rect x="770" y="60" width="120" height="340" fill="#0a0a0a" />
          <rect x="870" y="140" width="70" height="260" fill="#0d0d0d" />
          <rect x="920" y="100" width="85" height="300" fill="#090909" />
          <rect x="990" y="160" width="60" height="240" fill="#0b0b0b" />
          <rect x="1030" y="80" width="110" height="320" fill="#080808" />
          <rect x="1120" y="130" width="75" height="270" fill="#0a0a0a" />
          <rect x="1180" y="100" width="90" height="300" fill="#0d0d0d" />
          <rect x="1250" y="150" width="65" height="250" fill="#090909" />
          <rect x="1300" y="70" width="140" height="330" fill="#0b0b0b" />
          {/* Window lights */}
          {Array.from({ length: 80 }).map((_, i) => (
            <rect key={i}
              x={50 + (i % 20) * 70 + Math.random() * 20}
              y={100 + Math.floor(i / 20) * 40}
              width="4" height="6"
              fill={`rgba(255, ${180 + Math.floor(Math.random()*75)}, 100, ${0.3 + Math.random()*0.5})`}
            />
          ))}
        </svg>
      </div>

      {/* Clouds layer */}
      <div className={styles.cloudsLayer} ref={cloudsRef}>
        <div className={`${styles.cloud} cloud-1`} style={{ top: '8%', left: '5%' }} />
        <div className={`${styles.cloud} cloud-2`} style={{ top: '15%', left: '40%' }} />
        <div className={`${styles.cloud} cloud-3`} style={{ top: '5%', left: '70%' }} />
        <div className={`${styles.cloud} cloud-1`} style={{ top: '22%', left: '80%' }} />
      </div>

      {/* Rain particles */}
      <div className={styles.rain} ref={rainRef}>
        {Array.from({ length: 80 }).map((_, i) => (
          <div key={i} className={styles.raindrop} style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${0.5 + Math.random() * 0.8}s`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: 0.2 + Math.random() * 0.3
          }} />
        ))}
      </div>

      {/* Particles */}
      <div className={styles.particles}>
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className={styles.particle} style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${1 + Math.random() * 3}px`,
            height: `${1 + Math.random() * 3}px`,
            animationDuration: `${3 + Math.random() * 4}s`,
            animationDelay: `${Math.random() * 5}s`
          }} />
        ))}
      </div>

      {/* Web strands decoration */}
      <svg className={styles.webDecor} viewBox="0 0 400 400" fill="none">
        {[0,30,60,90,120,150,180,210,240,270,300,330].map((a, i) => (
          <line key={i} x1="0" y1="0"
            x2={400 * Math.cos(a * Math.PI / 180)}
            y2={400 * Math.sin(a * Math.PI / 180)}
            stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}
        {[60, 120, 180, 240, 300].map((r, i) => (
          <circle key={i} cx="0" cy="0" r={r} stroke="rgba(255,255,255,0.04)" strokeWidth="1" fill="none" />
        ))}
      </svg>

      {/* Spider logo */}
      <div className={styles.spiderLogo} ref={logoRef}>
        <svg viewBox="0 0 120 120" className={styles.logoSvg}>
          <path d="M60 20 L72 48 L104 38 L82 60 L104 82 L72 72 L60 100 L48 72 L16 82 L38 60 L16 38 L48 48 Z"
            fill="var(--spiderman-red)" filter="url(#glow)" />
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
        </svg>
      </div>

      {/* Scroll hint only */}
      <div className={styles.content} ref={contentRef}>
        <div className={styles.heroTag}>YOUR FRIENDLY NEIGHBORHOOD</div>
        <h1 className={styles.heroTitle}>SPIDER<span>-</span>MAN</h1>
        <p className={styles.heroSub}>New York's greatest protector. A boy from Queens who chose responsibility over glory.</p>
        <div className={styles.scrollHint}>
          <div className={styles.scrollLine} />
          <span>Scroll to Explore</span>
        </div>
      </div>

      <div className={styles.vignette} />
      <div className={styles.bottomFade} />
    </section>
  )
}
