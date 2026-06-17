import { useMemo } from 'react'
import { pathX, terrainHeight } from '../lib/terrain'

/** Cluster of simple low-poly houses — marks the EOX valley entry. */
function Village({ cx, z0 }: { cx: number; z0: number }) {
  const houses = useMemo(
    () => [
      { dx: 0,   dz: 0   },
      { dx: 6,   dz: -5  },
      { dx: -5,  dz: -10 },
      { dx: 4,   dz: -15 },
    ],
    [],
  )

  return (
    <group>
      {houses.map((h, i) => {
        const x = cx + h.dx
        const z = z0 + h.dz
        const y = terrainHeight(x, z)
        const s = 0.9 + (i % 3) * 0.18
        return (
          <group key={i} position={[x, y, z]} scale={s}>
            {/* Walls */}
            <mesh position={[0, 1.5, 0]}>
              <boxGeometry args={[4.2, 3, 4.2]} />
              <meshStandardMaterial color="#b89c7e" flatShading roughness={1} />
            </mesh>
            {/* Roof */}
            <mesh position={[0, 3.5, 0]} rotation={[0, Math.PI / 4, 0]}>
              <coneGeometry args={[3.4, 2.2, 4]} />
              <meshStandardMaterial color="#4a3a30" flatShading roughness={1} />
            </mesh>
            {/* Door */}
            <mesh position={[0, 0.9, 2.12]}>
              <boxGeometry args={[1, 1.8, 0.1]} />
              <meshStandardMaterial color="#2e2018" />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

/** Observatory dome — marks the transition into the Ericsson plateau. */
function Observatory({ x, z }: { x: number; z: number }) {
  const y = terrainHeight(x, z)
  return (
    <group position={[x, y, z]}>
      {/* Foundation */}
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[5.5, 6.5, 2, 8]} />
        <meshStandardMaterial color="#8fa8b4" flatShading roughness={0.8} />
      </mesh>
      {/* Drum */}
      <mesh position={[0, 4.0, 0]}>
        <cylinderGeometry args={[5, 5.5, 4, 8]} />
        <meshStandardMaterial color="#7090a0" flatShading roughness={0.7} />
      </mesh>
      {/* Dome — half-sphere */}
      <mesh position={[0, 6.2, 0]}>
        <sphereGeometry args={[5, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#a0c0d0" flatShading emissive="#3888a8" emissiveIntensity={0.08} />
      </mesh>
      {/* Antenna mast */}
      <mesh position={[0, 10.5, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 5, 4]} />
        <meshStandardMaterial color="#557080" emissive="#38BDF8" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, 13.5, 0]}>
        <sphereGeometry args={[0.3, 6, 4]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.2} />
      </mesh>
    </group>
  )
}

/** Industrial factory — placed in the Cal-Comp citadel zone. */
function Factory({ x, z }: { x: number; z: number }) {
  const y = terrainHeight(x, z)
  return (
    <group position={[x, y, z]}>
      {/* Main hall */}
      <mesh position={[0, 3.5, 0]}>
        <boxGeometry args={[16, 7, 11]} />
        <meshStandardMaterial color="#4a5260" flatShading roughness={1} />
      </mesh>
      {/* Side annex */}
      <mesh position={[-10, 2.2, 0]}>
        <boxGeometry args={[5, 4.4, 9]} />
        <meshStandardMaterial color="#525a68" flatShading roughness={1} />
      </mesh>
      {/* Roof ridge */}
      <mesh position={[0, 7.5, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[16.4, 0.6, 11.4]} />
        <meshStandardMaterial color="#3a4250" flatShading />
      </mesh>
      {/* Chimneys */}
      {[-4, 2, 7].map((dx, i) => (
        <group key={i} position={[dx, 0, -2]}>
          <mesh position={[0, 11, 0]}>
            <cylinderGeometry args={[0.65, 0.85, 10, 6]} />
            <meshStandardMaterial color="#383f4d" flatShading roughness={1} />
          </mesh>
          <mesh position={[0, 16.4, 0]}>
            <torusGeometry args={[0.7, 0.18, 6, 8]} />
            <meshStandardMaterial color="#505a68" flatShading />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/** Server farm / cloud infra — marks the Automation Highlands. */
function ServerFarm({ x, z }: { x: number; z: number }) {
  const y = terrainHeight(x, z)
  return (
    <group position={[x, y, z]}>
      {/* Platform base */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[22, 0.8, 6]} />
        <meshStandardMaterial color="#1e2a36" flatShading roughness={0.9} />
      </mesh>
      {/* Server racks */}
      {Array.from({ length: 4 }, (_, i) => (
        <group key={i} position={[(i - 1.5) * 5, 0, 0]}>
          <mesh position={[0, 4.2, 0]}>
            <boxGeometry args={[3.4, 8, 2.8]} />
            <meshStandardMaterial
              color="#1a2430"
              emissive="#38BDF8"
              emissiveIntensity={0.12}
              flatShading
            />
          </mesh>
          {/* Front panel indicator strip */}
          <mesh position={[0, 7.0, 1.42]}>
            <planeGeometry args={[2.6, 0.35]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.5} />
          </mesh>
          <mesh position={[0, 5.5, 1.42]}>
            <planeGeometry args={[1.8, 0.2]} />
            <meshBasicMaterial color="#7ec8a4" transparent opacity={0.4} />
          </mesh>
        </group>
      ))}
      {/* Ambient glow */}
      <pointLight color="#38BDF8" intensity={10} distance={35} decay={2} position={[0, 12, 0]} />
    </group>
  )
}

/**
 * Engineering landmarks placed along the journey corridor —
 * replacing the removed floating islands with ground-level structures.
 */
export function EngineeringLandmarks() {
  // Place each landmark off the main path (pathX wanders ±26), pushed further aside
  const villageX  = pathX(-235) - 44
  const obsX      = pathX(-490) + 46
  const factoryX  = pathX(-1045) - 48
  const serverX   = pathX(-1275) + 44

  return (
    <group>
      <Village cx={villageX} z0={-235} />
      <Observatory x={obsX}     z={-490}  />
      <Factory     x={factoryX} z={-1045} />
      <ServerFarm  x={serverX}  z={-1275} />
    </group>
  )
}
