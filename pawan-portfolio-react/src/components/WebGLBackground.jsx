import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function WebGLBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    /* skip on mobile / low-end */
    if (window.innerWidth < 768) return

    const scene    = new THREE.Scene()
    const camera   = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 4

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setClearColor(0x000000, 0)

    /* ── GLSL shaders ── */
    const vertShader = `
      attribute float aSize;
      attribute float aOpacity;
      varying float vOpacity;
      void main() {
        vOpacity = aOpacity;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * (300.0 / -mvPos.z);
        gl_Position = projectionMatrix * mvPos;
      }
    `
    const fragShader = `
      varying float vOpacity;
      uniform vec3 uColor;
      void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        float strength = 1.0 - smoothstep(0.0, 0.5, d);
        strength = pow(strength, 2.5);
        gl_FragColor = vec4(uColor, strength * vOpacity);
      }
    `

    function makeLayer(count, color, sizeRange, opacityRange) {
      const pos  = new Float32Array(count * 3)
      const sz   = new Float32Array(count)
      const op   = new Float32Array(count)
      const vels = []
      for (let i = 0; i < count; i++) {
        pos[i*3]   = (Math.random()-0.5)*10
        pos[i*3+1] = (Math.random()-0.5)*7
        pos[i*3+2] = (Math.random()-0.5)*3
        sz[i]  = sizeRange[0]  + Math.random()*(sizeRange[1]-sizeRange[0])
        op[i]  = opacityRange[0] + Math.random()*(opacityRange[1]-opacityRange[0])
        vels.push({ x:(Math.random()-0.5)*0.0008, y:(Math.random()-0.5)*0.0006 })
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(pos,3))
      geo.setAttribute('aSize',    new THREE.BufferAttribute(sz,1))
      geo.setAttribute('aOpacity', new THREE.BufferAttribute(op,1))
      const mat = new THREE.ShaderMaterial({
        vertexShader:   vertShader,
        fragmentShader: fragShader,
        uniforms: { uColor: { value: new THREE.Color(color) } },
        transparent: true, depthWrite: false,
        blending: THREE.NormalBlending,
      })
      return { mesh: new THREE.Points(geo, mat), vels }
    }

    /* Subtle sky-blue and cool gray particles for light theme */
    const skyLayer   = makeLayer(100, '#0EA5E9', [1.0, 2.4], [0.04, 0.14])
    const coolLayer  = makeLayer(100, '#64748B', [0.6, 1.8], [0.03, 0.10])
    const dustLayer  = makeLayer(400, '#CBD5E1', [0.2, 0.7], [0.02, 0.08])
    scene.add(skyLayer.mesh, coolLayer.mesh, dustLayer.mesh)

    let mouseX = 0, mouseY = 0
    let scrollProg = 0
    let frame = 0
    let animId

    const onMouse = e => {
      mouseX = (e.clientX/window.innerWidth  - 0.5) * 2
      mouseY = (e.clientY/window.innerHeight - 0.5) * -2
    }
    const onScroll = () => {
      scrollProg = window.scrollY / (document.body.scrollHeight - window.innerHeight)
      canvas.style.opacity = Math.max(0, 1 - scrollProg * 2.5)
    }
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('mousemove', onMouse)
    window.addEventListener('scroll',    onScroll, { passive: true })
    window.addEventListener('resize',    onResize)

    function updateLayer(layer) {
      const pos = layer.mesh.geometry.attributes.position.array
      layer.vels.forEach((v, i) => {
        pos[i*3]   += v.x + mouseX * 0.0004
        pos[i*3+1] += v.y + mouseY * 0.0003
        if (pos[i*3]   >  5)  pos[i*3]   = -5
        if (pos[i*3]   < -5)  pos[i*3]   =  5
        if (pos[i*3+1] >  3.5) pos[i*3+1] = -3.5
        if (pos[i*3+1] < -3.5) pos[i*3+1] =  3.5
      })
      layer.mesh.geometry.attributes.position.needsUpdate = true
    }

    function animate() {
      animId = requestAnimationFrame(animate)
      frame++
      updateLayer(skyLayer)
      updateLayer(coolLayer)
      updateLayer(dustLayer)
      camera.position.x += (mouseX * 0.08 - camera.position.x) * 0.02
      camera.position.y += (mouseY * 0.05 - camera.position.y) * 0.02
      camera.position.z  = 4 + scrollProg * 1.2
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('scroll',    onScroll)
      window.removeEventListener('resize',    onResize)
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      style={{ opacity: 1 }}
    />
  )
}
