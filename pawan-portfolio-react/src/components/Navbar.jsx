import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiMenu, FiX } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const LINKS = [
  { label: 'About',   href: '#about' },
  { label: 'Work',    href: '#projects' },
  { label: 'Skills',  href: '#toolkit' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [activeId,  setActiveId]  = useState('')
  const navRef = useRef(null)

  /* scroll compact + active link */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 55)
      const ids = ['about','projects','toolkit','experience','contact']
      let cur = ''
      ids.forEach(id => {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 220) cur = id
      })
      setActiveId(cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* entrance animation */
  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -40, opacity: 0 },
      { y: 0,   opacity: 1, duration: 1, ease: 'power3.out', delay: 2.8 }
    )
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    document.body.style.overflow = 'auto'
  }
  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.style.overflow = next ? 'hidden' : 'auto'
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-[100] opacity-0 transition-[padding] duration-500 ${scrolled ? 'pt-3 px-8' : 'pt-5 px-8'}`}
      >
        <div className={`max-w-[1400px] mx-auto rounded-full border border-[#0F172A]/[0.06] backdrop-blur-2xl flex items-center justify-between transition-all duration-500
          ${scrolled ? 'px-7 py-3 bg-white/85' : 'px-9 py-[18px] bg-white/55'}`}
        >
          <span className="text-[10px] tracking-[0.46em] uppercase text-[#0F172A]">
            Pawan Mahto
          </span>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {LINKS.map(l => (
              <a
                key={l.href}
                href={l.href}
                className={`text-[10px] tracking-[0.36em] uppercase relative transition-colors duration-300 group
                  ${activeId === l.href.slice(1) ? 'text-[#0F172A]' : 'text-[#0F172A]/35 hover:text-[#0F172A]'}`}
              >
                {l.label}
                <span className={`absolute -bottom-0.5 left-0 h-px bg-[#0EA5E9] transition-all duration-500
                  ${activeId === l.href.slice(1) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </a>
            ))}
          </div>

          {/* Hamburger */}
          <button onClick={toggleMenu} className="md:hidden text-xl text-[#0F172A]/60">
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-[90] bg-white/97 backdrop-blur-3xl flex flex-col items-center justify-center gap-9
        transition-all duration-500 ${menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      >
        {[...LINKS, { label: 'Journey', href: '#experience' }].map(l => (
          <a
            key={l.href}
            href={l.href}
            onClick={closeMenu}
            className="font-serif text-[clamp(2.2rem,8vw,3.2rem)] text-[#0F172A]/70 hover:text-[#0EA5E9] transition-colors duration-300"
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  )
}
