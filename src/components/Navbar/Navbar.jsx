import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Spider-Verse', href: '#spider-verse' },
  { label: 'Timeline', href: '#timeline' },
]

export default function Navbar() {
  const navRef     = useRef(null)
  const progressRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      // Update scroll progress bar
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0
      if (progressRef.current) progressRef.current.style.width = `${pct}%`
    }
    window.addEventListener('scroll', onScroll)
    gsap.fromTo(navRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: 'power2.out' }
    )
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} ref={navRef}>
      {/* Scroll progress bar */}
      <div className={styles.progressTrack}>
        <div className={styles.progressBar} ref={progressRef} />
      </div>

      <a href="#hero" className={styles.logo}>
        <img src="/s1.jpg" alt="Spider-Man" className={styles.logoIcon} />
        <span>SPIDER-MAN</span>
      </a>

      <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        {navLinks.map((link, i) => (
          <li key={i}>
            <a href={link.href} className={styles.link} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <a href="#spider-verse" className={styles.cta}>Explore</a>

      <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu">
        <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : '' }} />
        <span style={{ opacity: menuOpen ? 0 : 1 }} />
        <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : '' }} />
      </button>
    </nav>
  )
}
