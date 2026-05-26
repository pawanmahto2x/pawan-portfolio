import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const POINTS = [
  {
    label: '01',
    title: 'Full Stack Developer',
    text: 'I build web products that work well and look even better. React on the frontend, Node.js on the backend, and the layer in between.'
  },
  {
    label: '02',
    title: 'Design-Driven',
    text: 'I care about layout, spacing, and visual hierarchy. What makes an interface feel premium is in the details most skip.'
  },
  {
    label: '03',
    title: 'Always Learning',
    text: 'Motion design, visual systems, and things just beyond my current comfort zone. That is where the best work happens.'
  }
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* heading split */
      const heading = sectionRef.current.querySelector('.about-heading')
      if (heading) {
        const chars = heading.textContent.split('').map(ch =>
          ch === ' ' ? ' ' : `<span class="char" style="display:inline-block;will-change:transform;">${ch}</span>`
        ).join('')
        heading.innerHTML = chars
        gsap.fromTo(heading.querySelectorAll('.char'),
          { y: '110%', opacity: 0, rotateX: -40 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.9, ease: 'power4.out', stagger: 0.018,
            scrollTrigger: { trigger: heading, start: 'top 88%' }
          }
        )
      }

      /* eyebrow */
      gsap.fromTo('.about-eyebrow', { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.about-eyebrow', start: 'top 88%' } }
      )

      /* points stagger */
      gsap.fromTo('.about-point', { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: { trigger: '.about-points', start: 'top 85%' }
        }
      )

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-36 px-10 border-t border-[#0F172A]/[0.05] overflow-hidden">

      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <span className="about-eyebrow block text-[10px] tracking-[0.55em] uppercase text-[#0EA5E9] mb-7 opacity-0">
          About
        </span>
        <h2 className="about-heading font-serif text-[#0F172A] leading-[0.94] tracking-[-0.06em] mb-20 overflow-hidden"
          style={{ fontSize: 'clamp(2.8rem,6vw,6rem)', perspective: '800px' }}>
          Who I am.
        </h2>

        {/* Points */}
        <div className="about-points grid md:grid-cols-3 gap-12">
          {POINTS.map((point) => (
            <div key={point.label} className="about-point opacity-0">
              <span className="block text-[10px] tracking-[0.5em] uppercase text-[#0EA5E9] mb-4">{point.label}</span>
              <h3 className="font-serif text-[#0F172A] text-[1.5rem] tracking-[-0.02em] mb-3">
                {point.title}
              </h3>
              <p className="text-[#0F172A]/50 text-[14px] leading-[1.75] font-light">
                {point.text}
              </p>
            </div>
          ))}
        </div>

      </div>

    </section>
  )
}
