import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function fadeInUp(element, delay = 0, duration = 1) {
  return gsap.fromTo(element,
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration, delay, ease: 'power3.out' }
  )
}

export function scrollFadeIn(element, trigger, start = 'top 80%') {
  return gsap.fromTo(element,
    { opacity: 0, y: 80 },
    {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger, start, toggleActions: 'play none none none' }
    }
  )
}

export function staggerChildren(parent, selector, trigger) {
  const children = parent.querySelectorAll(selector)
  return gsap.fromTo(children,
    { opacity: 0, y: 60 },
    {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: parent, start: 'top 75%', toggleActions: 'play none none none' }
    }
  )
}

export function parallaxElement(element, speed = 0.5) {
  return gsap.to(element, {
    yPercent: speed * 100,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  })
}
