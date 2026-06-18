import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { FaTwitter, FaInstagram, FaYoutube, FaReddit, FaDiscord } from 'react-icons/fa'
import styles from './Footer.module.css'

const quotes = [
  '"With great power comes great responsibility."',
  '"Anyone can wear the mask."',
  '"I\'m Spider-Man, and I\'m your friendly neighborhood... well, you know."',
]

const links = {
  Universe: ['About Spider-Man', 'Spider-Verse', 'Villains', 'Powers'],
  Movies: ['Tobey Era', 'Andrew Era', 'Tom Era', 'Animated'],
  Community: ['Fan Forum', 'Fan Art', 'Comics Archive', 'Newsletter'],
}

export default function Footer() {
  const footerRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    // Animated web network on canvas
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const nodes = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }))

    let animId
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      nodes.forEach(n => {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1
      })
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(226,54,54,${0.12 * (1 - dist / 120)})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }
      nodes.forEach(n => {
        ctx.beginPath()
        ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(226,54,54,0.3)'
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }
    draw()

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <footer className={styles.footer} ref={footerRef} id="footer">
      <canvas className={styles.webCanvas} ref={canvasRef} />

      <div className={styles.container}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logo}>
            <img src="/s1.jpg" alt="Spider-Man" className={styles.logoImg} />
            <span>SPIDER-MAN</span>
          </div>
          <p className={styles.brandDesc}>
            A fan-made tribute to the greatest superhero of all time. 
            Not affiliated with Marvel Entertainment or Sony Pictures.
          </p>
          <div className={styles.socials}>
            {[FaTwitter, FaInstagram, FaYoutube, FaReddit, FaDiscord].map((Icon, i) => (
              <a key={i} href="#" className={styles.social}><Icon /></a>
            ))}
          </div>
        </div>

        {/* Links */}
        {Object.entries(links).map(([section, items]) => (
          <div key={section} className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>{section}</h4>
            <ul className={styles.linkList}>
              {items.map((item, i) => (
                <li key={i}><a href="#" className={styles.link}>{item}</a></li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter */}
        <div className={styles.newsletter}>
          <h4 className={styles.linkTitle}>Newsletter</h4>
          <p className={styles.newsletterDesc}>Get the latest from the Spider-Verse.</p>
          <div className={styles.inputRow}>
            <input type="email" placeholder="Your email" className={styles.emailInput} />
            <button className={styles.submitBtn}>→</button>
          </div>
        </div>
      </div>

      {/* Quote rotator */}
      <div className={styles.quoteStrip}>
        <div className={styles.quoteScroll}>
          {[...quotes, ...quotes].map((q, i) => (
            <span key={i} className={styles.quoteItem}>{q} &nbsp;&nbsp; ✦ &nbsp;&nbsp;</span>
          ))}
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© 2024 Spider-Man Fan Website. Fan project — not affiliated with Marvel.</span>
        <span>Made with ❤️ for Spider-Man fans everywhere</span>
      </div>
    </footer>
  )
}
