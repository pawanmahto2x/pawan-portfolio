import { useRef, useEffect } from 'react'

export default function SketchfabEmbed({ modelId, className = '', style = {} }) {
  const iframeRef = useRef(null)

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return
    // Ensure pointer events don't block scrolling
    iframe.style.pointerEvents = 'none'
  }, [])

  const embedUrl = `https://sketchfab.com/models/${modelId}/embed?autostart=1&internal=1&tracking=0&ui_ar=0&ui_infos=0&ui_snapshots=1&ui_stop=0&ui_theatre=1&ui_watermark=0`

  return (
    <iframe
      ref={iframeRef}
      title="Sketchfab 3D Model"
      className={`pointer-events-none border-0 ${className}`}
      style={{ ...style }}
      src={embedUrl}
      allow="autoplay; fullscreen"
      loading="lazy"
    />
  )
}
