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
              right: '-2%',           // slightly less offscreen = effectively more left
              top: '55%',             // moved DOWN
              transform: 'translateY(-50%)',
              width: '50vw',
              height: '92vh',
            }}
          >
            <div className="w-full h-full">
              <HeroScene mouseRef={mouseRef} />
            </div>

            {/* ── MINIMAL OVERLAYS ── */}

            {/* Top haze — breathing room, prevents navbar clipping */}
            <div
              className="absolute top-0 left-0 right-0 pointer-events-none z-[2]"
              style={{
                height: '12%',
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.2) 60%, transparent 100%)',
              }}
            />

            {/* Bottom fade — ONLY near the very bottom, hides neck below marquee */}
            <div
              className="absolute bottom-0 left-0 right-0 pointer-events-none z-[2]"
              style={{
                height: '14%',
                background: 'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.7) 25%, transparent 100%)',
              }}
            />

            {/* Right edge — model goes offscreen */}
            <div
              className="absolute top-0 bottom-0 right-0 pointer-events-none z-[2]"
              style={{
                width: '8%',
                background: 'linear-gradient(to left, rgba(255,255,255,0.25) 0%, transparent 100%)',
              }}
            />

            {/* Left edge — soft blend into text */}
            <div
              className="absolute top-0 bottom-0 left-0 pointer-events-none z-[2]"
              style={{
                width: '22%',
                background: 'linear-gradient(to right, rgba(255,255,255,0.85) 0%, transparent 100%)',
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

      {/* Soft blue radial glow behind model head */}
      <div className="absolute top-[18%] right-[12%] w-[36vw] h-[45vh] rounded-full pointer-events-none hidden lg:block z-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(186, 230, 253, 0.14) 0%, rgba(224, 242, 254, 0.03) 50%, transparent 75%)',
          filter: 'blur(50px)',
        }}
      />

      {/* ── TEXT CONTENT ── */}
      <div className="relative z-[3] min-h-svh flex items-center px-8 lg:px-20">
        <div className="max-w-[620px]">

          <p className="hero-eyebrow text-[10px] tracking-[0.65em] uppercase text-[#0EA5E9] mb-8 opacity-0 font-medium">
            Pawan Mahto — India
          </p>

          <h1 className="hero-title font-serif text-[#0F172A] tracking-[-0.055em] leading-[0.85] mb-10 opacity-0"
            style={{ fontSize: 'clamp(3.2rem, 9.5vw, 10.5rem)' }}
          >
            Full Stack<br />
            <span className="text-[#0F172A]/88">Developer</span>
          </h1>

          <p className="hero-subtitle text-[#0F172A]/45 text-[clamp(0.95rem,1.25vw,1.1rem)] font-light max-w-[440px] leading-[1.75] mb-10 opacity-0">
            Building web products that work well and look even better.
            Clean code, strong design sense, and attention to every detail.
          </p>

          <div className="hero-subtitle w-14 h-px bg-[#0EA5E9]/20 mb-10 opacity-0" />

          <div className="hero-scroll flex items-center gap-5 opacity-0">
            <div className="w-px h-12 bg-[#0F172A]/8 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-[#0EA5E9] to-transparent"
                style={{ animation: 'scrollDrip 2.2s ease-in-out infinite' }} />
            </div>
            <span className="text-[9px] tracking-[0.5em] uppercase text-[#0F172A]/22">Scroll to explore</span>
          </div>

        </div>
      </div>
    </section>
  )
}
