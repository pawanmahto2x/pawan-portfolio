import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Loader({ onDone }) {
  const loaderRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 })
    tl.fromTo('.loader-name', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      .fromTo('.loader-bar',  { scaleX: 0 },          { scaleX: 1, duration: 1.8, ease: 'power2.inOut', transformOrigin: 'left' }, '-=0.4')
      .fromTo('.loader-label',{ opacity: 0 },          { opacity: 1, duration: 0.5 }, '-=1.4')
      .to(loaderRef.current, {
        opacity: 0, duration: 0.7, ease: 'power2.in',
        onComplete: () => {
          if (loaderRef.current) loaderRef.current.style.display = 'none'
          if (onDone) onDone()
        }
      }, '+=0.1')
  }, [onDone])

  return (
    <div ref={loaderRef} className="fixed inset-0 z-[10000] bg-white flex flex-col items-center justify-center gap-7">
      <p className="loader-name font-serif text-[clamp(1.8rem,4vw,3rem)] tracking-[-0.05em] text-[#0F172A] opacity-0">
        Pawan Mahto
      </p>
      <div className="loader-bar-wrap w-44 h-px bg-[#0F172A]/5 overflow-hidden">
        <div className="loader-bar h-full bg-gradient-to-r from-[#0EA5E9] to-transparent w-full scale-x-0 origin-left" />
      </div>
      <p className="loader-label text-[9px] tracking-[0.55em] uppercase text-[#0F172A]/25 opacity-0">
        Loading
      </p>
    </div>
  )
}
