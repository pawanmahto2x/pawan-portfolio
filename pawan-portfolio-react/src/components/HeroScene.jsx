import { useEffect, useRef, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import ModelErrorBoundary from './ModelErrorBoundary'

/* ── MODEL ── */
function HeroModel({ mouseRef }) {
  const { scene: rawScene } = useGLTF('/models/symbiote.glb')
  const groupRef = useRef()

  const scene = useRef(null)
  if (!scene.current) {
    scene.current = rawScene.clone()

    const box = new THREE.Box3().setFromObject(scene.current)
    const center = box.getCenter(new THREE.Vector3())
    const size = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)

    const autoScale = 2.0 / maxDim
    scene.current.scale.setScalar(autoScale)
    scene.current.position.set(-center.x * autoScale, -center.y * autoScale, -center.z * autoScale)

    scene.current.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
        if (child.material) {
          child.material.envMapIntensity = 2.0
          child.material.roughness = 0.3
          child.material.metalness = 0.7
        }
      }
    })
  }

  useFrame(() => {
    if (!groupRef.current) return
    const mx = (mouseRef.current.x || 0)
    // Subtle horizontal rotation only — max ~2deg
    const targetRotY = mx * 0.018
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.03
  })

  return (
    <group
      ref={groupRef}
      rotation={[0.02, 0, 0]}
      position={[-0.2, -0.5, 0]}   // LEFT and DOWN
    >
      <primitive object={scene.current} />
    </group>
  )
}

/* ── LIGHTING ── */
function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.5} color="#F8FAFC" />
      <directionalLight
        position={[3, 5, 4]}
        intensity={2.2}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[-2, 2, -3]} intensity={0.7} color="#E0F2FE" />
      <spotLight
        position={[-3, 3, -3]}
        angle={0.5}
        penumbra={0.9}
        intensity={1.8}
        color="#93C5FD"
        castShadow
      />
      <pointLight position={[0, -1.5, 2]} intensity={0.35} color="#FDE68A" distance={5} />
    </>
  )
}

/* ── CAMERA ── */
function CameraRig({ mouseRef }) {
  const { camera } = useThree()
  useFrame(() => {
    const mx = (mouseRef.current.x || 0) * 0.08
    camera.position.x += (mx - camera.position.x) * 0.02
    camera.lookAt(-0.1, -0.05, 0)
  })
  return null
}

/* ── EXPORT ── */
export default function HeroScene({ mouseRef }) {
  return (
    <Canvas
      shadows
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      dpr={[1, 1.5]}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <Suspense fallback={null}>
        {/* Pulled back, lowered, wider FOV */}
        <PerspectiveCamera makeDefault position={[0, 0.1, 4.2]} fov={38} near={0.1} far={20} />
        <CameraRig mouseRef={mouseRef} />

        <fog attach="fog" args={['#ffffff', 10, 20]} />

        <SceneLighting />

        <ModelErrorBoundary>
          <HeroModel mouseRef={mouseRef} />
        </ModelErrorBoundary>

        <ContactShadows
          position={[0, -1.6, 0]}
          opacity={0.1}
          scale={8}
          blur={2.5}
          far={3}
          color="#0F172A"
        />

        <Environment preset="city" environmentIntensity={0.85} />
      </Suspense>
    </Canvas>
  )
}

useGLTF.preload('/models/symbiote.glb')
