import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import spiderMan from '../../assets/spidy.png'
import styles from './SpiderReveal.module.css'

export default function SpiderReveal() {
  const figureRef = useRef(null)
  const threadRef = useRef(null)
  const rafRef    = useRef(null)

  useEffect(() => {
    const figure = figureRef.current
    const thread = threadRef.current
    const navH = 70

    const start = () => {
      const vh   = window.innerHeight
      const imgH = figure.offsetHeight || 340
      const startY = navH - imgH + 60

      gsap.set(figure, { y: startY, autoAlpha: 1 })
      thread.style.height = `${navH}px`

      const update = () => {
        const scrollY   = window.scrollY
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight

        // Not ready yet — keep waiting
        if (maxScroll <= 0) {
          rafRef.current = requestAnimationFrame(update)
          return
        }

        const progress = scrollY / maxScroll
        const y = startY + progress * (vh * 1.5)

        gsap.set(figure, { y, autoAlpha: 1 })
        thread.style.height = `${Math.max(navH, y)}px`

        window.dispatchEvent(new CustomEvent('spiderScroll', {
          detail: { y, vh, scrollY, maxScroll }
        }))

        rafRef.current = requestAnimationFrame(update)
      }

      rafRef.current = requestAnimationFrame(update)
    }

    // Wait for the spider image to load so offsetHeight is accurate
    const img = figure.querySelector('img')
    if (img && !img.complete) {
      img.addEventListener('load', start, { once: true })
    } else {
      // Image already cached — still defer one frame so layout is settled
      rafRef.current = requestAnimationFrame(start)
    }

    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <div className={styles.overlay}>
      <div className={styles.thread} ref={threadRef} />
      <div className={styles.figure} ref={figureRef} style={{ visibility: 'hidden' }}>
        <div className={styles.knot} />
        <div className={styles.flipWrap}>
          <img src={spiderMan} alt="Spider-Man" className={styles.spiderImg} draggable={false} />
        </div>
      </div>
    </div>
  )
}
