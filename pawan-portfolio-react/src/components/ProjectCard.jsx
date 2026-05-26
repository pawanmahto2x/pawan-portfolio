/* Reusable mockup UI per project */
function Mockup({ id }) {
  if (id === 0) return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between mb-3">
        <div className="space-y-1.5"><div className="h-2 w-24 rounded bg-[#B08D57]/25" /><div className="h-1.5 w-16 rounded bg-white/7" /></div>
        <div className="w-8 h-8 rounded-[9px] bg-[#B08D57]/12 border border-[#B08D57]/22 flex-shrink-0" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {['emerald','gold'].map(c => (
          <div key={c} className="rounded-[9px] border border-white/[0.04] bg-white/[0.02] p-3">
            <div className={`h-1.5 w-4/5 rounded mb-1 ${c==='emerald' ? 'bg-emerald-400/20':'bg-[#B08D57]/22'}`} />
            <div className="h-1.5 w-3/5 rounded bg-white/7 mb-2" />
            <div className="flex items-end gap-1 h-8">
              {[60,100,40,80,55].map((h,i) => (
                <div key={i} className={`flex-1 rounded ${c==='emerald'?'bg-emerald-400/35':'bg-[#B08D57]/30'}`} style={{height:`${h}%`}} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-[9px] border border-white/[0.04] overflow-hidden">
        {[['rgba(176,141,87,.2)','Active'],['rgba(16,185,129,.2)','Live'],['rgba(6,182,212,.2)','New']].map(([bg,lbl]) => (
          <div key={lbl} className="flex items-center justify-between px-2.5 py-2 border-b border-white/[0.03] last:border-b-0">
            <div className="flex items-center gap-2">
              <div className="w-[18px] h-[18px] rounded-full flex-shrink-0" style={{background:bg}} />
              <div className="h-1.5 w-16 rounded bg-white/7" />
            </div>
            <span className="text-[7px] tracking-[0.2em] uppercase px-2 py-0.5 rounded-full border border-emerald-400/30 text-emerald-400/70">{lbl}</span>
          </div>
        ))}
      </div>
    </div>
  )

  if (id === 1) return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div><div className="h-2 w-24 rounded bg-[#B08D57]/25 mb-1.5" /><div className="h-1.5 w-16 rounded bg-white/7" /></div>
        <span className="text-[7px] tracking-[0.2em] uppercase px-2 py-0.5 rounded-full border border-emerald-400/50 text-emerald-400/80">Live</span>
      </div>
      <div className="grid grid-cols-6 gap-1 mb-3">
        {Array.from({length:12},(_,i)=>{
          const occ=[1,4,7,10].includes(i)
          return <div key={i} className="h-6 rounded" style={{background:occ?'rgba(255,80,80,.15)':'rgba(16,185,129,.18)',border:`1px solid ${occ?'rgba(255,80,80,.24)':'rgba(16,185,129,.28)'}`}} />
        })}
      </div>
      <div className="flex gap-3">
        {[['rgba(16,185,129,.4)','Available'],['rgba(255,80,80,.3)','Occupied']].map(([bg,lbl])=>(
          <div key={lbl} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-sm" style={{background:bg}} />
            <span className="text-[8px] tracking-[0.28em] uppercase text-white/28">{lbl}</span>
          </div>
        ))}
      </div>
    </div>
  )

  if (id === 2) return (
    <div>
      <div className="h-2 w-28 rounded bg-[#B08D57]/25 mb-3" />
      <div className="space-y-2">
        {[['rgba(16,185,129','#10B981'],['rgba(176,141,87','#B08D57'],['rgba(6,182,212','#06B6D4']].map(([c,_],ri)=>(
          <div key={ri} className="flex items-center justify-between px-3 py-2.5 rounded-[8px]"
            style={{background:`${c},.065)`,border:`1px solid ${c},.14)`}}>
            <div className="h-1.5 w-20 rounded bg-white/7" />
            <div className="flex gap-1">
              {Array.from({length:5},(_,j)=>(
                <div key={j} className="w-3.5 h-3.5 rounded-[3px]" style={{background:`${c},${j<4?'.45)':'.1)' }`}} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 mb-2.5">
        {[['rgba(176,141,87','#B08D57'],['rgba(6,182,212','#06B6D4']].map(([c],i)=>(
          <div key={i} className="rounded-[8px] p-2.5" style={{background:`${c},.055)`,border:`1px solid ${c},.11)`}}>
            <div className="h-11 rounded-[6px] mb-2" style={{background:`${c},.09)`}} />
            <div className="h-1.5 w-4/5 rounded bg-white/7 mb-1" />
            <div className="h-1.5 w-2/5 rounded" style={{background:`${c},.22)`}} />
          </div>
        ))}
      </div>
      <div className="rounded-[8px] border border-white/[0.04] bg-white/[0.02] p-2.5 flex items-center justify-between">
        <div><div className="h-1.5 w-20 rounded bg-white/7 mb-1" /><div className="h-1.5 w-14 rounded bg-[#B08D57]/22" /></div>
        <div className="px-3 py-1.5 rounded-full bg-emerald-400/17 border border-emerald-400/26">
          <div className="h-1 w-9 rounded bg-emerald-400/46" />
        </div>
      </div>
    </div>
  )
}

export default function ProjectCard({ project, onClick }) {
  return (
    <div
      className="project-card group relative rounded-[32px] border border-white/[0.05] bg-white/[0.018] overflow-hidden cursor-pointer transition-[border-color] duration-500 hover:border-[#B08D57]/14"
      onClick={() => onClick(project)}
    >
      {/* hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(circle at center, rgba(176,141,87,0.045), transparent 70%)' }} />

      <div className="grid md:grid-cols-2 relative z-[1]">

        {/* Left — info */}
        <div className="p-[50px_54px] flex flex-col justify-between min-h-[510px] max-md:min-h-0 max-md:p-9">
          <div>
            <div className="flex items-center justify-between mb-7">
              <span className="text-[9px] tracking-[0.5em] uppercase text-[#B08D57]">{project.category}</span>
              <span className="text-[9px] tracking-[0.4em] text-white/18">{project.num}</span>
            </div>
            <h3 className="font-serif text-[#F4EFE3] leading-[0.9] tracking-[-0.05em] mb-5"
              style={{ fontSize: 'clamp(2.8rem,4.5vw,5rem)' }}>
              {project.title}
            </h3>
            <p className="text-[#ECE7DA]/50 text-[13.5px] leading-[1.85] font-light max-w-[400px]">
              {project.desc}
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              {project.tags.map(t => (
                <span key={t} className="text-[8px] tracking-[0.3em] uppercase px-3 py-1.5 rounded-full border border-white/[0.07] text-white/30">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 mt-8">
            <button
              onClick={e => { e.stopPropagation(); onClick(project) }}
              className="inline-flex items-center gap-2.5 text-[10px] tracking-[0.38em] uppercase px-6 py-3.5 rounded-full border border-white/[0.08] text-white/60 hover:border-[#B08D57]/30 hover:text-white transition-all duration-400"
            >
              View Details <span className="text-sm">→</span>
            </button>
            <button className="inline-flex items-center gap-2.5 text-[10px] tracking-[0.38em] uppercase px-6 py-3.5 rounded-full border border-white/[0.08] text-white/60 hover:border-[#B08D57]/30 hover:text-white transition-all duration-400">
              Live Demo
            </button>
          </div>
        </div>

        {/* Right — mockup */}
        <div className="border-l max-md:border-l-0 max-md:border-t border-white/[0.04] bg-[#080C09] p-8 flex items-center justify-center relative overflow-hidden">
          <div className="absolute top-[10%] right-[10%] w-72 h-72 rounded-full pointer-events-none"
            style={{ background: 'rgba(16,185,129,0.045)', filter: 'blur(90px)' }} />
          <div className="w-full max-w-[460px] rounded-2xl border border-white/[0.07] bg-[#0A0E0B] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.5)] transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.012]">
            {/* Browser bar */}
            <div className="h-[38px] border-b border-white/[0.05] bg-black/25 flex items-center px-3.5 gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-400/55" />
              <div className="w-2 h-2 rounded-full bg-yellow-400/55" />
              <div className="w-2 h-2 rounded-full bg-green-400/55" />
              <div className="ml-2 flex-1 h-[18px] rounded bg-white/[0.04]" />
            </div>
            <div className="p-3.5">
              <Mockup id={project.id} />
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
