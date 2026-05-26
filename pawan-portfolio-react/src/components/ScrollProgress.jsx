import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      transformOrigin: 'left center',
      scrollTrigger: {
        trigger:  document.body,
        start:    'top top',
        end:      'bottom bottom',
        scrub:    0.3,
      },
    })
  }, [])

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 w-full h-[2px] z-[9997] pointer-events-none origin-left scale-x-0"
      style={{ background: 'linear-gradient(90deg, #0EA5E9, rgba(14,165,233,0.4))' }}
    />
  )
}
