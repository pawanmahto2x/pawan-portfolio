import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { FiX, FiGithub } from 'react-icons/fi'

export default function Modal({ project, onClose }) {
  const overlayRef = useRef(null)
  const boxRef     = useRef(null)

  /* open animation */
  useEffect(() => {
    if (window._lenis) window._lenis.stop()
    document.body.style.overflow = 'hidden'

    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' })
    gsap.fromTo(boxRef.current, { scale: 0.92, y: 40 }, { scale: 1, y: 0, duration: 0.6, ease: 'power4.out' })

    const onKey = e => { if (e.key === 'Escape') handleClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleClose = () => {
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.35, ease: 'power2.in', onComplete: onClose })
    gsap.to(boxRef.current,     { scale: 0.94, y: 20, duration: 0.3, ease: 'power2.in' })
    if (window._lenis) window._lenis.start()
    document.body.style.overflow = 'auto'
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[500] flex items-center justify-center p-5"
      style={{ background: 'rgba(15,23,42,0.72)', backdropFilter: 'blur(28px)' }}
      onClick={e => { if (e.target === overlayRef.current) handleClose() }}
    >
      <div
        ref={boxRef}
        className="w-full max-w-[1180px] max-h-[92vh] rounded-[32px] border border-[#0F172A]/[0.07] bg-white overflow-hidden overflow-y-auto relative shadow-2xl"
      >
        {/* Close */}
        <button
          onClick={handleClose}
          className="sticky top-5 float-right mr-5 mt-5 w-11 h-11 rounded-full border border-[#0F172A]/[0.09] bg-[#FAFAFA] flex items-center justify-center text-[#0F172A]/55 hover:border-[#0EA5E9]/30 hover:text-[#0EA5E9] transition-all duration-300 z-10"
        >
          <FiX size={14} />
        </button>

        <div className="grid lg:grid-cols-2">

          {/* Left */}
          <div className="p-[48px_52px] relative max-md:p-8">
            <div className="absolute inset-0 pointer-events-none rounded-l-[32px]"
              style={{ background: 'radial-gradient(circle at top left, rgba(14,165,233,0.07), transparent 50%)' }} />

            <span className="block text-[9px] tracking-[0.5em] uppercase text-[#0EA5E9] mb-5">{project.category}</span>
            <h2 className="font-serif text-[#0F172A] leading-[0.9] tracking-[-0.06em] mb-6"
              style={{ fontSize: 'clamp(2.6rem,4.5vw,4.5rem)' }}>
              {project.title}
            </h2>
            <p className="text-[#0F172A]/55 text-[13.5px] leading-[1.85] font-light mb-8">{project.longDesc}</p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-2.5 mb-8 max-sm:grid-cols-1">
              {project.features.map(f => (
                <div key={f} className="flex items-center gap-3 rounded-[12px] border border-[#0F172A]/[0.05] bg-[#FAFAFA] px-4 py-3.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] flex-shrink-0" />
                  <span className="text-[11.5px] text-[#0F172A]/55">{f}</span>
                </div>
              ))}
            </div>

            {/* Stack */}
            <span className="block text-[9px] tracking-[0.5em] uppercase text-[#0EA5E9] mb-4">Stack</span>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.stack.map(s => (
                <span key={s} className="text-[8px] tracking-[0.3em] uppercase px-4 py-2 rounded-full border border-[#0F172A]/[0.07] text-[#0F172A]/40">
                  {s}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-2.5">
              <button className="inline-flex items-center gap-2.5 text-[10px] tracking-[0.38em] uppercase px-6 py-3.5 rounded-full border border-[#0F172A]/[0.08] text-[#0F172A]/60 hover:border-[#0EA5E9]/30 hover:text-[#0EA5E9] transition-all duration-400">
                Live Demo <span className="text-sm">→</span>
              </button>
              <button className="inline-flex items-center gap-2.5 text-[10px] tracking-[0.38em] uppercase px-6 py-3.5 rounded-full border border-[#0F172A]/[0.08] text-[#0F172A]/60 hover:border-[#0EA5E9]/30 hover:text-[#0EA5E9] transition-all duration-400">
                <FiGithub size={13} /> Source Code
              </button>
            </div>
          </div>

          {/* Right — large mockup */}
          <div className="border-l max-lg:border-l-0 max-lg:border-t border-[#0F172A]/[0.04] bg-[#FAFAFA] p-10 flex items-center justify-center relative overflow-hidden max-md:p-7">
            <div className="absolute top-[8%] right-[8%] w-72 h-72 rounded-full pointer-events-none"
              style={{ background: 'rgba(14,165,233,0.045)', filter: 'blur(90px)' }} />
            <div className="w-full max-w-[480px] rounded-2xl border border-[#0F172A]/[0.07] bg-white overflow-hidden shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="h-[38px] border-b border-[#0F172A]/[0.05] bg-[#F3F4F6] flex items-center px-3.5 gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-400/55" />
                <div className="w-2 h-2 rounded-full bg-yellow-400/55" />
                <div className="w-2 h-2 rounded-full bg-green-400/55" />
                <div className="ml-2 flex-1 h-[18px] rounded bg-[#0F172A]/[0.04]" />
              </div>
              <div className="p-5">
                <ModalViz id={project.id} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

/* Larger viz for modal */
function ModalViz({ id }) {
  if (id === 0) return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <div className="space-y-2"><div className="h-2 w-32 rounded bg-[#0EA5E9]/25" /><div className="h-1.5 w-20 rounded bg-[#0F172A]/[0.07]" /></div>
        <div className="w-9 h-9 rounded-[10px] bg-[#0EA5E9]/12 border border-[#0EA5E9]/22" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {['bg-[#0EA5E9]/22','bg-[#0F172A]/[0.07]','bg-cyan-400/20'].map((c,i)=>(
          <div key={i} className="rounded-[9px] border border-[#0F172A]/[0.04] bg-[#FAFAFA] p-3">
            <div className={`h-2 w-3/4 rounded mb-1.5 ${c}`} /><div className="h-1.5 w-1/2 rounded bg-[#0F172A]/[0.07]" />
          </div>
        ))}
      </div>
      <div className="rounded-[9px] border border-[#0F172A]/[0.04] bg-[#FAFAFA] p-3.5">
        <div className="h-2 w-28 rounded bg-[#0EA5E9]/25 mb-3" />
        <div className="flex items-end gap-1.5 h-14">
          {[52,88,42,72,100,60,80].map((h,i)=>(
            <div key={i} className="flex-1 rounded bg-[#0EA5E9]/35" style={{height:`${h}%`}} />
          ))}
        </div>
      </div>
      <div className="rounded-[9px] border border-[#0F172A]/[0.04] overflow-hidden">
        {[['rgba(14,165,233,.2)','Active'],['rgba(16,185,129,.2)','Live'],['rgba(6,182,212,.2)','New']].map(([bg,lbl])=>(
          <div key={lbl} className="flex items-center justify-between px-2.5 py-2.5 border-b border-[#0F172A]/[0.03] last:border-b-0">
            <div className="flex items-center gap-2"><div className="w-5 h-5 rounded-full" style={{background:bg}} /><div className="h-1.5 w-20 rounded bg-[#0F172A]/[0.07]" /></div>
            <span className="text-[7px] tracking-[0.2em] uppercase px-2 py-1 rounded-full border border-emerald-400/30 text-emerald-500/70">{lbl}</span>
          </div>
        ))}
      </div>
    </div>
  )
  if (id === 1) return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div><div className="h-2 w-28 rounded bg-[#0EA5E9]/25 mb-2" /><div className="h-1.5 w-18 rounded bg-[#0F172A]/[0.07]" /></div>
        <span className="text-[7px] tracking-[0.2em] uppercase px-2 py-1 rounded-full border border-emerald-400/50 text-emerald-500/80">Live</span>
      </div>
      <div className="grid grid-cols-8 gap-1 mb-4">
        {Array.from({length:24},(_,i)=>{const o=[1,4,7,10,15,18,21].includes(i);return(
          <div key={i} className="h-7 rounded-[4px]" style={{background:o?'rgba(255,80,80,.12)':'rgba(14,165,233,.12)',border:`1px solid ${o?'rgba(255,80,80,.22)':'rgba(14,165,233,.22)'}`}} />
        )})}
      </div>
      <div className="flex gap-5 mb-4">
        {[['rgba(14,165,233,.4)','Available'],['rgba(255,80,80,.3)','Occupied']].map(([bg,lbl])=>(
          <div key={lbl} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-sm" style={{background:bg}} />
            <span className="text-[8px] tracking-[0.28em] uppercase text-[#0F172A]/28">{lbl}</span>
          </div>
        ))}
      </div>
      <div className="rounded-[9px] border border-[#0F172A]/[0.04] bg-[#FAFAFA] p-3 flex items-center justify-between">
        <div className="h-1.5 w-24 rounded bg-[#0F172A]/[0.07]" /><div className="h-1.5 w-14 rounded bg-[#0EA5E9]/22" />
      </div>
    </div>
  )
  if (id === 2) return (
    <div>
      <div className="h-2 w-32 rounded bg-[#0EA5E9]/25 mb-1.5" /><div className="h-1.5 w-20 rounded bg-[#0F172A]/[0.07] mb-5" />
      <div className="space-y-2">
        {[['rgba(14,165,233','#0EA5E9'],['rgba(16,185,129','#10B981'],['rgba(6,182,212','#06B6D4'],['rgba(14,165,233','#0EA5E9']].map(([c],ri)=>(
          <div key={ri} className="flex items-center justify-between px-3.5 py-3 rounded-[9px]"
            style={{background:`${c},.065)`,border:`1px solid ${c},.14)`}}>
            <div className="h-1.5 w-24 rounded bg-[#0F172A]/[0.07]" />
            <div className="flex gap-1">
              {Array.from({length:7},(_,j)=><div key={j} className="w-3.5 h-3.5 rounded-[3px]" style={{background:`${c},${j<5?'.45)':'.08)' }`}} />)}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 px-3.5 py-2.5 rounded-[9px] flex items-center justify-between" style={{border:'1px solid rgba(14,165,233,.14)',background:'rgba(14,165,233,.05)'}}>
        <div className="h-1.5 w-20 rounded bg-[#0F172A]/[0.07]" />
        <span className="text-[8px] tracking-[0.28em] uppercase" style={{color:'rgba(14,165,233,.6)'}}>Streak</span>
      </div>
    </div>
  )
  return (
    <div>
      <div className="grid grid-cols-2 gap-2 mb-3">
        {[['rgba(14,165,233',''],['rgba(6,182,212',''],['rgba(16,185,129',''],['rgba(14,165,233','']].map(([c],i)=>(
          <div key={i} className="rounded-[9px] p-3" style={{background:`${c},.055)`,border:`1px solid ${c},.11)`}}>
            <div className="h-12 rounded-[6px] mb-2" style={{background:`${c},.09)`}} />
            <div className="h-1.5 w-4/5 rounded bg-[#0F172A]/[0.07] mb-1" />
            <div className="h-1.5 w-2/5 rounded" style={{background:`${c},.22)`}} />
          </div>
        ))}
      </div>
      <div className="rounded-[9px] border border-[#0F172A]/[0.04] bg-[#FAFAFA] p-3 flex items-center justify-between">
        <div><div className="h-1.5 w-24 rounded bg-[#0F172A]/[0.07] mb-1.5" /><div className="h-1.5 w-16 rounded bg-[#0EA5E9]/22" /></div>
        <div className="px-4 py-1.5 rounded-full bg-emerald-400/17 border border-emerald-400/26">
          <div className="h-1 w-9 rounded bg-emerald-400/46" />
        </div>
      </div>
    </div>
  )
}
