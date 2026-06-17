import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { pathX, terrainHeight } from '../../lib/terrain'
import { worldUniforms } from '../uniforms'
import { useJourney } from '../../state/JourneyContext'
import { DataRiver } from '../Paths'

/** Automation station: platform, spinning gear ring, glowing core. */
function Station({ dx, z }: { dx: number; z: number }) {
  const gear = useRef<THREE.Mesh>(null)
  const { reducedMotion } = useJourney()
  const x = pathX(z) + dx
  const y = terrainHeight(x, z)

  useFrame((_, dt) => {
    if (gear.current && !reducedMotion) {
      gear.current.rotation.z += dt * (0.35 + worldUniforms.uEnergy.value * 1.4)
    }
  })

  return (
    <group position={[x, y, z]}>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[3, 3.6, 0.8, 8]} />
        <meshStandardMaterial color="#2e3d4a" flatShading roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.2, 0]}>
        <boxGeometry args={[0.7, 3, 0.7]} />
        <meshStandardMaterial color="#3a4e5e" flatShading />
      </mesh>
      {/* Gear ring */}
      <mesh ref={gear} position={[0, 4.1, 0]}>
        <torusGeometry args={[1.7, 0.4, 6, 9]} />
        <meshStandardMaterial color="#557090" emissive="#38BDF8" emissiveIntensity={0.3} flatShading />
      </mesh>
      {/* Glowing core — sky blue */}
      <mesh position={[0, 4.1, 0]}>
        <sphereGeometry args={[0.55, 8, 8]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.8} />
      </mesh>
      {/* Soft point light */}
      <pointLight color="#38BDF8" intensity={6} distance={18} decay={2} />
    </group>
  )
}

/** A robotic courier shuttling between two stations. */
function Bot({ fromZ, toZ, side }: { fromZ: number; toZ: number; side: number }) {
  const ref = useRef<THREE.Group>(null)
  const { reducedMotion } = useJourney()
  const phase = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    if (!ref.current || reducedMotion) return
    const t = 0.5 + 0.5 * Math.sin(state.clock.elapsedTime * 0.22 + phase.current)
    const z = THREE.MathUtils.lerp(fromZ, toZ, t)
    const x = pathX(z) + side
    ref.current.position.set(x, terrainHeight(x, z) + 1 + Math.sin(state.clock.elapsedTime * 3 + phase.current) * 0.18, z)
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22 + phase.current) > 0 ? Math.PI : 0
  })

  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[0.9, 0.7, 1.2]} />
        <meshStandardMaterial color="#3a4e5e" flatShading />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <sphereGeometry args={[0.32, 8, 8]} />
        <meshStandardMaterial color="#1a2e3e" emissive="#38BDF8" emissiveIntensity={1.6} />
      </mesh>
    </group>
  )
}

export function ValleyOfOrigins() {
  return (
    <group>
      {/* Two automation stations matching EOX POI positions */}
      <Station dx={-12} z={-185} />
      <Station dx={13} z={-265} />
      {/* Data rivers in sky blue */}
      <DataRiver from={[-68, -148]} to={[pathX(-210) - 6, -210]} color="#38BDF8" density={10} />
      <DataRiver from={[62, -200]} to={[pathX(-268) + 6, -268]} color="#7dd8f8" density={8} />
      <Bot fromZ={-185} toZ={-265} side={-6} />
      <Bot fromZ={-165} toZ={-290} side={8} />
    </group>
  )
}
