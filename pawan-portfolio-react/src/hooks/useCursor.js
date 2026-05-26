import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function useCursor() {
  const cursorRef = useRef(null)
  const ringRef   = useRef(null)
  const glowRef   = useRef(null)

  useEffect(() => {
    if ('ontouchstart' in window) return

    const cursor = cursorRef.current
    const ring   = ringRef.current
    const glow   = glowRef.current
    if (!cursor || !ring) return

    let mx = 0, my = 0, rx = 0, ry = 0

    const onMove = e => {
      mx = e.clientX
      my = e.clientY
      gsap.set(cursor, { left: mx, top: my })
      if (glow) gsap.set(glow, { left: mx, top: my })
    }

    const tick = () => {
      rx += (mx - rx) * 0.11
      ry += (my - ry) * 0.11
      gsap.set(ring, { left: rx, top: ry })
    }

    const onDown = () => document.body.classList.add('cursor-active')
    const onUp   = () => document.body.classList.remove('cursor-active')

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    gsap.ticker.add(tick)

    const hoverTargets = 'a, button, .project-card, .about-card, .tool-card, .timeline-item, .stat-item, .project-row'
    const addHover = e => {
      if (e.target.closest(hoverTargets)) document.body.classList.add('cursor-hover')
    }
    const removeHover = () => document.body.classList.remove('cursor-hover')
    document.addEventListener('mouseover', addHover)
    document.addEventListener('mouseout',  removeHover)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseover', addHover)
      document.removeEventListener('mouseout', removeHover)
      gsap.ticker.remove(tick)
    }
  }, [])

  return { cursorRef, ringRef, glowRef }
}
