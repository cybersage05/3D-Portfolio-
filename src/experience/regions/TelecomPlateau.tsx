import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { pathX, terrainHeight } from '../../lib/terrain'
import { IS_MOBILE } from '../uniforms'
import { useJourney } from '../../state/JourneyContext'
import { DataRiver } from '../Paths'
import { Motes } from '../Atmosphere'

/** A massive communication tower with a pulsing beacon and expanding broadcast ring. */
function Tower({ dx, z, height }: { dx: number; z: number; height: number }) {
  const ring = useRef<THREE.Mesh>(null)
  const tip = useRef<THREE.Mesh>(null)
  const { reducedMotion } = useJourney()
  const phase = useMemo(() => Math.random() * Math.PI * 2, [])
  const x = pathX(z) + dx
  const y = terrainHeight(x, z)

  useFrame((state) => {
    const t = state.clock.elapsedTime + phase
    if (ring.current && !reducedMotion) {
      const cycle = (t * 0.4) % 1
      const s = 1 + cycle * 5
      ring.current.scale.set(s, s, s)
      ;(ring.current.material as THREE.MeshBasicMaterial).opacity = 0.45 * (1 - cycle)
    }
    if (tip.current) {
      const pulse = reducedMotion ? 1.4 : 1.1 + Math.sin(t * 2.4) * 0.7
      ;(tip.current.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse
    }
  })

  return (
    <group position={[x, y, z]}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[1.1, 2.6, height, 8]} />
        <meshStandardMaterial color="#46566a" flatShading roughness={0.85} />
      </mesh>
      {/* Platforms */}
      {[0.55, 0.8].map((f, i) => (
        <mesh key={i} position={[0, height * f, 0]}>
          <cylinderGeometry args={[2.6 - i * 0.7, 2.6 - i * 0.7, 0.6, 8]} />
          <meshStandardMaterial color="#54657a" flatShading />
        </mesh>
      ))}
      {/* Dishes */}
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          position={[Math.cos((i * Math.PI * 2) / 3) * 2.2, height * 0.68, Math.sin((i * Math.PI * 2) / 3) * 2.2]}
          rotation={[Math.PI / 2.4, (i * Math.PI * 2) / 3, 0]}
        >
          <coneGeometry args={[1.2, 0.7, 8]} />
          <meshStandardMaterial color="#8fa3b8" flatShading />
        </mesh>
      ))}
      {/* Beacon tip */}
      <mesh ref={tip} position={[0, height + 1.2, 0]}>
        <sphereGeometry args={[0.8, 8, 8]} />
        <meshStandardMaterial color="#7fd4ff" emissive="#7fd4ff" emissiveIntensity={1.4} />
      </mesh>
      {/* Broadcast ring expanding outward */}
      <mesh ref={ring} position={[0, height + 1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.4, 0.12, 6, 40]} />
        <meshBasicMaterial color="#9fdcff" transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  )
}

export function TelecomPlateau() {
  // Millions of glowing subscriber lights scattered across the plateau floor.
  const lightCount = IS_MOBILE ? 900 : 2400
  return (
    <group>
      <Tower dx={-42} z={-410} height={34} />
      <Tower dx={48} z={-445} height={42} />
      <Tower dx={-55} z={-495} height={38} />
      <Tower dx={40} z={-545} height={30} />
      <Tower dx={-35} z={-580} height={36} />
      {/* Data rivers connecting the towers across the plateau */}
      <DataRiver from={[pathX(-410) - 42, -410]} to={[pathX(-495) - 55, -495]} color="#7fd4ff" density={20} />
      <DataRiver from={[pathX(-445) + 48, -445]} to={[pathX(-545) + 40, -545]} color="#7fd4ff" density={20} />
      <DataRiver from={[pathX(-495) - 55, -495]} to={[pathX(-580) - 35, -580]} color="#9fe8ff" density={14} />
      <Motes
        count={lightCount}
        color="#ffce8a"
        size={1.05}
        drift={0.12}
        generate={() => {
          const z = -380 - Math.random() * 230
          const x = pathX(z) + (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 170)
          return [x, terrainHeight(x, z) + 0.4 + Math.random() * 1.2, z]
        }}
      />
    </group>
  )
}
