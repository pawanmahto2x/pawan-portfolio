import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import ModelErrorBoundary from './ModelErrorBoundary'

/* ─────────────────────────────────────────────
   MODEL
   - autoScale bumped to 3.2 so it fills the frame
   - position centres the face, crops top & bottom naturally
   - ONLY Y-axis rotation follows mouse (static position)
───────────────────────────────────────────── */
function HeroModel({ mouseRef }) {
  const { scene: rawScene } = useGLTF('/models/symbiote.glb')
  const groupRef = useRef()

  const scene = useRef(null)
  if (!scene.current) {
    scene.current = rawScene.clone()

    const box  = new THREE.Box3().setFromObject(scene.current)
    const center = box.getCenter(new THREE.Vector3())
    const size   = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)

    // Larger scale so the helmet fills the canvas — crops at edges like reference
    const autoScale = 3.2 / maxDim
    scene.current.scale.setScalar(autoScale)
    scene.current.position.set(
      -center.x * autoScale,
      -center.y * autoScale,
      -center.z * autoScale,
    )

    scene.current.traverse((child) => {
      if (child.isMesh) {
        child.castShadow    = true
        child.receiveShadow = true
        if (child.material) {
          child.material.envMapIntensity = 2.2
          child.material.roughness       = 0.28
          child.material.metalness       = 0.75
        }
      }
    })
  }

  useFrame(() => {
    if (!groupRef.current) return
    const mx = mouseRef.current.x || 0
    // Only Y-axis rotation — premium, controlled feel
    // Max ~1.3° either side, very smooth lerp
    const targetRotY = mx * 0.022
    groupRef.current.rotation.y +=
      (targetRotY - groupRef.current.rotation.y) * 0.035
  })

  return (
    <group
      ref={groupRef}
      // Slight backward tilt (rotateX) to show the face angled up like reference
      // Initial Y offset matches reference image (model looking slightly left)
      rotation={[-0.12, 0.12, 0]}
      // Pushed down so helmet top starts below navbar — matches reference image
      position={[0.05, -0.40, 0]}
    >
      <primitive object={scene.current} />
    </group>
  )
}

/* ─────────────────────────────────────────────
   LIGHTING — same as before, works well
───────────────────────────────────────────── */
function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.65} color="#F8FAFC" />

      <directionalLight
        position={[3, 5, 4]}
        intensity={2.6}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      <directionalLight
        position={[-2, 2, -3]}
        intensity={1.2}
        color="#DBEAFE"
      />

      <spotLight
        position={[-3, 4, -3]}
        angle={0.5}
        penumbra={0.9}
        intensity={3.0}
        color="#93C5FD"
        castShadow
      />

      <pointLight
        position={[0, -1.5, 2]}
        intensity={0.5}
        color="#FDE68A"
        distance={5}
      />

      {/* MAIN BLUE HALO */}
      <pointLight
        position={[-1.2, 0.8, -1]}
        intensity={8}
        color="#60A5FA"
        distance={10}
      />

      {/* SECONDARY BLUE GLOW */}
      <pointLight
        position={[-2.2, 0.4, 2]}
        intensity={5}
        color="#38BDF8"
        distance={8}
      />

      {/* FACE EDGE HIGHLIGHT */}
      <pointLight
        position={[-0.5, 1.2, 1]}
        intensity={2.5}
        color="#BFDBFE"
        distance={4}
      />
    </>
  )
}

/* ─────────────────────────────────────────────
   CANVAS EXPORT
   - Camera STATIC at Z=2.6, FOV 52 — fills frame like reference
   - No CameraRig: position never moves, only model Y rotates
───────────────────────────────────────────── */
export default function HeroScene({ mouseRef }) {
  return (
    <Canvas
      shadows
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      dpr={[1, 1.5]}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <Suspense fallback={null}>
        {/* Static camera — closer + wider FOV = model fills frame */}
        <PerspectiveCamera
          makeDefault
          position={[0, -0.12, 2.6]}
          fov={52}
          near={0.1}
          far={20}
        />

        {/* No CameraRig — camera position is 100% static */}

        <fog attach="fog" args={['#ffffff', 9, 20]} />

        <SceneLighting />

        <ModelErrorBoundary>
          <HeroModel mouseRef={mouseRef} />
        </ModelErrorBoundary>

        <ContactShadows
          position={[0, -1.7, 0]}
          opacity={0.07}
          scale={10}
          blur={3}
          far={4}
          color="#0F172A"
        />

        <Environment preset="city" environmentIntensity={0.9} />
      </Suspense>
    </Canvas>
  )
}

useGLTF.preload('/models/symbiote.glb')
