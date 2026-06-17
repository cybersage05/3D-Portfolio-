import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { pathX, terrainHeight } from '../../lib/terrain'
import { useJourney } from '../../state/JourneyContext'

const STONE = '#39424f'
const STONE_LIGHT = '#46525f'

/** The validation gate the camera passes through — every release earns its passage. */
function Gate() {
  const ring = useRef<THREE.Mesh>(null)
  const { reducedMotion } = useJourney()
  const z = -872
  const x = pathX(z)
  const y = terrainHeight(x, z)

  useFrame((state, dt) => {
    if (ring.current && !reducedMotion) {
      ring.current.rotation.z += dt * 0.5
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.03
      ring.current.scale.set(s, s, 1)
    }
  })

  return (
    <group position={[x, y, z]}>
      {/* Pylons */}
      <mesh position={[-8, 8, 0]}>
        <boxGeometry args={[3.2, 16, 3.2]} />
        <meshStandardMaterial color={STONE} flatShading />
      </mesh>
      <mesh position={[8, 8, 0]}>
        <boxGeometry args={[3.2, 16, 3.2]} />
        <meshStandardMaterial color={STONE} flatShading />
      </mesh>
      <mesh position={[0, 16.6, 0]}>
        <boxGeometry args={[20, 2.4, 3.6]} />
        <meshStandardMaterial color={STONE_LIGHT} flatShading />
      </mesh>
      {/* The validation scanner ring the camera glides through */}
      <mesh ref={ring} position={[0, 8.5, 0]}>
        <torusGeometry args={[6.4, 0.22, 8, 48]} />
        <meshBasicMaterial color="#8fe0ff" transparent opacity={0.8} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <pointLight position={[0, 9, 2]} color="#8fe0ff" intensity={50} distance={60} decay={1.8} />
    </group>
  )
}

/** The fortress itself, built into the mountains beside the path. */
function Fortress() {
  const z = -965
  const x = pathX(z) - 52
  const y = terrainHeight(x, z) - 2

  // Glowing windows scattered over the keep's faces — one instanced mesh.
  const windows = useMemo(() => {
    const list: Array<[number, number, number]> = []
    for (let i = 0; i < 70; i++) {
      const face = Math.random()
      if (face < 0.6) {
        // front face (toward path, +x)
        list.push([13.2, 3 + Math.random() * 24, (Math.random() - 0.5) * 16])
      } else {
        // side face (toward camera approach, +z)
        list.push([(Math.random() - 0.5) * 24, 3 + Math.random() * 24, 9.2])
      }
    }
    return list
  }, [])

  return (
    <group position={[x, y, z]}>
      {/* Main keep */}
      <mesh position={[0, 14, 0]}>
        <boxGeometry args={[26, 30, 18]} />
        <meshStandardMaterial color={STONE} flatShading roughness={0.95} />
      </mesh>
      {/* Side halls */}
      <mesh position={[-18, 8, 4]}>
        <boxGeometry args={[14, 17, 13]} />
        <meshStandardMaterial color={STONE_LIGHT} flatShading />
      </mesh>
      <mesh position={[14, 9, -10]}>
        <boxGeometry args={[12, 20, 12]} />
        <meshStandardMaterial color={STONE_LIGHT} flatShading />
      </mesh>
      {/* Corner towers with glowing caps */}
      {[
        [-13, 9], [13, 9], [-13, -9], [13, -9],
      ].map(([tx, tz], i) => (
        <group key={i} position={[tx, 0, tz]}>
          <mesh position={[0, 18, 0]}>
            <cylinderGeometry args={[3.2, 4, 38, 8]} />
            <meshStandardMaterial color={STONE_LIGHT} flatShading />
          </mesh>
          <mesh position={[0, 38.6, 0]}>
            <coneGeometry args={[3.8, 4.5, 8]} />
            <meshStandardMaterial color="#2c3440" flatShading />
          </mesh>
          <mesh position={[0, 36.4, 0]}>
            <sphereGeometry args={[0.7, 8, 8]} />
            <meshStandardMaterial color="#9db9ff" emissive="#9db9ff" emissiveIntensity={1.6} />
          </mesh>
        </group>
      ))}
      {/* Windows */}
      {windows.map((w, i) => (
        <mesh key={i} position={w}>
          <boxGeometry args={[0.5, 0.9, 0.5]} />
          <meshStandardMaterial color="#ffc97a" emissive="#ffc97a" emissiveIntensity={1.3} />
        </mesh>
      ))}
    </group>
  )
}

export function QualityCitadel() {
  return (
    <group>
      <Gate />
      <Fortress />
    </group>
  )
}
