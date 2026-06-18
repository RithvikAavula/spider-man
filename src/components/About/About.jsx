import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './About.module.css'
import heroImg from '../../assets/hero.png'

gsap.registerPlugin(ScrollTrigger)

const quotes = [
  { text: 'With great power comes great responsibility.', attr: '— Uncle Ben' },
  { text: 'Anyone can wear the mask. You could wear the mask.', attr: '— Miles Morales' },
  { text: "I'm whatever New York needs me to be.", attr: '— Peter Parker' },
]

const facts = [
  { label: 'Origin', value: 'Bitten by a radioactive spider at age 15, Peter Parker gained superhuman abilities and chose to use them to protect the innocent.' },
  { label: 'Responsibility', value: 'After the death of Uncle Ben, Peter vowed that his extraordinary power would always serve others — never himself.' },
  { label: 'Legacy', value: 'Over 60 years of publication. 900+ comic issues. The most recognisable superhero on Earth.' },
]

export default function About() {
  const sectionRef = useRef(null)
  const imgRef     = useRef(null)
  const lineRef    = useRef(null)
  const glowRef    = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imgRef.current,
        { scale: 1.15, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.6, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      )
      gsap.fromTo(lineRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 1.4, ease: 'power3.inOut', transformOrigin: 'top center',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' } }
      )
      gsap.to(glowRef.current, {
        opacity: 0.8,
        scrollTrigger: { trigger: sectionRef.current, start: 'top center', end: 'bottom center', scrub: true }
      })
      gsap.to(imgRef.current, {
        y: -70,
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 }
      })
      gsap.fromTo(sectionRef.current.querySelectorAll(`.${styles.factItem}`),
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' } }
      )
      gsap.fromTo(sectionRef.current.querySelectorAll(`.${styles.quote}`),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 55%' } }
      )
      sectionRef.current.querySelectorAll(`.${styles.statN}`).forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, scale: 0.4 },
          { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2)',
            scrollTrigger: { trigger: el, start: 'top 92%' } }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className={styles.section} ref={sectionRef} id="about">
      <div className={styles.ambientGlow} ref={glowRef} />
      <svg className={styles.webCornerTL} viewBox="0 0 200 200" fill="none">
        {[20,50,80,110,140].map((r,i) => <circle key={i} cx="0" cy="0" r={r} stroke="rgba(226,54,54,0.12)" strokeWidth="1" fill="none"/>)}
        {[0,30,60,90,120,150,180].map((a,i) => <line key={i} x1="0" y1="0" x2={200*Math.cos(a*Math.PI/180)} y2={200*Math.sin(a*Math.PI/180)} stroke="rgba(226,54,54,0.08)" strokeWidth="1"/>)}
      </svg>
      <svg className={styles.webCornerBR} viewBox="0 0 200 200" fill="none">
        {[20,50,80,110,140].map((r,i) => <circle key={i} cx="200" cy="200" r={r} stroke="rgba(226,54,54,0.12)" strokeWidth="1" fill="none"/>)}
        {[0,30,60,90,120,150,180].map((a,i) => <line key={i} x1="200" y1="200" x2={200+200*Math.cos(a*Math.PI/180)} y2={200+200*Math.sin(a*Math.PI/180)} stroke="rgba(226,54,54,0.08)" strokeWidth="1"/>)}
      </svg>

      <div className={styles.inner}>
        {/* LEFT */}
        <div className={`${styles.left} split-left`}>
          <div className={styles.imgWrap} ref={imgRef}>
            <img src={heroImg} alt="Spider-Man" className={styles.heroImg} />
            <div className={styles.imgGlow} />
            <div className={styles.comicHatch} />
          </div>
          <div className={styles.statsRow}>
            {[['900+','Comics'],['1962','Debut'],['50+','Suits'],['3','Actors']].map(([n,l],i) => (
              <div key={i} className={styles.stat}>
                <span className={styles.statN}>{n}</span>
                <span className={styles.statL}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.divider} ref={lineRef} />

        {/* RIGHT */}
        <div className={`${styles.right} split-right`}>
          <div className={styles.tag} data-reveal="fade" data-ls="6px">✦ THE ORIGIN STORY ✦</div>
          <h2 className={styles.heading} data-reveal="chars">
            Peter Parker<br /><span className={styles.red}>Becomes</span> The Spider
          </h2>
          <p className={styles.intro} data-reveal="words">
            Before New York knew his name — there was a brilliant, lonely kid from Queens
            who just wanted to do right by the people he loved. One radioactive bite changed everything.
          </p>

          <div className={styles.facts}>
            {facts.map((f, i) => (
              <div key={i} className={styles.factItem}>
                <div className={styles.factLabel}>{f.label}</div>
                <p className={styles.factValue}>{f.value}</p>
              </div>
            ))}
          </div>

          <div className={styles.quotesTitle}>Famous Words</div>
          <div className={styles.quotes}>
            {quotes.map((q, i) => (
              <div key={i} className={styles.quote}>
                <div className={styles.quoteMark}>"</div>
                <p className={styles.quoteText}>{q.text}</p>
                <span className={styles.quoteAttr}>{q.attr}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
