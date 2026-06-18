import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './NewYork.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function NewYork() {
  const sectionRef = useRef(null)
  const layer1Ref = useRef(null)
  const layer2Ref = useRef(null)
  const layer3Ref = useRef(null)
  const cloudsRef = useRef(null)
  const lightningRef = useRef(null)

  useEffect(() => {
    // Parallax scroll layers
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })
    tl.to(layer1Ref.current, { y: -80, ease: 'none' }, 0)   // bg buildings, slowest
    tl.to(layer2Ref.current, { y: -140, ease: 'none' }, 0)  // midground
    tl.to(layer3Ref.current, { y: -220, ease: 'none' }, 0)  // foreground, fastest
    tl.to(cloudsRef.current, { x: -60, ease: 'none' }, 0)

    // Lightning flashes
    const flash = () => {
      if (!lightningRef.current) return
      gsap.to(lightningRef.current, { opacity: 0.8, duration: 0.05, yoyo: true, repeat: 3, onComplete: () => {
        gsap.set(lightningRef.current, { opacity: 0 })
        setTimeout(flash, 3000 + Math.random() * 5000)
      }})
    }
    const timer = setTimeout(flash, 2000)

    gsap.fromTo(sectionRef.current.querySelector(`.${styles.content}`),
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' }
      }
    )

    return () => clearTimeout(timer)
  }, [])

  return (
    <section className={styles.section} ref={sectionRef} id="new-york">
      {/* Lightning flash */}
      <div className={styles.lightning} ref={lightningRef} />

      {/* Sky */}
      <div className={styles.sky} />

      {/* Clouds */}
      <div className={styles.clouds} ref={cloudsRef}>
        {[10, 30, 55, 75].map((left, i) => (
          <div key={i} className={styles.cloud} style={{
            left: `${left}%`, top: `${8 + i * 6}%`,
            width: `${180 + i * 40}px`, opacity: 0.2 - i * 0.02
          }} />
        ))}
      </div>

      {/* Fog */}
      <div className={styles.fog} />
      <div className={styles.fog2} />

      {/* Layer 1 — background skyline */}
      <div className={styles.layer1} ref={layer1Ref}>
        <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" className={styles.skylineSvg}>
          {[0,100,180,260,350,430,510,580,660,750,830,910,990,1070,1150,1230,1310,1380].map((x, i) => {
            const h = 60 + Math.floor(Math.random() * 140)
            const w = 50 + Math.floor(Math.random() * 80)
            return <rect key={i} x={x} y={300-h} width={w} height={h} fill={`rgba(${6+i},${6+i},${8+i},1)`} />
          })}
        </svg>
      </div>

      {/* Layer 2 — midground */}
      <div className={styles.layer2} ref={layer2Ref}>
        <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" className={styles.skylineSvg}>
          {[20,90,160,240,320,400,480,560,640,720,800,880,960,1040,1120,1200,1280,1360].map((x, i) => {
            const h = 100 + Math.floor(Math.random() * 200)
            const w = 60 + Math.floor(Math.random() * 90)
            return (
              <g key={i}>
                <rect x={x} y={400-h} width={w} height={h} fill={`rgba(${10+i%3},${10+i%3},${12+i%3},1)`} />
                {/* Window lights */}
                {Array.from({ length: 8 }).map((_, j) => (
                  <rect key={j}
                    x={x + 8 + (j % 3) * 18}
                    y={400 - h + 20 + Math.floor(j/3) * 30}
                    width="6" height="9"
                    fill={`rgba(255,${180+j*10},100,${0.15+Math.random()*0.4})`}
                  />
                ))}
              </g>
            )
          })}
        </svg>
      </div>

      {/* Layer 3 — foreground buildings */}
      <div className={styles.layer3} ref={layer3Ref}>
        <svg viewBox="0 0 1440 500" preserveAspectRatio="xMidYMax slice" className={styles.skylineSvg}>
          {[0,140,280,420,560,700,840,980,1120,1260,1380].map((x, i) => {
            const h = 200 + Math.floor(Math.random() * 250)
            const w = 90 + Math.floor(Math.random() * 120)
            return (
              <g key={i}>
                <rect x={x} y={500-h} width={w} height={h} fill={`rgba(${4+i%2},${4+i%2},${5+i%2},1)`} />
                {Array.from({ length: 15 }).map((_, j) => (
                  <rect key={j}
                    x={x + 10 + (j % 4) * 20}
                    y={500 - h + 30 + Math.floor(j/4) * 35}
                    width="8" height="12"
                    fill={`rgba(255,${170+j*5},80,${0.1+Math.random()*0.45})`}
                  />
                ))}
              </g>
            )
          })}
        </svg>
      </div>

      {/* Rain */}
      <div className={styles.rain}>
        {Array.from({ length: 100 }).map((_, i) => (
          <div key={i} className={styles.drop} style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${0.4 + Math.random() * 0.8}s`,
            animationDelay: `${Math.random() * 2}s`,
            height: `${12 + Math.random() * 20}px`
          }} />
        ))}
      </div>

      {/* Content overlay */}
      <div className={styles.content}>
        <div className={styles.tag}>THE CITY THAT NEVER SLEEPS</div>
        <h2 className={styles.heading}>New York<br /><span className={styles.red}>City</span></h2>
        <p className={styles.body}>
          From the skyscrapers of Manhattan to the streets of Queens — this city is his home, his responsibility, and his greatest inspiration.
        </p>
      </div>

      <div className={styles.bottomFade} />
    </section>
  )
}
