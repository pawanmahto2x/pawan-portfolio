import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { gsap } from 'gsap'

const HeroScene = lazy(() => import('./HeroScene'))

export default function Hero() {
  const mouseRef = useRef({ x: 0 })
  const [show3D, setShow3D] = useState(false)

  useEffect(() => {
    const check = async () => {
      try {
        const r = await fetch('/models/symbiote.glb', { method: 'HEAD' })
        if (!r.ok) return
        await Promise.all([import('@react-three/fiber'), import('@react-three/drei'), import('three')])
        if (window.innerWidth >= 1024) setShow3D(true)
      } catch (err) {
        console.warn('3D not available:', err)
      }
    }
    const timer = setTimeout(check, 600)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 })
    tl.fromTo('.hero-eyebrow', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' })
      .fromTo('.hero-title', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: 'power4.out' }, '-=0.5')
      .fromTo('.hero-subtitle', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, '-=0.7')
      .fromTo('.hero-scroll', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.3')
  }, [])

  return (
    <section id="hero" className="relative min-h-svh w-full overflow-hidden bg-white">

      {/* ── 3D CANVAS CONTAINER ── */}
      {show3D && (
        <Suspense fallback={null}>
          <div
            className="absolute hidden lg:block z-[1]"
            style={{
              right: '-6%',
              top: '72px',      /* start below fixed navbar so model never crosses it */
              bottom: 0,
              width: '62vw',
            }}
          >
            <div className="w-full h-full">
              <HeroScene mouseRef={mouseRef} />
            </div>

            {/* ── EDGE OVERLAYS ── */}

            {/* Top haze — prevents hard clip at navbar */}
            <div
              className="absolute top-0 left-0 right-0 pointer-events-none z-[2]"
              style={{
                height: '10%',
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.3) 55%, transparent 100%)',
              }}
            />

            {/* Bottom fade — soft into marquee */}
            <div
              className="absolute bottom-0 left-0 right-0 pointer-events-none z-[2]"
              style={{
                height: '18%',
                background: 'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.6) 40%, transparent 100%)',
              }}
            />

            {/* Left edge — blends model into text area */}
            <div
              className="absolute top-0 bottom-0 left-0 pointer-events-none z-[2]"
              style={{
                width: '28%',
                background: 'linear-gradient(to right, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.4) 55%, transparent 100%)',
              }}
            />
          </div>
        </Suspense>
      )}

      {/* ── BACKGROUND LAYER ── */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.04]"
        style={{
          background: 'linear-gradient(rgba(15,23,42,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.03) 1px, transparent 1px)',
          backgroundSize: '180px 180px'
        }}
      />

      {/* ── BLUE ATMOSPHERIC GLOW ── behind model (right side), matching reference */}
      {/* Glow 1: wide soft haze centred behind the model */}
      <div className="absolute pointer-events-none hidden lg:block z-0"
        style={{
          top: '5%',
          right: '-4%',
          width: '52vw',
          height: '90vh',
          background: 'radial-gradient(ellipse at 40% 45%, rgba(96,165,250,0.24) 0%, rgba(147,210,255,0.14) 28%, rgba(186,230,253,0.05) 58%, transparent 78%)',
          filter: 'blur(38px)',
        }}
      />
      {/* Glow 2: brighter bloom at the left edge of the model (where it meets text) */}
      <div className="absolute pointer-events-none hidden lg:block z-0"
        style={{
          top: '18%',
          right: '20%',
          width: '28vw',
          height: '58vh',
          background: 'radial-gradient(ellipse at 20% 48%, rgba(56,189,248,0.22) 0%, rgba(147,210,255,0.10) 42%, transparent 68%)',
          filter: 'blur(26px)',
        }}
      />

      {/* ── TEXT CONTENT ── */}
      <div className="relative z-[3] min-h-svh flex items-center px-8 lg:px-16 pt-16 lg:pt-24">
        <div className="max-w-[700px]">

         <p className="hero-eyebrow text-[10px] tracking-[0.65em] uppercase text-[#0EA5E9] mb-8 opacity-0 font-medium">
  Full Stack Developer — India
</p>

<h1
  className="hero-title font-serif text-[#0F172A] tracking-[-0.055em] leading-[0.88] mb-8 opacity-0"
  style={{ fontSize: 'clamp(3.2rem, 8.8vw, 9rem)' }}
>
  Building Digital
  <br />
  <span className="text-[#0F172A]/88">Experiences</span>
</h1>

<p className="hero-subtitle text-[#0F172A]/48 text-[clamp(1rem,1.25vw,1.15rem)] font-light max-w-[430px] leading-[1.8] mb-10 opacity-0">
  Crafting fast, scalable and visually refined 
  web experiences that blend engineering with design.
</p>

        <div className="hero-scroll opacity-0 mt-14">

  <div className="flex items-center gap-3">
    <div className="w-px h-16 bg-[#0F172A]/8 overflow-hidden relative">
      <div
        className="absolute top-0 left-0 w-full h-10 bg-gradient-to-b from-[#0EA5E9] to-transparent"
        style={{ animation: 'scrollDrip 2.2s ease-in-out infinite' }}
      />
    </div>

    <div>
      <span className="text-[9px] tracking-[0.5em] uppercase text-[#0F172A]/28">
        Scroll to explore
      </span>

      {/* Blue Line */}
      <div className="w-16 h-px bg-[#0EA5E9]/30 mt-3" />
    </div>
  </div>

</div>
        </div>
      </div>
    </section>
  )
}
