import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Gallery.module.css'

gsap.registerPlugin(ScrollTrigger)

const categories = ['All', 'Comics', 'Movies', 'Fan Art', 'Spider-Verse']

const items = [
  { category: 'Comics', title: 'The Amazing Fantasy #15', color: '#E23636', span: 'wide' },
  { category: 'Movies', title: 'No Way Home', color: '#1B3C88', span: 'tall' },
  { category: 'Fan Art', title: 'Miles in the Rain', color: '#9B59B6', span: 'normal' },
  { category: 'Spider-Verse', title: 'Into the Verse', color: '#E91E63', span: 'normal' },
  { category: 'Comics', title: 'Maximum Carnage', color: '#B71C1C', span: 'tall' },
  { category: 'Fan Art', title: 'Gwen Stacy', color: '#1abc9c', span: 'wide' },
  { category: 'Movies', title: 'Homecoming', color: '#3498db', span: 'normal' },
  { category: 'Spider-Verse', title: 'Across the Verse', color: '#FF6F00', span: 'normal' },
  { category: 'Comics', title: 'Clone Saga', color: '#607D8B', span: 'normal' },
]

const icons = ['🕷️', '🎬', '🎨', '🌌', '💥', '🖤', '🏙️', '🔵', '🧬']

export default function Gallery() {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? items : items.filter(i => i.category === active)

  useEffect(() => {
    gsap.fromTo(gridRef.current?.querySelectorAll(`.${styles.item}`) ?? [],
      { opacity: 0, scale: 0.85 },
      { opacity: 1, scale: 1, stagger: 0.07, duration: 0.6, ease: 'back.out(1.3)' }
    )
  }, [active])

  useEffect(() => {
    gsap.fromTo(sectionRef.current.querySelectorAll(`.${styles.item}`),
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
      }
    )
  }, [])

  return (
    <section className={styles.section} ref={sectionRef} id="gallery">
      <div className={styles.header}>
        <div className={styles.tag}>FAN GALLERY</div>
        <h2 className={styles.heading}>The <span className={styles.red}>Archive</span></h2>
      </div>

      <div className={styles.filters}>
        {categories.map(c => (
          <button key={c} className={`${styles.filter} ${active === c ? styles.filterActive : ''}`}
            onClick={() => setActive(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className={styles.grid} ref={gridRef}>
        {filtered.map((item, i) => (
          <div key={i} className={`${styles.item} ${styles[item.span]}`}
            style={{ '--item-color': item.color }}>
            <div className={styles.itemBg} />
            <div className={styles.itemIcon}>{icons[i % icons.length]}</div>
            <div className={styles.itemOverlay}>
              <div className={styles.itemCategory}>{item.category}</div>
              <div className={styles.itemTitle}>{item.title}</div>
            </div>
            <div className={styles.itemBorder} />
          </div>
        ))}
      </div>
    </section>
  )
}
