import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiGithub, FiLinkedin, FiInstagram, FiMail } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const SOCIALS = [
  { icon: <FiGithub size={13}/>,    href:'https://github.com/pawanmahto2x',    title:'GitHub' },
  { icon: <FiLinkedin size={13}/>,  href:'https://linkedin.com',               title:'LinkedIn' },
  { icon: <FiInstagram size={13}/>, href:'https://instagram.com/stopitpavan',  title:'Instagram' },
  { icon: <FiMail size={13}/>,      href:'mailto:pawanmahto0206@gmail.com',    title:'Email' },
]

export default function Footer() {
  useEffect(() => {
    gsap.fromTo('.footer-inner',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: 'footer', start: 'top 90%' }
      }
    )
  }, [])

  return (
    <footer className="relative border-t border-[#0F172A]/[0.05] py-11 px-10 overflow-hidden">
      <div className="absolute left-[32%] top-[-50%] w-72 h-72 rounded-full pointer-events-none"
        style={{ background:'rgba(14,165,233,0.035)', filter:'blur(90px)' }} />

      <div className="footer-inner max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-6 relative z-[1] opacity-0">

        <div>
          <p className="font-serif text-[#0F172A] text-[1.7rem] tracking-[-0.04em]">Pawan Mahto</p>
          <p className="text-[11px] text-[#0F172A]/35 mt-1">Full Stack Developer</p>
        </div>

        <p className="text-[9px] tracking-[0.42em] uppercase text-[#0F172A]/18">
          Designed &amp; built by Pawan Mahto
        </p>

        <div className="flex items-center gap-3.5">
          {SOCIALS.map(s => (
            <a key={s.title} href={s.href} target="_blank" rel="noopener noreferrer" title={s.title}
              className="w-[36px] h-[36px] rounded-full border border-[#0F172A]/[0.065] flex items-center justify-center text-[#0F172A]/32 hover:border-[#0EA5E9]/30 hover:text-[#0EA5E9] hover:bg-[#0EA5E9]/[0.04] transition-all duration-400"
            >
              {s.icon}
            </a>
          ))}
        </div>

      </div>
    </footer>
  )
}
