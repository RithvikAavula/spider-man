import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import styles from './Timeline.module.css'

gsap.registerPlugin(ScrollTrigger, SplitText)

const eras = [
  {
    id: 'tobey',
    actor: 'Tobey Maguire',
    label: 'THE ORIGINAL',
    years: '2002 – 2007',
    color: '#E23636',
    tagline: 'The one who started it all.',
    description: 'Shy. Brilliant. Accidental hero. Tobey Maguire gave the world its first taste of what it means to be Spider-Man — and audiences never forgot it.',
    films: ['Spider-Man', 'Spider-Man 2', 'Spider-Man 3'],
    highlight: 'Spider-Man 2 is widely considered the greatest superhero film ever made.',
    number: '01',
  },
  {
    id: 'garfield',
    actor: 'Andrew Garfield',
    label: 'THE AMAZING',
    years: '2012 – 2014',
    color: '#3b82f6',
    tagline: 'Darker. Sharper. Unstoppable.',
    description: 'Andrew Garfield brought raw emotion and electric chemistry to the role. His Peter Parker was witty, wounded, and utterly compelling.',
    films: ['The Amazing Spider-Man', 'The Amazing Spider-Man 2'],
    highlight: 'No Way Home gave Garfield the emotional closure his era deserved.',
    number: '02',
  },
  {
    id: 'holland',
    actor: 'Tom Holland',
    label: 'THE MCU ERA',
    years: '2016 – 2021',
    color: '#1B3C88',
    tagline: 'Neighborhood hero. Avenger. Legend.',
    description: 'Tom Holland redefined Spider-Man for a new generation — young, eager, brilliant. His arc from Stark internship to multiverse architect is unmatched.',
    films: ['Homecoming', 'Far From Home', 'No Way Home'],
    highlight: 'No Way Home became the highest-grossing Spider-Man film of all time.',
    number: '03',
  },
  {
    id: 'verse',
    actor: 'Miles Morales',
    label: 'INTO THE VERSE',
    years: '2018 – PRESENT',
    color: '#a855f7',
    tagline: 'Anyone can wear the mask.',
    description: 'The Spider-Verse films obliterated every expectation of what animation — and superhero storytelling — could be. Miles Morales proved the mantle belongs to everyone.',
    films: ['Into the Spider-Verse', 'Across the Spider-Verse'],
    highlight: 'Across the Spider-Verse holds a 95% on Rotten Tomatoes.',
    number: '04',
  },
]

export default function Timeline() {
  const sectionRef = useRef(null)
  const [activeEra, setActiveEra] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo(sectionRef.current.querySelector(`.${styles.tag}`),
        { opacity: 0, letterSpacing: '12px' },
        { opacity: 1, letterSpacing: '6px', duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' } }
      )
      const tSplit = new SplitText(sectionRef.current.querySelector(`.${styles.heading}`), { type: 'chars' })
      gsap.fromTo(tSplit.chars,
        { opacity: 0, y: 50, rotateY: 90 },
        { opacity: 1, y: 0, rotateY: 0, stagger: 0.03, duration: 0.6, ease: 'back.out(1.8)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
          onComplete: () => tSplit.revert(),
        }
      )
      // Track line draw
      gsap.fromTo(sectionRef.current.querySelector(`.${styles.vertTrack}`),
        { scaleY: 0 },
        { scaleY: 1, duration: 2, ease: 'power3.inOut', transformOrigin: 'top center',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' } }
      )
      // Era rows
      gsap.fromTo(sectionRef.current.querySelectorAll(`.${styles.eraRow}`),
        { opacity: 0, x: -60 },
        { opacity: 1, x: 0, stagger: 0.2, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className={styles.section} ref={sectionRef} id="timeline">
      <div className={styles.spotlightL} />
      <div className={styles.spotlightR} />

      <div className={`${styles.header} split-left`}>
        <div className={styles.tag}>✦ CINEMATIC HISTORY ✦</div>
        <h2 className={styles.heading}>
          The Spider-Man <span className={styles.red}>Legacy</span>
        </h2>
        <p className={styles.sub}>
          Three decades. Four actors. One legendary hero who refuses to stay down.
        </p>
      </div>

      <div className={styles.timelineBody}>
        {/* Vertical glowing track */}
        <div className={styles.trackCol}>
          <div className={styles.vertTrack} />
        </div>

        {/* Era rows — alternate split-left / split-right */}
        <div className={styles.erasCol}>
          {eras.map((era, i) => (
            <div
              key={era.id}
              className={`${styles.eraRow} ${activeEra === i ? styles.eraRowActive : ''} ${i % 2 === 0 ? 'split-left' : 'split-right'}`}
              style={{ '--era-color': era.color }}
              onClick={() => setActiveEra(i)}
            >
              {/* Node on track */}
              <div className={styles.nodeWrap}>
                <div className={styles.nodeRing} />
                <div className={styles.nodeDot} />
                <div className={styles.nodeNumber}>{era.number}</div>
              </div>

              {/* Content panel */}
              <div className={styles.eraPanel}>
                <div className={styles.eraPanelGlow} />

                <div className={styles.eraTop}>
                  <div className={styles.eraLabel}>{era.label}</div>
                  <div className={styles.eraYears}>{era.years}</div>
                </div>

                <h3 className={styles.eraActor}>{era.actor}</h3>
                <p className={styles.eraTagline}>{era.tagline}</p>
                <p className={styles.eraDesc}>{era.description}</p>

                <div className={styles.eraFilms}>
                  {era.films.map((f, fi) => (
                    <span key={fi} className={styles.filmPill}>{f}</span>
                  ))}
                </div>

                <div className={styles.eraHighlight}>
                  <span className={styles.highlightIcon}>✦</span>
                  {era.highlight}
                </div>

                <div className={styles.eraBar} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
