import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './FunFacts.module.css'

gsap.registerPlugin(ScrollTrigger)

const facts = [
  { end: 900, label: 'Comics Published', suffix: '+', icon: '📚' },
  { end: 9,   label: 'Movies Released',  suffix: '',  icon: '🎬' },
  { end: 50,  label: 'Spider Variants',  suffix: '+', icon: '🕷️' },
  { end: 200, label: 'Villains Defeated',suffix: '+', icon: '🦹' },
]

function Counter({ end, suffix, trigger }) {
  const [count, setCount] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger,
      start: 'top 80%',
      onEnter: () => {
        if (started.current) return
        started.current = true
        gsap.to({ val: 0 }, {
          val: end, duration: 2.5, ease: 'power2.out',
          onUpdate: function () { setCount(Math.floor(this.targets()[0].val)) },
        })
      },
    })
    return () => st.kill()
  }, [end, trigger])

  return <span>{count}{suffix}</span>
}

export default function FunFacts() {
  const sectionRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(sectionRef.current.querySelectorAll(`.${styles.factCard}`),
      { opacity:0, y:50 },
      { opacity:1, y:0, stagger:0.12, duration:0.9, ease:'power3.out',
        scrollTrigger:{ trigger:sectionRef.current, start:'top 75%' } })
  }, [])

  const left  = facts.slice(0, 2)
  const right = facts.slice(2, 4)

  return (
    <section className={styles.section} ref={sectionRef} id="facts">
      <div className={styles.bg} />
      <div className={styles.header}>
        <div className={styles.tag}>BY THE NUMBERS</div>
        <h2 className={styles.heading}>Spider-Man <span className={styles.red}>Facts</span></h2>
      </div>

      <div className="spider-split">
        <div className={`spider-split-left ${styles.col}`}>
          {left.map((f, i) => (
            <div key={i} className={styles.factCard}>
              <div className={styles.factIcon}>{f.icon}</div>
              <div className={styles.factNum}>
                <Counter end={f.end} suffix={f.suffix} trigger={sectionRef.current} />
              </div>
              <div className={styles.factLabel}>{f.label}</div>
              <div className={styles.factGlow} />
            </div>
          ))}
        </div>
        <div className="spider-split-gap" />
        <div className={`spider-split-right ${styles.col}`}>
          {right.map((f, i) => (
            <div key={i} className={styles.factCard}>
              <div className={styles.factIcon}>{f.icon}</div>
              <div className={styles.factNum}>
                <Counter end={f.end} suffix={f.suffix} trigger={sectionRef.current} />
              </div>
              <div className={styles.factLabel}>{f.label}</div>
              <div className={styles.factGlow} />
            </div>
          ))}
        </div>
      </div>

      <div className={styles.quote}>
        <div className={styles.quoteMark}>"</div>
        <p className={styles.quoteText}>With great power comes great responsibility.</p>
        <div className={styles.quoteAuthor}>— Uncle Ben</div>
      </div>
    </section>
  )
}
