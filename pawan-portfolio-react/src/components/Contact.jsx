import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiMail, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi'
import SketchfabEmbed from './SketchfabEmbed'

gsap.registerPlugin(ScrollTrigger)

const BUTTONS = [
  { icon: <FiMail size={14}/>,      label:'Email',     href:'mailto:pawanmahto0206@gmail.com' },
  { icon: <FiGithub size={14}/>,    label:'GitHub',    href:'https://github.com/pawanmahto2x', target:'_blank' },
  { icon: <FiLinkedin size={14}/>,  label:'LinkedIn',  href:'https://linkedin.com',            target:'_blank' },
  { icon: <FiInstagram size={14}/>, label:'Instagram', href:'https://instagram.com/stopitpavan', target:'_blank' },
]

export default function Contact() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-heading',
        { scale: 0.88, opacity: 0, y: 60 },
        { scale: 1, opacity: 1, y: 0, duration: 1.4, ease: 'power4.out',
          scrollTrigger: { trigger: '.contact-heading', start: 'top 88%' }
        }
      )
      gsap.fromTo(['.contact-eyebrow','.contact-desc'],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.contact-eyebrow', start: 'top 88%' }
        }
      )
      gsap.fromTo('.contact-btn',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.07,
          scrollTrigger: { trigger: '.contact-btns', start: 'top 88%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative py-36 px-10 border-t border-[#0F172A]/[0.05] overflow-hidden text-center">

      {/* 3D Model — Spiderman positioned subtly on left */}
      <div className="absolute left-[-43%] bottom-[-12%] w-[80vw] h-[80vh] z-[1] pointer-events-none hidden lg:block opacity-50">
        <SketchfabEmbed
          modelId="af1354738611488cac84d52e4fc8177a"
          className="w-full h-full"
        />
      </div>

      <div className="max-w-[960px] mx-auto relative z-[2]">

        <span className="contact-eyebrow block text-[10px] tracking-[0.55em] uppercase text-[#0EA5E9] mb-5 opacity-0">
          Get in Touch
        </span>

        <h2 className="contact-heading font-serif text-[#0F172A] leading-[0.88] tracking-[-0.07em] my-6 opacity-0"
          style={{ fontSize: 'clamp(3.2rem,9vw,9rem)' }}>
          Let's work<br />together.
        </h2>

        <p className="contact-desc text-[#0F172A]/45 text-[15px] leading-[1.75] font-light max-w-[420px] mx-auto mb-14 opacity-0">
          Open to internships, freelance, and full-time roles.
          If you're building something worth working on — I'd like to hear about it.
        </p>

        {/* CTA buttons */}
        <div className="contact-btns flex flex-wrap justify-center gap-3">
          {BUTTONS.map(btn => (
            <a key={btn.label} href={btn.href} target={btn.target} rel="noopener noreferrer"
              className="contact-btn inline-flex items-center gap-2.5 text-[10px] tracking-[0.38em] uppercase px-6 py-3.5 rounded-full border border-[#0F172A]/[0.08] text-[#0F172A]/50 hover:border-[#0EA5E9]/30 hover:text-[#0EA5E9] transition-all duration-400 opacity-0"
            >
              {btn.icon} {btn.label}
            </a>
          ))}
        </div>

      </div>
    </section>
  )
}
