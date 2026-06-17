import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { makeMotesMaterial, makeGlowTexture } from '../lib/materials'
import { pathX, terrainHeight } from '../lib/terrain'
import { IS_MOBILE } from './uniforms'
import { useJourney } from '../state/JourneyContext'

/** Build a Points cloud from a position generator. */
export function Motes({
  count,
  color,
  size = 1.6,
  drift = 1,
  generate,
}: {
  count: number
  color: string
  size?: number
  drift?: number
  generate: (i: number) => [number, number, number]
}) {
  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const [x, y, z] = generate(i)
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
      seeds[i] = Math.random()
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    return { geometry: geo, material: makeMotesMaterial(color, size, drift) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, color, size, drift])

  return <points geometry={geometry} material={material} frustumCulled={false} />
}

/** Golden motes drifting along the whole travel corridor. */
export function AmbientMotes() {
  const count = IS_MOBILE ? 400 : 900
  return (
    <Motes
      count={count}
      color="#ffd98a"
      size={1.5}
      generate={() => {
        const z = 100 - Math.random() * 1700
        const x = pathX(z) + (Math.random() - 0.5) * 90
        const y = terrainHeight(x, z) + 2 + Math.random() * 26
        return [x, y, z]
      }}
    />
  )
}

/** Slow drifting volumetric-feeling cloud sprites. */
export function Clouds() {
  const texture = useMemo(() => makeGlowTexture('rgba(255,255,255,0.5)', 'rgba(255,255,255,0)'), [])
  const group = useRef<THREE.Group>(null)
  const { reducedMotion } = useJourney()

  const clouds = useMemo(() => {
    const list: Array<{ pos: [number, number, number]; scale: number; speed: number; opacity: number }> = []
    const n = IS_MOBILE ? 8 : 16
    for (let i = 0; i < n; i++) {
      const z = 60 - (i / n) * 1900 - Math.random() * 80
      list.push({
        pos: [(Math.random() - 0.5) * 420, 75 + Math.random() * 90, z],
        scale: 90 + Math.random() * 150,
        speed: 0.8 + Math.random() * 1.6,
        opacity: 0.14 + Math.random() * 0.18,
      })
    }
    return list
  }, [])

  useFrame((_, dt) => {
    if (reducedMotion || !group.current) return
    group.current.children.forEach((c, i) => {
      c.position.x += clouds[i].speed * dt
      if (c.position.x > 320) c.position.x = -320
    })
  })

  return (
    <group ref={group}>
      {clouds.map((c, i) => (
        <sprite key={i} position={c.pos} scale={[c.scale, c.scale * 0.38, 1]}>
          <spriteMaterial map={texture} transparent opacity={c.opacity} depthWrite={false} fog={false} />
        </sprite>
      ))}
    </group>
  )
}

/** A small flock of bird-like digital creatures circling a point. */
function Flock({ center, radius, speed }: { center: [number, number, number]; radius: number; speed: number }) {
  const group = useRef<THREE.Group>(null)
  const { reducedMotion } = useJourney()
  const birds = useMemo(() => Array.from({ length: 5 }, (_, i) => ({ phase: i * 1.7, lift: (i % 3) * 1.8 })), [])

  useFrame((state) => {
    if (!group.current) return
    const t = reducedMotion ? 0 : state.clock.elapsedTime * speed
    group.current.children.forEach((bird, i) => {
      const a = t + birds[i].phase
      bird.position.set(Math.cos(a) * radius, birds[i].lift + Math.sin(a * 2.3) * 1.5, Math.sin(a) * radius)
      bird.rotation.y = -a + Math.PI / 2
      // Wing flap
      const flap = Math.sin(a * 9) * 0.55
      ;(bird.children[0] as THREE.Mesh).rotation.z = flap
      ;(bird.children[1] as THREE.Mesh).rotation.z = -flap
    })
  })

  return (
    <group position={center} ref={group}>
      {birds.map((_, i) => (
        <group key={i} scale={1.1}>
          <mesh position={[-0.7, 0, 0]}>
            <planeGeometry args={[1.5, 0.36]} />
            <meshBasicMaterial color="#1d2b36" side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0.7, 0, 0]}>
            <planeGeometry args={[1.5, 0.36]} />
            <meshBasicMaterial color="#1d2b36" side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function Birds() {
  return (
    <>
      <Flock center={[18, 42, -170]} radius={42} speed={0.16} />
      <Flock center={[-28, 62, -520]} radius={60} speed={0.12} />
      <Flock center={[10, 92, -1380]} radius={75} speed={0.1} />
    </>
  )
}

