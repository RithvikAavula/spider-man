import { useEffect } from 'react'
import gsap from 'gsap'

export function useCustomCursor() {
  useEffect(() => {
    const ring = document.createElement('div')
    ring.className = 'cursor-ring'
    document.body.appendChild(ring)

    const style = document.createElement('style')
    style.textContent = `
      body, body * { cursor: url('/s2-cursor.png') 32 32, auto; }
      .cursor-ring {
        width: 42px; height: 42px;
        border: 1.5px solid rgba(226,54,54,0.55);
        border-radius: 50%;
        position: fixed;
        top: 0; left: 0;
        pointer-events: none;
        z-index: 99998;
        transform: translate(-50%, -50%);
      }
      .web-trail {
        position: fixed;
        width: 4px; height: 4px;
        background: rgba(226,54,54,0.5);
        border-radius: 50%;
        pointer-events: none;
        z-index: 99997;
        transform: translate(-50%,-50%);
      }
    `
    document.head.appendChild(style)

    const onMove = (e) => {
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.18 })
      spawnTrail(e.clientX, e.clientY)
    }

    const spawnTrail = (x, y) => {
      const trail = document.createElement('div')
      trail.className = 'web-trail'
      trail.style.left = x + 'px'
      trail.style.top  = y + 'px'
      document.body.appendChild(trail)
      gsap.to(trail, { opacity: 0, scale: 0.2, duration: 0.6, onComplete: () => trail.remove() })
    }

    const onClick = (e) => {
      gsap.to(ring, {
        scale: 2.5, opacity: 0, duration: 0.3, ease: 'power2.out',
        onComplete: () => gsap.set(ring, { scale: 1, opacity: 1 }),
      })
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2
        const web = document.createElement('div')
        web.style.cssText = `
          position:fixed; left:${e.clientX}px; top:${e.clientY}px;
          width:2px; height:0; background:rgba(226,54,54,0.8);
          transform-origin:top center; transform:rotate(${angle}rad);
          pointer-events:none; z-index:99997;
        `
        document.body.appendChild(web)
        gsap.to(web, { height: 60, opacity: 0, duration: 0.5, ease: 'power2.out', onComplete: () => web.remove() })
      }
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('click', onClick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click', onClick)
      ring.remove()
      style.remove()
    }
  }, [])
}
