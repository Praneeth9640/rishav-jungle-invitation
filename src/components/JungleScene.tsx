import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, useTexture, useVideoTexture } from '@react-three/drei'
import type { Group, Mesh } from 'three'
import * as THREE from 'three'

function PhotoPlane({
  url,
  position,
  scale = 1,
  rotation = [0, 0, 0] as [number, number, number],
}: {
  url: string
  position: [number, number, number]
  scale?: number
  rotation?: [number, number, number]
}) {
  const texture = useTexture(url)
  texture.colorSpace = THREE.SRGBColorSpace
  const mesh = useRef<Mesh>(null)

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.y = rotation[1] + Math.sin(state.clock.elapsedTime * 0.35 + position[0]) * 0.08
  })

  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.55}>
      <mesh ref={mesh} position={position} rotation={rotation} scale={scale}>
        <planeGeometry args={[1.4, 1.7]} />
        <meshStandardMaterial map={texture} roughness={0.85} metalness={0.05} side={THREE.DoubleSide} />
      </mesh>
    </Float>
  )
}

function VideoPlane({
  url,
  position,
  scale = 1.15,
}: {
  url: string
  position: [number, number, number]
  scale?: number
}) {
  const texture = useVideoTexture(url, {
    unsuspend: 'canplay',
    muted: true,
    loop: true,
    start: true,
  })
  texture.colorSpace = THREE.SRGBColorSpace

  return (
    <Float speed={0.9} rotationIntensity={0.2} floatIntensity={0.4}>
      <mesh position={position} scale={scale}>
        <planeGeometry args={[2.2, 1.25]} />
        <meshStandardMaterial map={texture} roughness={0.7} metalness={0.08} side={THREE.DoubleSide} />
      </mesh>
    </Float>
  )
}

function FloatingLeaves() {
  const group = useRef<Group>(null)
  const leaves = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        key: i,
        position: [
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 4 - 1,
        ] as [number, number, number],
        scale: 0.08 + Math.random() * 0.12,
        color: ['#1b4332', '#2d6a4f', '#40916c', '#52b788'][i % 4],
        speed: 0.2 + Math.random() * 0.4,
      })),
    [],
  )

  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = state.clock.elapsedTime * 0.04
  })

  return (
    <group ref={group}>
      {leaves.map((leaf) => (
        <mesh key={leaf.key} position={leaf.position} scale={leaf.scale} rotation={[0.4, 0.2, 0.6]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color={leaf.color} roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 3]} intensity={1.1} color="#fff4d6" />
      <pointLight position={[-3, 2, 2]} intensity={0.6} color="#74c69d" />
      <FloatingLeaves />
      <PhotoPlane url="/animals/photos/lion.jpg" position={[-2.6, 0.6, -0.4]} scale={1.05} rotation={[0.05, 0.35, -0.05]} />
      <PhotoPlane url="/animals/photos/monkey.jpg" position={[2.5, 0.85, -0.2]} scale={0.9} rotation={[-0.05, -0.4, 0.08]} />
      <PhotoPlane url="/animals/photos/tiger.jpg" position={[-1.8, -1.1, 0.3]} scale={0.85} rotation={[0.1, 0.2, 0.05]} />
      <PhotoPlane url="/animals/photos/giraffe.jpg" position={[2.0, -0.9, 0.1]} scale={0.95} rotation={[-0.08, -0.25, -0.04]} />
      <VideoPlane url="/animals/videos/parrot.mp4" position={[0.1, 0.15, 0.6]} scale={1.05} />
    </>
  )
}

export function JungleScene() {
  return (
    <div className="absolute inset-0 -z-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  )
}
