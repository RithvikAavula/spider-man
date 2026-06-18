import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useLenis } from './hooks/useLenis'
import { useCustomCursor } from './hooks/useCustomCursor'
import Loader from './components/Loader/Loader'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import SpiderReveal from './components/SpiderReveal/SpiderReveal'
import BackgroundImages from './components/BackgroundImages/BackgroundImages'
import About from './components/About/About'
import SpiderVerse from './components/SpiderVerse/SpiderVerse'
import Timeline from './components/Timeline/Timeline'
import Footer from './components/Footer/Footer'

gsap.registerPlugin(ScrollTrigger, SplitText)

// Split effect: when inverted Spider-Man passes a section, content flies left/right
function useSplitEffect() {
  useEffect(() => {
    const onSpiderScroll = ({ detail: { y, vh } }) => {
      // Active zone: spider figure is within current viewport
      const inView = y > -vh * 0.3 && y < vh * 1.1
      const progress = inView ? Math.max(0, Math.min(1, (y + vh * 0.3) / (vh * 1.4))) : 0

      // Smooth bell-curve intensity — peak when spider is near center
      const bell = Math.sin(progress * Math.PI)
      const shift = bell * 120

      document.querySelectorAll('.split-left').forEach(el => {
        gsap.to(el, {
          x: -shift,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      })
      document.querySelectorAll('.split-right').forEach(el => {
        gsap.to(el, {
          x: shift,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      })
    }

    window.addEventListener('spiderScroll', onSpiderScroll, { passive: true })
    return () => window.removeEventListener('spiderScroll', onSpiderScroll)
  }, [])
}

// Cinematic text reveal on all section headings and tags
function useTextReveal() {
  useEffect(() => {
    // Give sections time to mount
    const timer = setTimeout(() => {
      // Reveal all [data-reveal] text elements
      document.querySelectorAll('[data-reveal="chars"]').forEach(el => {
        const split = new SplitText(el, { type: 'chars,words' })
        gsap.fromTo(split.chars,
          { opacity: 0, y: 60, rotateX: -90, transformOrigin: '50% 50% -20px' },
          {
            opacity: 1, y: 0, rotateX: 0,
            stagger: 0.03, duration: 0.7, ease: 'back.out(1.7)',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            onComplete: () => split.revert(),
          }
        )
      })

      document.querySelectorAll('[data-reveal="words"]').forEach(el => {
        const split = new SplitText(el, { type: 'words,lines' })
        gsap.fromTo(split.words,
          { opacity: 0, y: 40, skewY: 4 },
          {
            opacity: 1, y: 0, skewY: 0,
            stagger: 0.06, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onComplete: () => split.revert(),
          }
        )
      })

      document.querySelectorAll('[data-reveal="fade"]').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, y: 30, letterSpacing: '12px' },
          {
            opacity: 1, y: 0, letterSpacing: el.dataset.ls || '6px',
            duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        )
      })

      document.querySelectorAll('[data-reveal="slide-left"]').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, x: -60 },
          {
            opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }
        )
      })

      document.querySelectorAll('[data-reveal="slide-right"]').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, x: 60 },
          {
            opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }
        )
      })

      document.querySelectorAll('[data-reveal="scale"]').forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, scale: 0.8, y: 50 },
          {
            opacity: 1, scale: 1, y: 0,
            duration: 0.8, ease: 'back.out(1.5)',
            delay: i * 0.08,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        )
      })
    }, 200)

    return () => clearTimeout(timer)
  }, [])
}

function Main() {
  useLenis()
  useCustomCursor()
  useSplitEffect()
  useTextReveal()

  return (
    <>
      <BackgroundImages />
      <SpiderReveal />
      <Navbar />
      <Hero />
      <About />
      <SpiderVerse />
      <Timeline />
      <Footer />
    </>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      {loaded && <Main />}
    </>
  )
}
