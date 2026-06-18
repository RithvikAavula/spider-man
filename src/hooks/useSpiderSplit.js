import { useEffect } from 'react'
import { gsap } from 'gsap'

/**
 * Listens to the global spiderProgress event and drives the
 * .spider-split-left / .spider-split-right elements smoothly
 * apart as Spider-Man scrolls past each section.
 */
export function useSpiderSplit() {
  useEffect(() => {
    const onProgress = ({ detail: { scrollY } }) => {
      const sections = document.querySelectorAll('.spider-split')

      sections.forEach((split) => {
        const left = split.querySelector('.spider-split-left')
        const right = split.querySelector('.spider-split-right')
        if (!left && !right) return

        const rect = split.getBoundingClientRect()
        const vh = window.innerHeight

        // How far Spider-Man (center of viewport) has passed into this section
        // rect.top goes from vh (not yet) → 0 (center) → -rect.height (past)
        const sectionCenter = rect.top + rect.height / 2
        // normalised: -1 = above viewport, 0 = centred, 1 = below viewport
        const proximity = sectionCenter / vh  // 0 when spider is at section center

        // Create a bell curve: max split when spider is passing through center
        const raw = 1 - Math.abs(Math.min(Math.max(proximity, -1), 1))
        const splitAmount = raw * 60  // max 60px shift each side

        if (left)  gsap.to(left,  { x: -splitAmount, duration: 0.4, ease: 'power2.out' })
        if (right) gsap.to(right, { x:  splitAmount, duration: 0.4, ease: 'power2.out' })
      })
    }

    window.addEventListener('spiderProgress', onProgress, { passive: true })
    return () => window.removeEventListener('spiderProgress', onProgress)
  }, [])
}
