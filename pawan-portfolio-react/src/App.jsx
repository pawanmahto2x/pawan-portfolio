import { useState } from 'react'
import useLenis from './hooks/useLenis'

import Loader          from './components/Loader'
import Cursor          from './components/Cursor'
import WebGLBackground from './components/WebGLBackground'
import ScrollProgress  from './components/ScrollProgress'
import Navbar          from './components/Navbar'
import Hero            from './components/Hero'
import Marquee         from './components/Marquee'
import About           from './components/About'
import Projects        from './components/Projects'
import Toolkit         from './components/Toolkit'
import Experience      from './components/Experience'
import Contact         from './components/Contact'
import Footer          from './components/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  /* Lenis smooth scroll — starts after loader */
  useLenis()

  return (
    <>
      {/* ── Loader ── */}
      {!loaded && <Loader onDone={() => setLoaded(true)} />}

      {/* ── Fixed overlays ── */}
      <Cursor />
      <WebGLBackground />
      <ScrollProgress />

      {/* ── Grain ── */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.022]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px',
          animation: 'grain 0.4s steps(1) infinite',
        }}
      />

      {/* ── Atmosphere orbs (light theme sky blue tint) ── */}
      <div className="atm-orb fixed rounded-full pointer-events-none z-0"
        id="atm1"
        style={{ width:700, height:700, background:'rgba(14,165,233,0.04)', filter:'blur(120px)', top:'-20%', left:'-15%' }}
      />
      <div className="atm-orb fixed rounded-full pointer-events-none z-0"
        id="atm2"
        style={{ width:600, height:600, background:'rgba(14,165,233,0.035)', filter:'blur(120px)', bottom:'-20%', right:'-10%' }}
      />

      {/* ── Page ── */}
      <div className="relative z-[2]">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Projects />
          <Toolkit />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* ── Cursor styles ── */}
      <style>{`
        #cursor {
          position:fixed; top:0; left:0; z-index:9999;
          width:10px; height:10px; border-radius:50%;
          background:rgba(15,23,42,0.92);
          pointer-events:none; mix-blend-mode:difference;
          transform:translate(-50%,-50%);
          transition: width .3s, height .3s, opacity .3s;
          will-change: left,top;
        }
        #cursor-ring {
          position:fixed; top:0; left:0; z-index:9998;
          width:34px; height:34px; border-radius:50%;
          border:1px solid rgba(15,23,42,0.18);
          pointer-events:none; transform:translate(-50%,-50%);
          transition: width .4s cubic-bezier(0.16,1,0.3,1),
                      height .4s cubic-bezier(0.16,1,0.3,1),
                      border-color .3s;
          will-change:left,top;
        }
        #mouse-glow {
          position:fixed; top:0; left:0; z-index:1;
          width:560px; height:560px; border-radius:50%;
          background:radial-gradient(circle,rgba(14,165,233,0.055) 0%,transparent 70%);
          pointer-events:none; transform:translate(-50%,-50%);
          will-change:left,top;
        }
        body.cursor-hover #cursor  { width:7px; height:7px; opacity:.5; }
        body.cursor-hover #cursor-ring { width:58px; height:58px; border-color:rgba(14,165,233,0.45); }
        body.cursor-active #cursor { width:5px; height:5px; }
        body.cursor-active #cursor-ring { width:26px; height:26px; }
      `}</style>
    </>
  )
}
