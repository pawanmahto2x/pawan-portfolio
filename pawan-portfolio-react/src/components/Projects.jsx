import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROJECTS } from '../data/projects'
import { FiArrowUpRight } from 'react-icons/fi'
import Modal from './Modal'
import SketchfabEmbed from './SketchfabEmbed'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const sectionRef = useRef(null)
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* heading split */
      const heading = sectionRef.current.querySelector('.projects-heading')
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

      gsap.fromTo('.projects-eyebrow', { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: '.projects-eyebrow', start: 'top 88%' }
        }
      )

      /* project rows */
      gsap.utils.toArray('.project-row').forEach((row, i) => {
        gsap.fromTo(row,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: i * 0.08,
            scrollTrigger: { trigger: row, start: 'top 92%' }
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <>
      <section id="projects" ref={sectionRef} className="relative py-36 px-10 border-t border-[#0F172A]/[0.05] overflow-hidden">

        <div className="max-w-[1400px] mx-auto mb-16">
          <span className="projects-eyebrow block text-[10px] tracking-[0.55em] uppercase text-[#0EA5E9] mb-7 opacity-0">
            Work
          </span>
          <h2 className="projects-heading font-serif text-[#0F172A] leading-[0.94] tracking-[-0.065em] overflow-hidden"
            style={{ fontSize: 'clamp(2.6rem,7vw,7rem)', perspective: '800px' }}>
            Projects
          </h2>
        </div>

        {/* 3D Model — Spider-Gwen positioned on right side */}
        <div className="absolute right-0 top-[20%] w-[35vw] h-[50vh] z-[1] pointer-events-none hidden lg:block opacity-70">
          <SketchfabEmbed
            modelId="d6ef95f4cb5f4f05ab862baaeac3b2ef"
            className="w-full h-full"
          />
        </div>

        <div className="max-w-[1400px] mx-auto relative z-[2]">
          {PROJECTS.map((p, i) => (
            <div
              key={p.id}
              className="project-row group relative border-t border-[#0F172A]/[0.06] py-7 cursor-pointer opacity-0"
              onClick={() => setActiveProject(p)}
            >
              {/* hover bar */}
              <div className="absolute left-0 top-0 h-full w-0 bg-[#0EA5E9]/10 transition-all duration-500 group-hover:w-full" />

              <div className="relative z-[1] flex items-center justify-between gap-6">
                <div className="flex items-center gap-8">
                  <span className="text-[11px] tracking-[0.3em] text-[#0F172A]/25 font-mono w-8">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-[#0F172A] text-[clamp(1.4rem,3vw,2.2rem)] tracking-[-0.02em] transition-colors duration-300 group-hover:text-[#0EA5E9]">
                    {p.title}
                  </h3>
                </div>

                <div className="flex items-center gap-6">
                  <span className="hidden md:block text-[11px] tracking-[0.2em] uppercase text-[#0F172A]/35">
                    {p.category}
                  </span>
                  <div className="flex gap-1.5">
                    {p.tags.slice(0, 3).map(t => (
                      <span key={t} className="text-[8px] tracking-[0.2em] uppercase px-2.5 py-1 rounded-full border border-[#0F172A]/[0.08] text-[#0F172A]/35">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="w-8 h-8 rounded-full border border-[#0F172A]/[0.1] flex items-center justify-center text-[#0F172A]/30 transition-all duration-300 group-hover:border-[#0EA5E9]/40 group-hover:text-[#0EA5E9]">
                    <FiArrowUpRight size={14} />
                  </div>
                </div>
              </div>
            </div>
          ))}
          {/* Bottom border */}
          <div className="border-t border-[#0F172A]/[0.06]" />
        </div>

      </section>

      {activeProject && (
        <Modal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </>
  )
}
