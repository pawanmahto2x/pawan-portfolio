const ITEMS = [
  'React & Node.js', 'UI Engineering', 'Full Stack Development',
  'REST APIs', 'Motion & Interaction', 'MongoDB · Express', 'Product Design',
]

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className="border-t border-b border-[#0F172A]/[0.06] py-[18px] overflow-hidden relative z-[5]">
      <div
        className="flex gap-14 items-center w-max"
        style={{ animation: 'marquee 22s linear infinite' }}
        onMouseEnter={e => e.currentTarget.style.animationPlayState = 'paused'}
        onMouseLeave={e => e.currentTarget.style.animationPlayState = 'running'}
      >
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-[18px] text-[10px] tracking-[0.42em] uppercase text-[#0F172A]/18 whitespace-nowrap">
            <span className="w-[3px] h-[3px] rounded-full bg-[#0EA5E9] flex-shrink-0" />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
