import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TIMELINE } from '../data/projects'
import SketchfabEmbed from './SketchfabEmbed'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heading = sectionRef.current.querySelector('.exp-heading')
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

      gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        gsap.fromTo(item,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: i * 0.06,
            scrollTrigger: { trigger: item, start: 'top 88%' }
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="relative py-36 px-10 border-t border-[#0F172A]/[0.05] overflow-hidden">

      {/* 3D Model — Spidey Web Shooter positioned on right */}
      <div className="absolute right-[-5%] top-[15%] w-[32vw] h-[55vh] z-[1] pointer-events-none hidden lg:block opacity-55">
        <SketchfabEmbed
          modelId="e30b34bb53bb4c7d800a6f9c8189d966"
          className="w-full h-full"
        />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-[2]">

        <div className="mb-16">
          <span className="block text-[10px] tracking-[0.55em] uppercase text-[#0EA5E9] mb-7">Journey</span>
          <h2 className="exp-heading font-serif text-[#0F172A] leading-[0.94] tracking-[-0.065em] overflow-hidden"
            style={{ fontSize: 'clamp(2.4rem,5vw,5rem)', perspective: '800px' }}>
            How I got here.
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative pl-7">
          {/* line */}
          <div className="absolute left-0 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, #0EA5E9, rgba(14,165,233,0.08))' }} />

          {TIMELINE.map((item, i) => (
            <div key={i} className="timeline-item relative pl-11 pb-12 last:pb-0 opacity-0">
              {/* dot */}
              <div className="absolute left-[-5px] top-[5px] w-[11px] h-[11px] rounded-full border-[1.5px] border-[#0EA5E9] bg-white transition-colors duration-400 group-hover:bg-[#0EA5E9]" />
              <span className="block text-[9px] tracking-[0.5em] uppercase text-[#0EA5E9] mb-2">{item.year}</span>
              <h3 className="font-serif text-[#0F172A] tracking-[-0.03em] mb-1" style={{ fontSize: 'clamp(1.3rem,2.2vw,1.8rem)' }}>
                {item.role}
              </h3>
              <p className="text-[12px] text-[#0F172A]/36 mb-2">{item.org}</p>
              <p className="text-[13px] text-[#0F172A]/45 leading-[1.75] font-light max-w-[560px]">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
