import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SKILLS } from '../data/projects'
import SketchfabEmbed from './SketchfabEmbed'

gsap.registerPlugin(ScrollTrigger)

export default function Toolkit() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* heading split */
      const heading = sectionRef.current.querySelector('.toolkit-heading')
      if (heading) {
        heading.innerHTML = heading.textContent.split('').map(ch =>
          ch === ' ' ? ' ' : `<span class="char" style="display:inline-block;will-change:transform;">${ch}</span>`
        ).join('')
        gsap.fromTo(heading.querySelectorAll('.char'),
          { y: '110%', opacity: 0, rotateX: -40 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.9, ease: 'power4.out', stagger: 0.018,
            scrollTrigger: { trigger: heading, start: 'top 88%' }
          }
        )
      }

      /* tool cards */
      gsap.fromTo('.tool-card',
        { y: 60, opacity: 0 },
        { y: 0,  opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08,
          scrollTrigger: { trigger: '.toolkit-grid', start: 'top 85%' }
        }
      )

      gsap.fromTo('.toolkit-eyebrow', { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.toolkit-eyebrow', start: 'top 88%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="toolkit" ref={sectionRef} className="relative py-36 px-10 border-t border-[#0F172A]/[0.05] overflow-hidden">

      {/* 3D Model — Spidey Web Shooter positioned on left side */}
      <div className="absolute left-[-5%] top-[10%] w-[30vw] h-[50vh] z-[1] pointer-events-none hidden lg:block opacity-60">
        <SketchfabEmbed
          modelId="e30b34bb53bb4c7d800a6f9c8189d966"
          className="w-full h-full"
        />
      </div>

      {/* Header */}
      <div className="max-w-[1400px] mx-auto mb-16 relative z-[2]">
        <span className="toolkit-eyebrow block text-[10px] tracking-[0.55em] uppercase text-[#0EA5E9] mb-7 opacity-0">
          Skills
        </span>
        <h2 className="toolkit-heading font-serif text-[#0F172A] leading-[0.94] tracking-[-0.06em] overflow-hidden"
          style={{ fontSize: 'clamp(2.6rem,7vw,7rem)', perspective: '800px' }}>
          Toolkit
        </h2>
      </div>

      {/* Grid */}
      <div className="toolkit-grid max-w-[1400px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-[2]">
        {SKILLS.map(skill => (
          <div key={skill.id}
            className="tool-card relative overflow-hidden rounded-[24px] border border-[#0F172A]/[0.06] bg-[#FAFAFA] p-8 opacity-0
                       transition-all duration-500 hover:border-[#0EA5E9]/20 hover:-translate-y-1 group"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-[9px] tracking-[0.5em] uppercase text-[#0EA5E9]">{skill.label}</span>
              <div className="w-[32px] h-[32px] rounded-[8px] border border-[#0F172A]/[0.06] flex items-center justify-center text-[9px] tracking-[0.2em] text-[#0F172A]/20">
                {skill.num}
              </div>
            </div>
            <h3 className="font-serif text-[#0F172A] text-[1.4rem] tracking-[-0.02em] mb-5">{skill.title}</h3>
            <div className="flex flex-wrap gap-2">
              {skill.pills.map(p => (
                <span key={p} className="text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border border-[#0F172A]/[0.06] text-[#0F172A]/40 transition-colors duration-300 group-hover:border-[#0EA5E9]/20 group-hover:text-[#0EA5E9]/70">
                  {p}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}
