import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import styles from './Loader.module.css'

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null)
  const progressRef = useRef(null)
  const percentRef = useRef(null)
  const logoRef = useRef(null)
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    let prog = 0
    const interval = setInterval(() => {
      prog += Math.random() * 4 + 1
      if (prog >= 100) {
        prog = 100
        clearInterval(interval)
        setTimeout(() => {
          gsap.to(loaderRef.current, {
            opacity: 0, scale: 1.05, duration: 0.8, ease: 'power2.inOut',
            onComplete
          })
        }, 400)
      }
      setPercent(Math.floor(prog))
      if (progressRef.current) progressRef.current.style.width = prog + '%'
    }, 40)

    // Animate logo web strands
    const paths = loaderRef.current?.querySelectorAll('.web-strand')
    if (paths) {
      gsap.fromTo(paths,
        { strokeDashoffset: 300, opacity: 0 },
        { strokeDashoffset: 0, opacity: 1, duration: 1.5, stagger: 0.1, ease: 'power2.out' }
      )
    }

    gsap.fromTo(logoRef.current,
      { scale: 0.5, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: 'elastic.out(1, 0.5)' }
    )

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={styles.loader} ref={loaderRef}>
      <div className={styles.bg} />
      <div className={styles.particles}>
        {Array.from({ length: 30 }).map((_, i) => (
          <span key={i} className={styles.particle} style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`
          }} />
        ))}
      </div>

      <div className={styles.content} ref={logoRef}>
        <svg className={styles.webSvg} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Spider web SVG */}
          <circle cx="100" cy="100" r="90" stroke="rgba(226,54,54,0.15)" strokeWidth="1" className="web-strand" strokeDasharray="300" />
          <circle cx="100" cy="100" r="65" stroke="rgba(226,54,54,0.2)" strokeWidth="1" className="web-strand" strokeDasharray="300" />
          <circle cx="100" cy="100" r="42" stroke="rgba(226,54,54,0.3)" strokeWidth="1" className="web-strand" strokeDasharray="300" />
          <circle cx="100" cy="100" r="22" stroke="rgba(226,54,54,0.4)" strokeWidth="1" className="web-strand" strokeDasharray="300" />
          {[0,45,90,135,180,225,270,315].map((angle, i) => (
            <line key={i}
              x1="100" y1="100"
              x2={100 + 90 * Math.cos(angle * Math.PI / 180)}
              y2={100 + 90 * Math.sin(angle * Math.PI / 180)}
              stroke="rgba(226,54,54,0.3)" strokeWidth="1"
              className="web-strand" strokeDasharray="300"
            />
          ))}
          {/* Spider logo center */}
          <path d="M100 78 L108 95 L128 88 L115 102 L128 115 L108 108 L100 125 L92 108 L72 115 L85 102 L72 88 L92 95 Z"
            fill="#E23636" opacity="0.9" className="web-strand" strokeDasharray="300" />
        </svg>

        <div className={styles.marvelBadge}>MARVEL</div>
        <h1 className={styles.title}>SPIDER-MAN</h1>
        <p className={styles.subtitle}>Loading the Spider-Verse...</p>

        <div className={styles.progressBar}>
          <div className={styles.progressFill} ref={progressRef} />
          <div className={styles.progressGlow} ref={progressRef} />
        </div>
        <span className={styles.percentText} ref={percentRef}>{percent}%</span>
      </div>

      <div className={styles.scanlines} />
    </div>
  )
}
