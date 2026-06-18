import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Villains.module.css'

gsap.registerPlugin(ScrollTrigger)

const villains = [
  { name: 'Green Goblin',  real: 'Norman Osborn',  threat: 99, color: '#4CAF50', icon: '🎃', desc: 'The nemesis who shattered Peter\'s world. Norman Osborn\'s madness is deeply personal.' },
  { name: 'Doctor Octopus',real: 'Otto Octavius',  threat: 92, color: '#607D8B', icon: '🐙', desc: 'A brilliant scientist twisted by tragedy. Four arms and a mind to rival Peter\'s own.' },
  { name: 'Venom',         real: 'Eddie Brock',    threat: 95, color: '#424242', icon: '🖤', desc: 'The symbiote that bonded with Peter — now his most terrifying enemy knows all his secrets.' },
  { name: 'Carnage',       real: 'Cletus Kasady',  threat: 97, color: '#B71C1C', icon: '🩸', desc: 'Pure chaos given form. Carnage is what Venom would be without any restraint at all.' },
  { name: 'Mysterio',      real: 'Quentin Beck',   threat: 88, color: '#7B1FA2', icon: '🎭', desc: 'Master of illusion. Beck weaponized Peter\'s trust and nearly broke the hero behind the mask.' },
  { name: 'Sandman',       real: 'Flint Marko',    threat: 85, color: '#F9A825', icon: '⏳', desc: 'A man of shifting sand and shifting morals — formless, relentless, and surprisingly tragic.' },
]

function VillainCard({ v }) {
  return (
    <div className={styles.card} style={{ '--villain-color': v.color }}>
      <div className={styles.cardBg} />
      <div className={styles.cardInner}>
        <div className={styles.cardLeft}>
          <div className={styles.icon}>{v.icon}</div>
          <div className={styles.smoke} />
        </div>
        <div className={styles.cardRight}>
          <div className={styles.realName}>{v.real}</div>
          <h3 className={styles.villainName}>{v.name}</h3>
          <p className={styles.desc}>{v.desc}</p>
          <div className={styles.threatRow}>
            <span className={styles.threatLabel}>THREAT</span>
            <div className={styles.threatBar}><div className={styles.threatFill} style={{ width:`${v.threat}%` }} /></div>
            <span className={styles.threatVal}>{v.threat}</span>
          </div>
        </div>
      </div>
      <div className={styles.glitchLine} />
    </div>
  )
}

export default function Villains() {
  const sectionRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(sectionRef.current.querySelector(`.${styles.header}`),
      { opacity:0, y:40 }, { opacity:1, y:0, duration:1, ease:'power3.out',
        scrollTrigger:{ trigger:sectionRef.current, start:'top 75%' } })
    gsap.fromTo(sectionRef.current.querySelectorAll(`.${styles.card}`),
      { opacity:0, x:-50 },
      { opacity:1, x:0, stagger:0.1, duration:0.9, ease:'power3.out',
        scrollTrigger:{ trigger:sectionRef.current, start:'top 80%' } })
  }, [])

  const left  = villains.slice(0, 3)
  const right = villains.slice(3, 6)

  return (
    <section className={styles.section} ref={sectionRef} id="villains">
      <div className={styles.bgPattern} />
      <div className={styles.header}>
        <div className={styles.tag}>ROGUES GALLERY</div>
        <h2 className={styles.heading}>The <span className={styles.red}>Villains</span></h2>
        <p className={styles.sub}>Every great hero is defined by the enemies they face.</p>
      </div>

      <div className="spider-split">
        <div className={`spider-split-left ${styles.col}`}>
          {left.map((v, i) => <VillainCard key={i} v={v} />)}
        </div>
        <div className="spider-split-gap" />
        <div className={`spider-split-right ${styles.col}`}>
          {right.map((v, i) => <VillainCard key={i} v={v} />)}
        </div>
      </div>
    </section>
  )
}
